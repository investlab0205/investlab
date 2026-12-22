import fs from "node:fs";
import path from "node:path";

const TICKERS_PATH = path.join(process.cwd(), "src", "data", "tickers.json");
const TICKERS = JSON.parse(fs.readFileSync(TICKERS_PATH, "utf-8"));

const OUT_DIR = path.join(process.cwd(), "public", "data", "prices");
fs.mkdirSync(OUT_DIR, { recursive: true });

async function fetchYahooChart(symbol, range = "10y") {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    symbol
  )}?range=${range}&interval=1d&events=history`;
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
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
    const usdToHkd =
      fxSeries.length > 0 ? fxSeries[fxSeries.length - 1][1] : 7.8;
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
    console.log(
      `Updated rates.json: USD/HKD=${usdToHkd}, US T-Bill=${usRiskFreeRatePct}%`
    );
  } catch (err) {
    console.warn("Skipped rates.json update:", err.message);
  }
}

async function fetchOne(item) {
  const series = await fetchYahooChart(item.symbol, "10y");
  if (series.length < 30) {
    throw new Error(`Too few points: ${series.length}`);
  }
  const fileName = `${item.symbol.replace(/[^A-Za-z0-9.-]/g, "_")}.json`;
  const displayName =
    item.market === "HK" ? `${item.zh} ${item.en}` : item.en;
  const payload = {
    symbol: item.symbol,
    name: displayName,
    zh: item.zh,
    en: item.en,
    market: item.market,
    currency: item.currency,
    lastUpdated: series[series.length - 1][0],
    count: series.length,
    series,
  };
  fs.writeFileSync(path.join(OUT_DIR, fileName), JSON.stringify(payload));
  return {
    symbol: item.symbol,
    name: displayName,
    zh: item.zh,
    en: item.en,
    market: item.market,
    currency: item.currency,
    file: fileName,
    lastDate: series[series.length - 1][0],
    lastClose: series[series.length - 1][1],
    count: series.length,
  };
}

async function main() {
  const manifest = [];
  const today = new Date().toISOString().slice(0, 10);
  const BATCH_SIZE = 5;

  for (let i = 0; i < TICKERS.length; i += BATCH_SIZE) {
    const batch = TICKERS.slice(i, i + BATCH_SIZE);
    const settled = await Promise.allSettled(batch.map((item) => fetchOne(item)));
    for (let j = 0; j < settled.length; j++) {
      const r = settled[j];
      const item = batch[j];
      if (r.status === "fulfilled") {
        manifest.push(r.value);
      } else {
        console.error(`Failed ${item.symbol}:`, r.reason?.message || r.reason);
      }
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "index.json"),
    JSON.stringify({ lastUpdated: today, tickers: manifest }, null, 2) + "\n"
  );
  await updateRates();
  console.log(`Done! Saved ${manifest.length}/${TICKERS.length} tickers to public/data/prices/`);
}

main();
