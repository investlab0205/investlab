import assert from "node:assert/strict";
import { computeRegressionChannel, parsePriceCsv } from "./regressionChannel.ts";

// 1. Perfect exponential trend: R^2 in log mode must be ~1.0 and Z-Score ~0
const perfectBars = Array.from({ length: 100 }, (_, i) => ({
  date: `2025-01-${String((i % 28) + 1).padStart(2, "0")}`,
  close: 100 * Math.exp(0.001 * i),
}));
const resPerfect = computeRegressionChannel(perfectBars, 100, "log");
assert.ok(resPerfect.rSquared > 0.999, `Expected R^2 ~1, got ${resPerfect.rSquared}`);
assert.ok(Math.abs(resPerfect.currentZScore) < 0.05);

// 2. Oscillating mean-reverting series: should detect reversion episodes
const oscBars = Array.from({ length: 200 }, (_, i) => ({
  date: `2024-${String(Math.floor(i / 28) + 1).padStart(2, "0")}-${String((i % 28) + 1).padStart(2, "0")}`,
  close: 100 + 0.1 * i + 10 * Math.sin((i / 25) * Math.PI * 2),
}));
const resOsc = computeRegressionChannel(oscBars, 200, "linear", 1.2);
assert.ok(resOsc.reversionStats.episodesCount >= 3, `Expected >=3 reversion episodes, got ${resOsc.reversionStats.episodesCount}`);
assert.ok(resOsc.reversionStats.avgDaysToRevert > 0);
assert.ok(resOsc.reversionStats.avgReturnPct > 0);

// 3. Custom start date anchoring test
const datedBars = Array.from({ length: 30 }, (_, i) => ({
  date: `2026-01-${String(i + 1).padStart(2, "0")}`,
  close: 100 + i,
}));
const resAnchored = computeRegressionChannel(datedBars, 30, "linear", 1.5, "2026-01-15");
assert.equal(resAnchored.startDate, "2026-01-15");
assert.equal(resAnchored.totalBarsUsed, 16);

// 4. CSV parser test
const sampleCsv = `Date,Open,High,Low,Close,Adj Close,Volume
2026-01-02,100,105,99,104,104.5,1000000
2026-01-03,104,106,102,105,105.2,1200000`;
const parsed = parsePriceCsv(sampleCsv);
assert.equal(parsed.length, 2);
assert.equal(parsed[0].close, 104.5);

console.log("All regressionChannel unit tests passed!");
