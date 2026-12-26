import fs from "node:fs";
import path from "node:path";
import {
  computeRegressionChannel,
  PriceBar,
  ReversionStats,
  StatisticalZone,
} from "@/lib/regressionChannel";

export interface TickerHorizonSummary {
  barsUsed: number;
  yearsApprox: number;
  startDate: string;
  endDate: string;
  zScore: number;
  percentilePct: number;
  rSquared: number;
  annualizedSlopePct: number;
  reversionToMeanPct: number;
  zone: StatisticalZone;
  p10: number;
  p50: number;
  p90: number;
  lower1: number;
  upper1: number;
  reversionStats: ReversionStats;
}

export interface TickerQuantitativeReport {
  symbol: string;
  currency: "USD" | "HKD";
  totalBarsAvailable: number;
  earliestDate: string;
  latestDate: string;
  latestClose: number;
  horizon2Y: TickerHorizonSummary;
  horizon5Y: TickerHorizonSummary;
}

function buildHorizonSummary(
  bars: PriceBar[],
  lookbackDays: number
): TickerHorizonSummary {
  const res = computeRegressionChannel(bars, lookbackDays, "log", 1.5);
  const lastPoint = res.points[res.points.length - 1];
  const yearsApprox = Math.max(
    0.1,
    Math.round((res.totalBarsUsed / 252) * 10) / 10
  );

  return {
    barsUsed: res.totalBarsUsed,
    yearsApprox,
    startDate: res.startDate,
    endDate: res.endDate,
    zScore: res.currentZScore,
    percentilePct: res.currentPercentilePct,
    rSquared: res.rSquared,
    annualizedSlopePct: res.annualizedSlopePct,
    reversionToMeanPct: res.reversionToMeanPct,
    zone: res.zone,
    p10: lastPoint.p10,
    p50: lastPoint.p50,
    p90: lastPoint.p90,
    lower1: res.currentLower1,
    upper1: res.currentUpper1,
    reversionStats: res.reversionStats,
  };
}

export function getTickerQuantitativeReport(
  symbol: string
): TickerQuantitativeReport | null {
  const fileName = `${symbol.replace(/[^A-Za-z0-9.-]/g, "_")}.json`;
  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "prices",
    fileName
  );

  if (!fs.existsSync(filePath)) return null;

  try {
    const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const bars: PriceBar[] = (raw.series || []).map(
      ([date, close]: [string, number]) => ({ date, close })
    );
    if (bars.length < 30) return null;

    const horizon2Y = buildHorizonSummary(bars, 504);
    const horizon5Y = buildHorizonSummary(bars, 1260);

    return {
      symbol,
      currency: raw.currency === "HKD" ? "HKD" : "USD",
      totalBarsAvailable: bars.length,
      earliestDate: bars[0].date,
      latestDate: horizon2Y.endDate,
      latestClose: Math.round(bars[bars.length - 1].close * 100) / 100,
      horizon2Y,
      horizon5Y,
    };
  } catch {
    return null;
  }
}
