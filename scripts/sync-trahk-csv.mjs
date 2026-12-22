import fs from "node:fs";
import path from "node:path";

/**
 * Sync Hang Seng Index constituents in src/data/tickers.json from an official
 * Tracker Fund of Hong Kong (trahk.com.hk) Daily Holdings CSV file.
 *
 * Usage:
 *   npm run sync:trahk -- "C:\path\to\TraHK_Daily_Holdings.csv"
 */

const csvPath = process.argv[2];
if (!csvPath || !fs.existsSync(csvPath)) {
  console.error("Usage: npm run sync:trahk -- <path-to-official-trahk-holdings.csv>");
  process.exit(1);
}

const TICKERS_PATH = path.join(process.cwd(), "src", "data", "tickers.json");
const PRICES_DIR = path.join(process.cwd(), "public", "data", "prices");

const existing = JSON.parse(fs.readFileSync(TICKERS_PATH, "utf-8"));
const existingBySymbol = new Map(existing.map((t) => [t.symbol.toUpperCase(), t]));

// Always keep all US tickers + Tracker Fund 2800.HK
const pinned = existing.filter((t) => t.market === "US" || t.symbol === "2800.HK");

const rawCsv = fs.readFileSync(csvPath, "utf-8");
const lines = rawCsv
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean);

// Parse HKEX stock codes (1-4 digit numeric codes like 700, 0700, 0005.HK, 9988 HK)
const parsedHsi = new Map();

for (const line of lines) {
  // Basic CSV split respecting quoted fields
  const cols = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      cols.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cols.push(cur.trim());

  // Find a column that looks like a 1-4 digit HKEX stock code (excluding 2800)
  let code = null;
  let nameCandidate = "";

  for (let idx = 0; idx < cols.length; idx++) {
    const cell = cols[idx].replace(/^=/, "").replace(/"/g, "").trim();
    const m = cell.match(/^0*(\d{1,4})(?:\.HK|\s+HK)?$/i);
    if (m) {
      const num = Number(m[1]);
      if (num >= 1 && num <= 9999 && num !== 2800) {
        code = String(num).padStart(4, "0") + ".HK";
        nameCandidate = (cols[idx + 1] || cols[idx - 1] || "").replace(/"/g, "").trim();
        break;
      }
    }
  }

  if (code && !parsedHsi.has(code)) {
    parsedHsi.set(code, nameCandidate || code);
  }
}

if (parsedHsi.size < 50) {
  console.error(
    `Parsed only ${parsedHsi.size} HK stock codes from CSV. Aborting to protect tickers.json.`
  );
  process.exit(1);
}

const nextHsi = [];
const added = [];

for (const [symbol, csvName] of Array.from(parsedHsi.entries()).sort((a, b) =>
  a[0].localeCompare(b[0])
)) {
  const prev = existingBySymbol.get(symbol);
  if (prev) {
    nextHsi.push(prev);
  } else {
    const slug = symbol.toLowerCase().replace(".", "-");
    const entry = {
      slug,
      symbol,
      market: "HK",
      currency: "HKD",
      zh: csvName,
      en: csvName,
    };
    nextHsi.push(entry);
    added.push(symbol);
  }
}

const nextSet = new Set(nextHsi.map((t) => t.symbol));
const removed = existing
  .filter((t) => t.market === "HK" && t.symbol !== "2800.HK" && !nextSet.has(t.symbol))
  .map((t) => t.symbol);

// Clean up removed price JSON files
for (const sym of removed) {
  const filePath = path.join(PRICES_DIR, `${sym}.json`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

const merged = [...pinned, ...nextHsi];
fs.writeFileSync(TICKERS_PATH, JSON.stringify(merged, null, 2) + "\n");

console.log(`Synced HSI constituents from official CSV!`);
console.log(`Total tickers: ${merged.length} (US+2800: ${pinned.length}, HSI: ${nextHsi.length})`);
console.log(`Added (${added.length}): ${added.join(", ") || "None"}`);
console.log(`Removed (${removed.length}): ${removed.join(", ") || "None"}`);
console.log(`Next step: run "npm run fetch:prices" to download 10Y history for any new constituents.`);
