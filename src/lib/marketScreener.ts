import fs from "node:fs";
import path from "node:path";
import { regressionTickers } from "@/data/regressionTickers";
import {
  computeRegressionChannel,
  PriceBar,
  StatisticalZone,
} from "@/lib/regressionChannel";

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
}

export interface MarketScreenerSnapshot {
  latestDate: string;
  lookbackDays: number;
  rows: ScreenerRow[];
  lowestTop5: ScreenerRow[];
  highestTop5: ScreenerRow[];
}

export function getMarketScreenerSnapshot(
  lookbackDays = 504
): MarketScreenerSnapshot {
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
      });
    } catch {
      // Skip malformed file safely
    }
  }

  const sortedAsc = [...rows].sort((a, b) => a.zScore - b.zScore);
  const lowestTop5 = sortedAsc.slice(0, 5);
  const highestTop5 = [...sortedAsc].reverse().slice(0, 5);

  return {
    latestDate: latestDate || new Date().toISOString().slice(0, 10),
    lookbackDays,
    rows: sortedAsc,
    lowestTop5,
    highestTop5,
  };
}
