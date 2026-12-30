import fs from "node:fs";
import path from "node:path";
import { regressionTickers } from "@/data/regressionTickers";
import {
  computeRegressionChannel,
  PriceBar,
  StatisticalZone,
} from "@/lib/regressionChannel";
import {
  compute52WeekMetrics,
  computeAnnualizedVolatilityPct,
  computeMaCrossSpread,
  computeReturnPct,
  computeSma,
  computeSmaDistance,
  computeTechnicalIndicators,
  computeWilderRsi,
} from "@/lib/screenerIndicators";

export {
  compute52WeekMetrics,
  computeAnnualizedVolatilityPct,
  computeMaCrossSpread,
  computeReturnPct,
  computeSma,
  computeSmaDistance,
  computeTechnicalIndicators,
  computeWilderRsi,
};

export interface ScreenerRow {
  slug: string;
  symbol: string;
  market: "US" | "HK";
  currency: "USD" | "HKD";
  name: { "zh-hk": string; en: string };
  lastDate: string;
  currentPrice: number;
  currentMean: number;
  zScore: number;
  percentilePct: number;
  rSquared: number;
  annualizedSlopePct: number;
  reversionToMeanPct: number;
  zone: StatisticalZone;
  rsi14: number | null;
  high52w: number;
  low52w: number;
  drawdown52wPct: number;
  distFrom52wLowPct: number;
  ma50: number | null;
  ma200: number | null;
  ma50VsMa200Pct: number | null;
  distFromMa200Pct: number | null;
  volatility1yPct: number | null;
  return1yPct: number | null;
  zScore5y: number | null;
}

export interface MarketScreenerSnapshot {
  latestDate: string;
  lookbackDays: number;
  rows: ScreenerRow[];
  lowestTop5: ScreenerRow[];
  highestTop5: ScreenerRow[];
}

export type RankingMetricKey =
  | "zScore"
  | "rsi14"
  | "drawdown52wPct"
  | "distFrom52wLowPct"
  | "ma50"
  | "ma50VsMa200Pct"
  | "distFromMa200Pct"
  | "rSquared"
  | "annualizedSlopePct"
  | "volatility1yPct"
  | "return1yPct"
  | "zScore5y";

export interface RankingQuery {
  market?: "ALL" | "HK" | "US";
  sortBy: RankingMetricKey;
  direction: "asc" | "desc";
  positiveSlopeOnly?: boolean;
  limit?: number;
}

const snapshotCache = new Map<number, MarketScreenerSnapshot>();

export function getMarketScreenerSnapshot(
  lookbackDays = 504
): MarketScreenerSnapshot {
  const cached = snapshotCache.get(lookbackDays);
  if (cached) return cached;

  const pricesDir = path.join(process.cwd(), "public", "data", "prices");
  const rows: ScreenerRow[] = [];
  let latestDate = "";

  for (const meta of regressionTickers) {
    const fileName = `${meta.symbol.replace(/[^A-Za-z0-9.-]/g, "_")}.json`;
    const filePath = path.join(pricesDir, fileName);
    if (!fs.existsSync(filePath)) continue;

    try {
      const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      const bars: PriceBar[] = (raw.series || []).map(
        ([date, close]: [string, number]) => ({ date, close })
      );
      if (bars.length < 30) continue;

      const res = computeRegressionChannel(bars, lookbackDays, "log");
      if (res.endDate > latestDate) latestDate = res.endDate;

      const res5y = computeRegressionChannel(bars, 1260, "log");
      const closes = bars.map((b) => b.close);
      const indicators = computeTechnicalIndicators(closes);

      rows.push({
        slug: meta.slug,
        symbol: meta.symbol,
        market: meta.market,
        currency: raw.currency === "HKD" ? "HKD" : "USD",
        name: meta.name,
        lastDate: res.endDate,
        currentPrice: res.currentPrice,
        currentMean: res.currentMean,
        zScore: res.currentZScore,
        percentilePct: res.currentPercentilePct,
        rSquared: res.rSquared,
        annualizedSlopePct: res.annualizedSlopePct,
        reversionToMeanPct: res.reversionToMeanPct,
        zone: res.zone,
        rsi14: indicators.rsi14,
        high52w: indicators.high52w,
        low52w: indicators.low52w,
        drawdown52wPct: indicators.drawdown52wPct,
        distFrom52wLowPct: indicators.distFrom52wLowPct,
        ma50: indicators.ma50,
        ma200: indicators.ma200,
        ma50VsMa200Pct: indicators.ma50VsMa200Pct,
        distFromMa200Pct: indicators.distFromMa200Pct,
        volatility1yPct: indicators.volatility1yPct,
        return1yPct: indicators.return1yPct,
        zScore5y: res5y.currentZScore,
      });
    } catch {
      // Skip malformed file safely
    }
  }

  const sortedAsc = [...rows].sort((a, b) => a.zScore - b.zScore);
  const lowestTop5 = sortedAsc.slice(0, 5);
  const highestTop5 = [...sortedAsc].reverse().slice(0, 5);

  const snapshot: MarketScreenerSnapshot = {
    latestDate: latestDate || new Date().toISOString().slice(0, 10),
    lookbackDays,
    rows: sortedAsc,
    lowestTop5,
    highestTop5,
  };

  snapshotCache.set(lookbackDays, snapshot);
  return snapshot;
}

/**
 * Filter and sort screener rows for specialized daily ranking pages.
 * Rows missing the target metric (null) are excluded cleanly.
 */
export function getRankedRows(
  rows: ScreenerRow[],
  query: RankingQuery
): ScreenerRow[] {
  const {
    market = "ALL",
    sortBy,
    direction,
    positiveSlopeOnly = false,
    limit,
  } = query;

  const filtered = rows.filter((row) => {
    if (market !== "ALL" && row.market !== market) return false;
    if (positiveSlopeOnly && row.annualizedSlopePct <= 0) return false;
    const val = row[sortBy];
    return typeof val === "number" && Number.isFinite(val);
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortBy] as number;
    const bv = b[sortBy] as number;
    if (av !== bv) {
      return direction === "asc" ? av - bv : bv - av;
    }
    return a.symbol.localeCompare(b.symbol);
  });

  return typeof limit === "number" && limit > 0
    ? sorted.slice(0, limit)
    : sorted;
}

/**
 * Convenience helper for build-time SSG ranking pages.
 */
export function getSpecializedRanking(query: RankingQuery): {
  latestDate: string;
  totalUniverseCount: number;
  rows: ScreenerRow[];
} {
  const snapshot = getMarketScreenerSnapshot(504);
  const rows = getRankedRows(snapshot.rows, query);
  return {
    latestDate: snapshot.latestDate,
    totalUniverseCount: snapshot.rows.length,
    rows,
  };
}
