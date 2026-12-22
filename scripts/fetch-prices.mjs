import fs from "node:fs";
import path from "node:path";

const TICKERS = [
  { symbol: "SPY", name: "SPDR S&P 500 ETF", market: "US", currency: "USD" },
  { symbol: "QQQ", name: "Invesco QQQ Trust", market: "US", currency: "USD" },
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", market: "US", currency: "USD" },
  { symbol: "IWM", name: "iShares Russell 2000 ETF", market: "US", currency: "USD" },
  { symbol: "GLD", name: "SPDR Gold Shares", market: "US", currency: "USD" },
  { symbol: "TLT", name: "iShares 20+ Yr Treasury ETF", market: "US", currency: "USD" },
  { symbol: "NVDA", name: "NVIDIA Corp.", market: "US", currency: "USD" },
  { symbol: "AAPL", name: "Apple Inc.", market: "US", currency: "USD" },
  { symbol: "MSFT", name: "Microsoft Corp.", market: "US", currency: "USD" },
  { symbol: "TSLA", name: "Tesla Inc.", market: "US", currency: "USD" },
  { symbol: "AMZN", name: "Amazon.com Inc.", market: "US", currency: "USD" },
  { symbol: "META", name: "Meta Platforms", market: "US", currency: "USD" },
  { symbol: "GOOGL", name: "Alphabet Inc.", market: "US", currency: "USD" },
  { symbol: "TSM", name: "TSMC (ADR)", market: "US", currency: "USD" },
  { symbol: "AMD", name: "Advanced Micro Devices", market: "US", currency: "USD" },
  { symbol: "PLTR", name: "Palantir Technologies", market: "US", currency: "USD" },
  { symbol: "AVGO", name: "Broadcom Inc.", market: "US", currency: "USD" },
  { symbol: "NFLX", name: "Netflix Inc.", market: "US", currency: "USD" },
  { symbol: "COST", name: "Costco Wholesale", market: "US", currency: "USD" },
  { symbol: "BRK-B", name: "Berkshire Hathaway B", market: "US", currency: "USD" },
  { symbol: "COIN", name: "Coinbase Global", market: "US", currency: "USD" },
  { symbol: "2800.HK", name: "盈富基金 Tracker Fund", market: "HK", currency: "HKD" },
  { symbol: "0700.HK", name: "騰訊控股 Tencent", market: "HK", currency: "HKD" },
  { symbol: "9988.HK", name: "阿里巴巴 Alibaba", market: "HK", currency: "HKD" },
  { symbol: "0005.HK", name: "匯豐控股 HSBC", market: "HK", currency: "HKD" },
  { symbol: "3690.HK", name: "美團 Meituan", market: "HK", currency: "HKD" },
  { symbol: "1810.HK", name: "小米集團 Xiaomi", market: "HK", currency: "HKD" },
  { symbol: "1211.HK", name: "比亞迪股份 BYD", market: "HK", currency: "HKD" },
  { symbol: "0941.HK", name: "中國移動 China Mobile", market: "HK", currency: "HKD" },
  { symbol: "0388.HK", name: "香港交易所 HKEX", market: "HK", currency: "HKD" },
];

const OUT_DIR = path.join(process.cwd(), "public", "data", "prices");
fs.mkdirSync(OUT_DIR, { recursive: true });

async function fetchYahooChart(symbol, range = "10y") {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol
  )}?range=${range}&interval=1d&events=history`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${symbol}`);
  }
  const json = await res.json();
  const result = json?.chart?.result?.[0];
  if (!result || !result.timestamp) {
    throw new Error(`No chart data for ${symbol}`);
  }

  const timestamps = result.timestamp;
  const closes = result.indicators?.quote?.[0]?.close ?? [];
  const adjCloses = result.indicators?.adjclose?.[0]?.adjclose ?? closes;

  const series = [];
  for (let i = 0; i < timestamps.length; i++) {
    const raw = adjCloses[i] ?? closes[i];
    if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0) continue;
    const date = new Date(timestamps[i] * 1000).toISOString().slice(0, 10);
    series.push([date, Math.round(raw * 100) / 100]);
  }
  return series;
}

async function updateRates() {
  try {
    const fxSeries = await fetchYahooChart("HKD=X", "5d");
    const irxSeries = await fetchYahooChart("^IRX", "5d");
    const usdToHkd = fxSeries.length > 0 ? fxSeries[fxSeries.length - 1][1] : 7.78;
    const usRiskFreeRatePct =
      irxSeries.length > 0 ? irxSeries[irxSeries.length - 1][1] : 4.25;

    const ratesPath = path.join(process.cwd(), "src", "data", "rates.json");
    const today = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(
      ratesPath,
      JSON.stringify(
        {
          usdToHkd: Math.round(usdToHkd * 1000) / 1000,
          usRiskFreeRatePct: Math.round(usRiskFreeRatePct * 100) / 100,
          lastUpdated: today,
          source: "Yahoo Finance (HKD=X & ^IRX 13-Week T-Bill)",
        },
        null,
        2
      ) + "\n"
    );
    console.log(`Updated rates.json: USD/HKD=${usdToHkd}, US T-Bill=${usRiskFreeRatePct}%`);
  } catch (err) {
    console.warn("Skipped rates.json update:", err.message);
  }
}

async function main() {
  const manifest = [];
  const today = new Date().toISOString().slice(0, 10);

  for (const item of TICKERS) {
    try {
      const series = await fetchYahooChart(item.symbol, "10y");
      if (series.length < 30) {
        console.warn(`Too few points for ${item.symbol}: ${series.length}`);
        continue;
      }
      const fileName = `${item.symbol.replace(/[^A-Za-z0-9.-]/g, "_")}.json`;
      const payload = {
        symbol: item.symbol,
        name: item.name,
        market: item.market,
        currency: item.currency,
        lastUpdated: series[series.length - 1][0],
        count: series.length,
        series,
      };
      fs.writeFileSync(path.join(OUT_DIR, fileName), JSON.stringify(payload));
      manifest.push({
        symbol: item.symbol,
        name: item.name,
        market: item.market,
        currency: item.currency,
        file: fileName,
        lastDate: series[series.length - 1][0],
        lastClose: series[series.length - 1][1],
        count: series.length,
      });
      console.log(`Fetched ${item.symbol}: ${series.length} days (latest ${series[series.length - 1][0]})`);
    } catch (err) {
      console.error(`Failed ${item.symbol}:`, err.message);
    }
    // Gentle delay to avoid rate limits
    await new Promise((r) => setTimeout(r, 250));
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "index.json"),
    JSON.stringify({ lastUpdated: today, tickers: manifest }, null, 2) + "\n"
  );
  await updateRates();
  console.log(`Done! Saved ${manifest.length} tickers to public/data/prices/`);
}

main();
