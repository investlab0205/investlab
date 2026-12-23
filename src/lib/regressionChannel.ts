export type RegressionMode = "log" | "linear";

export type StatisticalZone =
  | "extreme_low"
  | "low"
  | "neutral"
  | "high"
  | "extreme_high";

export interface PriceBar {
  date: string;
  close: number;
}

export interface ChannelPoint {
  date: string;
  close: number;
  mean: number;
  upper1: number;
  lower1: number;
  upper2: number;
  lower2: number;
  p10: number;
  p20: number;
  p30: number;
  p40: number;
  p50: number;
  p60: number;
  p70: number;
  p80: number;
  p90: number;
  zScore: number;
}

export interface ReversionStats {
  thresholdSigma: number;
  episodesCount: number;
  avgDaysToRevert: number;
  avgReturnPct: number;
}

export interface RegressionChannelResult {
  points: ChannelPoint[];
  totalBarsUsed: number;
  startDate: string;
  endDate: string;
  currentPrice: number;
  currentMean: number;
  currentUpper1: number;
  currentLower1: number;
  currentUpper2: number;
  currentLower2: number;
  currentZScore: number;
  /** Normal-distribution percentile of current Z-Score (0.1% - 99.9%) */
  currentPercentilePct: number;
  rSquared: number;
  annualizedSlopePct: number;
  reversionToMeanPct: number;
  zone: StatisticalZone;
  reversionStats: ReversionStats;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const round4 = (n: number) => Math.round((n + Number.EPSILON) * 10000) / 10000;

function normalCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf =
    1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-z * z);
  return 0.5 * (1 + sign * erf);
}

