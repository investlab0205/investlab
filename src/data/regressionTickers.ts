import rawTickers from "@/data/tickers.json";

export interface RegressionTickerMeta {
  slug: string;
  symbol: string;
  market: "US" | "HK";
  name: { "zh-hk": string; en: string };
  blurb: { "zh-hk": string; en: string };
}

export const regressionTickers: RegressionTickerMeta[] = rawTickers.map((t) => {
  const isHk = t.market === "HK";
  return {
    slug: t.slug,
    symbol: t.symbol,
    market: isHk ? "HK" : "US",
    name: {
      "zh-hk": `${t.zh} (${t.symbol})`,
      en: `${t.en} (${t.symbol})`,
    },
    blurb: {
      "zh-hk": isHk
        ? `恒生指數重點藍籌 ${t.zh} (${t.symbol}) 10 年真實日線數據，支援對數線性回歸通道、每 10% 機率分位帶、自訂起始日錨定與歷史觸軌回歸統計。`
        : `${t.zh} (${t.symbol}) 10 年真實日線數據，支援對數線性回歸通道、每 10% 機率分位帶、即時 Z-Score、R² 趨勢擬合度與歷史均值回歸統計。`,
      en: isHk
        ? `10-year daily Hang Seng Index blue-chip history for ${t.en} (${t.symbol}): Log-Linear regression channel, 10% probability deciles, Z-Score, custom start anchor, and reversion stats.`
        : `10-year daily history for ${t.en} (${t.symbol}): OLS Log-Linear regression channel, 10% probability decile bands, Z-Score, R² fit, and historical reversion stats.`,
    },
  };
});

export function getTickerBySlug(slug: string) {
  return regressionTickers.find((t) => t.slug === slug.toLowerCase());
}

export function getTickerBySymbol(symbol: string) {
  return regressionTickers.find(
    (t) => t.symbol.toUpperCase() === symbol.toUpperCase()
  );
}
