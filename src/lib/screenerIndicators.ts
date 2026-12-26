export interface TechnicalIndicators {
  rsi14: number | null;
  high52w: number;
  low52w: number;
  drawdown52wPct: number;
  ma200: number | null;
  distFromMa200Pct: number | null;
  volatility1yPct: number | null;
  return1yPct: number | null;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * 14-day Wilder Relative Strength Index (0 - 100).
 * Returns null if fewer than period + 1 valid closes are provided.
 */
export function computeWilderRsi(
  closes: number[],
  period = 14
): number | null {
  if (period < 1 || closes.length < period + 1) return null;

  let sumGain = 0;
  let sumLoss = 0;

  for (let i = 1; i <= period; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) sumGain += diff;
    else if (diff < 0) sumLoss += -diff;
  }

  let avgGain = sumGain / period;
  let avgLoss = sumLoss / period;

  for (let i = period + 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? -diff : 0;
    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;
  }

  if (avgLoss === 0 && avgGain === 0) return 50;
  if (avgLoss === 0) return 100;
  if (avgGain === 0) return 0;

  const rs = avgGain / avgLoss;
  const rsi = 100 - 100 / (1 + rs);
  return round2(Math.min(100, Math.max(0, rsi)));
}

/**
 * 52-week (252 trading days) high, low, and drawdown percentage (<= 0).
 */
export function compute52WeekMetrics(
  closes: number[],
  window = 252
): {
  high52w: number;
  low52w: number;
  drawdown52wPct: number;
} {
  if (closes.length === 0) {
    return { high52w: 0, low52w: 0, drawdown52wPct: 0 };
  }
  const slice = closes.slice(-Math.min(closes.length, window));
  let high52w = slice[0];
  let low52w = slice[0];
  for (let i = 1; i < slice.length; i++) {
    if (slice[i] > high52w) high52w = slice[i];
    if (slice[i] < low52w) low52w = slice[i];
  }
  const latest = slice[slice.length - 1];
  const rawDrawdown = high52w > 0 ? ((latest - high52w) / high52w) * 100 : 0;
  const drawdown52wPct = rawDrawdown >= 0 ? 0 : round2(rawDrawdown);

  return {
    high52w: round2(high52w),
    low52w: round2(low52w),
    drawdown52wPct,
  };
}

/**
 * 200-day Simple Moving Average and % distance of latest close vs MA200.
 * Returns nulls when fewer than `period` closes exist.
 */
export function computeSmaDistance(
  closes: number[],
  period = 200
): {
  ma200: number | null;
  distFromMa200Pct: number | null;
} {
  if (period < 1 || closes.length < period) {
    return { ma200: null, distFromMa200Pct: null };
  }
  const slice = closes.slice(-period);
  let sum = 0;
  for (let i = 0; i < slice.length; i++) sum += slice[i];
  const ma = sum / period;
  const latest = slice[slice.length - 1];
  const distPct = ma > 0 ? ((latest - ma) / ma) * 100 : 0;

  return {
    ma200: round2(ma),
    distFromMa200Pct: round2(distPct),
  };
}

/**
 * 1-year (252-day) annualized volatility from daily log returns:
 * sampleStdDev(dailyLogReturns) * Math.sqrt(252) * 100.
 */
export function computeAnnualizedVolatilityPct(
  closes: number[],
  window = 252
): number | null {
  const slice = closes.slice(-Math.min(closes.length, window + 1));
  if (slice.length < 3) return null;

  const logReturns: number[] = [];
  for (let i = 1; i < slice.length; i++) {
    if (slice[i] > 0 && slice[i - 1] > 0) {
      logReturns.push(Math.log(slice[i] / slice[i - 1]));
    }
  }
  const n = logReturns.length;
  if (n < 2) return null;

  let sum = 0;
  for (let i = 0; i < n; i++) sum += logReturns[i];
  const mean = sum / n;

  let sqDiffSum = 0;
  for (let i = 0; i < n; i++) {
    const d = logReturns[i] - mean;
    sqDiffSum += d * d;
  }

  const variance = sqDiffSum / (n - 1);
  const stdDev = Math.sqrt(variance);
  return round2(stdDev * Math.sqrt(252) * 100);
}

/**
 * 1-year (252 trading day) price return percentage.
 */
export function computeReturnPct(
  closes: number[],
  lookback = 252
): number | null {
  if (closes.length <= lookback) return null;
  const latest = closes[closes.length - 1];
  const past = closes[closes.length - 1 - lookback];
  if (!Number.isFinite(past) || past <= 0) return null;
  return round2(((latest - past) / past) * 100);
}

/**
 * Compute all objective daily-close technical indicators in a single pass.
 */
export function computeTechnicalIndicators(
  closes: number[]
): TechnicalIndicators {
  const valid = closes.filter((c) => Number.isFinite(c) && c > 0);
  const rsi14 = computeWilderRsi(valid, 14);
  const { high52w, low52w, drawdown52wPct } = compute52WeekMetrics(valid, 252);
  const { ma200, distFromMa200Pct } = computeSmaDistance(valid, 200);
  const volatility1yPct = computeAnnualizedVolatilityPct(valid, 252);
  const return1yPct = computeReturnPct(valid, 252);

  return {
    rsi14,
    high52w,
    low52w,
    drawdown52wPct,
    ma200,
    distFromMa200Pct,
    volatility1yPct,
    return1yPct,
  };
}