export function computeRegressionChannel(
  allBars: PriceBar[],
  lookbackDays: number,
  mode: RegressionMode = "log",
  reversionThresholdSigma = 1.5,
  customStartDate?: string | null
): RegressionChannelResult {
  const valid = allBars.filter((b) => Number.isFinite(b.close) && b.close > 0);
  let slice: PriceBar[];
  if (customStartDate) {
    const filtered = valid.filter((b) => b.date >= customStartDate);
    slice = filtered.length >= 2 ? filtered : valid.slice(-Math.min(valid.length, 10));
  } else {
    slice = valid.slice(-Math.max(10, Math.min(valid.length, lookbackDays)));
  }
  const n = slice.length;

  if (n < 2) {
    throw new Error("Need at least 2 valid price points");
  }

  // Transform y values
  const ys = slice.map((b) => (mode === "log" ? Math.log(b.close) : b.close));

  // OLS linear regression for x = 0, 1, ..., n-1
  const meanX = (n - 1) / 2;
  let sumY = 0;
  for (let i = 0; i < n; i++) sumY += ys[i];
  const meanY = sumY / n;

  let ssXY = 0;
  let ssXX = 0;
  let ssYY = 0;
  for (let i = 0; i < n; i++) {
    const dx = i - meanX;
    const dy = ys[i] - meanY;
    ssXY += dx * dy;
    ssXX += dx * dx;
    ssYY += dy * dy;
  }

  const slope = ssXX > 0 ? ssXY / ssXX : 0;
  const intercept = meanY - slope * meanX;

  // Residuals, standard deviation, and R^2
  let ssRes = 0;
  const residuals: number[] = new Array(n);
  const fitted: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    const yHat = intercept + slope * i;
    fitted[i] = yHat;
    const res = ys[i] - yHat;
    residuals[i] = res;
    ssRes += res * res;
  }

  const stdDev = n > 2 ? Math.sqrt(ssRes / (n - 2)) : 0;
  const rSquared = ssYY > 0 ? Math.max(0, Math.min(1, 1 - ssRes / ssYY)) : 0;

  const toPrice = (v: number) =>
    mode === "log" ? Math.exp(v) : Math.max(0, v);

  // Compute full daily channel points (including 10%-90% normal decile quantiles)
  const Z10 = 1.28155; // Φ⁻¹(0.90)
  const Z20 = 0.84162; // Φ⁻¹(0.80)
  const Z30 = 0.5244;  // Φ⁻¹(0.70)
  const Z40 = 0.25335; // Φ⁻¹(0.60)

  const fullPoints: ChannelPoint[] = slice.map((bar, i) => {
    const yHat = fitted[i];
    const z = stdDev > 1e-12 ? residuals[i] / stdDev : 0;
    const meanPrice = round2(toPrice(yHat));
    return {
      date: bar.date,
      close: round2(bar.close),
      mean: meanPrice,
      upper1: round2(toPrice(yHat + stdDev)),
      lower1: round2(toPrice(yHat - stdDev)),
      upper2: round2(toPrice(yHat + 2 * stdDev)),
      lower2: round2(toPrice(yHat - 2 * stdDev)),
      p10: round2(toPrice(yHat - Z10 * stdDev)),
      p20: round2(toPrice(yHat - Z20 * stdDev)),
      p30: round2(toPrice(yHat - Z30 * stdDev)),
      p40: round2(toPrice(yHat - Z40 * stdDev)),
      p50: meanPrice,
      p60: round2(toPrice(yHat + Z40 * stdDev)),
      p70: round2(toPrice(yHat + Z30 * stdDev)),
      p80: round2(toPrice(yHat + Z20 * stdDev)),
      p90: round2(toPrice(yHat + Z10 * stdDev)),
      zScore: round2(z),
    };
  });

  // Historical mean reversion stats: when zScore <= -threshold, track reversion back to zScore >= 0
  let inDip = false;
  let entryIdx = 0;
  let entryPrice = 0;
  let episodesCount = 0;
  let totalDays = 0;
  let totalReturnPct = 0;

  for (let i = 0; i < fullPoints.length; i++) {
    const pt = fullPoints[i];
    if (!inDip && pt.zScore <= -Math.abs(reversionThresholdSigma)) {
      inDip = true;
      entryIdx = i;
      entryPrice = pt.close;
    } else if (inDip && pt.zScore >= 0) {
      episodesCount++;
      totalDays += i - entryIdx;
      totalReturnPct += ((pt.close - entryPrice) / entryPrice) * 100;
      inDip = false;
    }
  }

  // Downsample for smooth chart rendering if > 260 points (always keep first & last)
  let chartPoints = fullPoints;
  if (fullPoints.length > 260) {
    const step = Math.ceil(fullPoints.length / 260);
    chartPoints = fullPoints.filter(
      (_, idx) => idx === 0 || idx === fullPoints.length - 1 || idx % step === 0
    );
  }

  const last = fullPoints[fullPoints.length - 1];
  const reversionToMeanPct =
    last.close > 0 ? round2(((last.mean - last.close) / last.close) * 100) : 0;

  // Annualized trend slope (252 trading days/year)
  const annualizedSlopePct =
    mode === "log"
      ? round2((Math.exp(slope * 252) - 1) * 100)
      : fullPoints[0].mean > 0
      ? round2(((slope * 252) / fullPoints[0].mean) * 100)
      : 0;

  let zone: StatisticalZone = "neutral";
  if (last.zScore <= -2) zone = "extreme_low";
  else if (last.zScore <= -1) zone = "low";
  else if (last.zScore >= 2) zone = "extreme_high";
  else if (last.zScore >= 1) zone = "high";

  return {
    points: chartPoints,
    totalBarsUsed: n,
    startDate: fullPoints[0].date,
    endDate: last.date,
    currentPrice: last.close,
    currentMean: last.mean,
    currentUpper1: last.upper1,
    currentLower1: last.lower1,
    currentUpper2: last.upper2,
    currentLower2: last.lower2,
    currentZScore: last.zScore,
    currentPercentilePct: round2(
      Math.min(99.9, Math.max(0.1, normalCdf(last.zScore) * 100))
    ),
    rSquared: round4(rSquared),
    annualizedSlopePct,
    reversionToMeanPct,
    zone,
    reversionStats: {
      thresholdSigma: Math.abs(reversionThresholdSigma),
      episodesCount,
      avgDaysToRevert: episodesCount > 0 ? Math.round(totalDays / episodesCount) : 0,
      avgReturnPct: episodesCount > 0 ? round2(totalReturnPct / episodesCount) : 0,
    },
  };
}

/** Parse standard Yahoo Finance CSV (Date,Open,High,Low,Close,Adj Close,Volume) or simple Date,Close CSV */
export function parsePriceCsv(csvText: string): PriceBar[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const dateIdx = Math.max(0, headers.findIndex((h) => h.includes("date")));
  let closeIdx = headers.findIndex((h) => h.includes("adj close"));
  if (closeIdx === -1) closeIdx = headers.findIndex((h) => h === "close");
  if (closeIdx === -1) closeIdx = 1;

  const bars: PriceBar[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",");
    const date = cols[dateIdx]?.trim();
    const val = Number(cols[closeIdx]?.trim());
    if (date && Number.isFinite(val) && val > 0) {
      bars.push({ date, close: Math.round(val * 100) / 100 });
    }
  }
  return bars;
}
