import assert from "node:assert/strict";
import {
  compute52WeekMetrics,
  computeAnnualizedVolatilityPct,
  computeReturnPct,
  computeSmaDistance,
  computeTechnicalIndicators,
  computeWilderRsi,
} from "./screenerIndicators.ts";

// 1. Wilder RSI-14 edge cases
// 1a. Insufficient data (< 15 points) returns null
assert.equal(computeWilderRsi([100, 101, 102], 14), null);

// 1b. Strictly rising series -> RSI = 100
const strictlyUp = Array.from({ length: 30 }, (_, i) => 100 + i);
assert.equal(computeWilderRsi(strictlyUp, 14), 100);

// 1c. Strictly falling series -> RSI = 0
const strictlyDown = Array.from({ length: 30 }, (_, i) => 200 - i);
assert.equal(computeWilderRsi(strictlyDown, 14), 0);

// 1d. Flat series -> RSI = 50
const flatSeries = Array.from({ length: 30 }, () => 100);
assert.equal(computeWilderRsi(flatSeries, 14), 50);

// 1e. Alternating +1 / -1 series -> RSI close to 50
const altSeries = Array.from({ length: 50 }, (_, i) => (i % 2 === 0 ? 100 : 101));
const altRsi = computeWilderRsi(altSeries, 14);
assert.ok(altRsi !== null && altRsi > 45 && altRsi < 55, `Expected ~50, got ${altRsi}`);

// 2. 52-Week High / Low / Drawdown
// 2a. Latest is at 52W high -> drawdown = 0
const atHigh = [80, 90, 100, 110, 120];
const mHigh = compute52WeekMetrics(atHigh, 252);
assert.equal(mHigh.high52w, 120);
assert.equal(mHigh.low52w, 80);
assert.equal(mHigh.drawdown52wPct, 0);

// 2b. Peak 200, latest 150 -> drawdown = -25%
const dropped = [100, 200, 180, 150];
const mDrop = compute52WeekMetrics(dropped, 252);
assert.equal(mDrop.high52w, 200);
assert.equal(mDrop.low52w, 100);
assert.equal(mDrop.drawdown52wPct, -25);

// 2c. Window respects last 252 bars (ignores older higher peak)
const oldPeak = [500, ...Array.from({ length: 252 }, () => 100)];
const mWindow = compute52WeekMetrics(oldPeak, 252);
assert.equal(mWindow.high52w, 100);
assert.equal(mWindow.drawdown52wPct, 0);

// 3. 200-day SMA & distance
// 3a. Fewer than 200 bars -> nulls
const shortSma = computeSmaDistance(Array.from({ length: 199 }, () => 100), 200);
assert.equal(shortSma.ma200, null);
assert.equal(shortSma.distFromMa200Pct, null);

// 3b. Exactly 200 bars: 199 bars at 100, last bar at 120 -> MA = 100.1, dist ~ +19.88%
const bars200 = [...Array.from({ length: 199 }, () => 100), 120];
const smaRes = computeSmaDistance(bars200, 200);
assert.equal(smaRes.ma200, 100.1);
assert.equal(smaRes.distFromMa200Pct, 19.88);

// 3c. Below 200D MA: 199 bars at 100, last bar at 80 -> MA = 99.9, dist ~ -19.92%
const barsBelow = [...Array.from({ length: 199 }, () => 100), 80];
const smaBelow = computeSmaDistance(barsBelow, 200);
assert.equal(smaBelow.ma200, 99.9);
assert.equal(smaBelow.distFromMa200Pct, -19.92);

// 4. 1-Year Annualized Volatility
// 4a. Constant price -> 0% volatility
const constVol = computeAnnualizedVolatilityPct(Array.from({ length: 100 }, () => 50), 252);
assert.equal(constVol, 0);

// 4b. Constant daily log return (smooth exponential) -> 0% volatility (zero variance of returns)
const expSeries = Array.from({ length: 260 }, (_, i) => 100 * Math.exp(0.001 * i));
const expVol = computeAnnualizedVolatilityPct(expSeries, 252);
assert.equal(expVol, 0);

// 4c. Alternating +1% / -1% log returns -> stdDev ~ 0.01 * sqrt(252) * 100 ≈ 15.87%
const volSeries: number[] = [100];
for (let i = 1; i <= 252; i++) {
  const r = i % 2 === 1 ? 0.01 : -0.01;
  volSeries.push(volSeries[i - 1] * Math.exp(r));
}
const calcVol = computeAnnualizedVolatilityPct(volSeries, 252);
assert.ok(
  calcVol !== null && Math.abs(calcVol - 15.91) < 0.2,
  `Expected annualized vol ~15.91%, got ${calcVol}`
);

// 4d. Insufficient points (< 3) -> null
assert.equal(computeAnnualizedVolatilityPct([100, 105], 252), null);

// 5. 1-Year Return % & combined helper
const retSeries = [100, ...Array.from({ length: 251 }, () => 110), 125];
assert.equal(computeReturnPct(retSeries, 252), 25);
assert.equal(computeReturnPct([100, 125], 252), null);

const combined = computeTechnicalIndicators(retSeries);
assert.equal(combined.high52w, 125);
assert.equal(combined.drawdown52wPct, 0);
assert.equal(combined.return1yPct, 25);
assert.ok(combined.ma200 !== null);
assert.ok(combined.rsi14 !== null);
assert.ok(combined.volatility1yPct !== null);

console.log("All marketScreener indicator unit tests passed!");
