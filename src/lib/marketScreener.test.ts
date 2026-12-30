import assert from "node:assert/strict";
import {
  compute52WeekMetrics,
  computeAnnualizedVolatilityPct,
  computeMaCrossSpread,
  computeReturnPct,
  computeSma,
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
// 2a. Latest is at 52W high -> drawdown = 0, distFrom52wLowPct = +50%
const atHigh = [80, 90, 100, 110, 120];
const mHigh = compute52WeekMetrics(atHigh, 252);
assert.equal(mHigh.high52w, 120);
assert.equal(mHigh.low52w, 80);
assert.equal(mHigh.drawdown52wPct, 0);
assert.equal(mHigh.distFrom52wLowPct, 50);

// 2b. Peak 200, latest 150 -> drawdown = -25%, distFrom52wLowPct = +50%
const dropped = [100, 200, 180, 150];
const mDrop = compute52WeekMetrics(dropped, 252);
assert.equal(mDrop.high52w, 200);
assert.equal(mDrop.low52w, 100);
assert.equal(mDrop.drawdown52wPct, -25);
assert.equal(mDrop.distFrom52wLowPct, 50);

// 2c. Latest is at 52W low -> distFrom52wLowPct = 0 (never negative)
const atLow = [150, 120, 100, 80];
const mLow = compute52WeekMetrics(atLow, 252);
assert.equal(mLow.low52w, 80);
assert.equal(mLow.distFrom52wLowPct, 0);

// 2d. Window respects last 252 bars (ignores older higher peak & older lower trough)
const oldPeak = [500, ...Array.from({ length: 252 }, () => 100)];
const mWindow = compute52WeekMetrics(oldPeak, 252);
assert.equal(mWindow.high52w, 100);
assert.equal(mWindow.drawdown52wPct, 0);
assert.equal(mWindow.distFrom52wLowPct, 0);

const oldLow = [20, ...Array.from({ length: 251 }, () => 100), 120];
const mWindowLow = compute52WeekMetrics(oldLow, 252);
assert.equal(mWindowLow.low52w, 100);
assert.equal(mWindowLow.distFrom52wLowPct, 20);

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
assert.equal(combined.low52w, 110);
assert.equal(combined.drawdown52wPct, 0);
assert.equal(combined.distFrom52wLowPct, 13.64);
assert.equal(combined.return1yPct, 25);
assert.ok(combined.ma50 !== null);
assert.ok(combined.ma200 !== null);
assert.ok(combined.ma50VsMa200Pct !== null);
assert.ok(combined.rsi14 !== null);
assert.ok(combined.volatility1yPct !== null);

// 6. 50-day SMA & MA50 vs MA200 Golden/Death Cross spread
// 6a. Fewer than 50 bars -> ma50 is null, spread is null
const bars49 = Array.from({ length: 49 }, () => 100);
assert.equal(computeSma(bars49, 50), null);
const cross49 = computeMaCrossSpread(bars49, 50, 200);
assert.equal(cross49.ma50, null);
assert.equal(cross49.ma200, null);
assert.equal(cross49.ma50VsMa200Pct, null);

// 6b. 100 bars (>= 50, < 200) -> ma50 populated, ma200 & spread null
const bars100 = Array.from({ length: 100 }, () => 120);
assert.equal(computeSma(bars100, 50), 120);
const cross100 = computeMaCrossSpread(bars100, 50, 200);
assert.equal(cross100.ma50, 120);
assert.equal(cross100.ma200, null);
assert.equal(cross100.ma50VsMa200Pct, null);

// 6c. Golden Cross: first 150 bars at 100, last 50 bars at 140
// ma50 = 140, ma200 = (150*100 + 50*140)/200 = 110 -> spread = (140-110)/110 * 100 = +27.27%
const goldenSeries = [
  ...Array.from({ length: 150 }, () => 100),
  ...Array.from({ length: 50 }, () => 140),
];
const goldenCross = computeMaCrossSpread(goldenSeries, 50, 200);
assert.equal(goldenCross.ma50, 140);
assert.equal(goldenCross.ma200, 110);
assert.equal(goldenCross.ma50VsMa200Pct, 27.27);

// 6d. Death Cross: first 150 bars at 140, last 50 bars at 100
// ma50 = 100, ma200 = (150*140 + 50*100)/200 = 130 -> spread = (100-130)/130 * 100 = -23.08%
const deathSeries = [
  ...Array.from({ length: 150 }, () => 140),
  ...Array.from({ length: 50 }, () => 100),
];
const deathCross = computeMaCrossSpread(deathSeries, 50, 200);
assert.equal(deathCross.ma50, 100);
assert.equal(deathCross.ma200, 130);
assert.equal(deathCross.ma50VsMa200Pct, -23.08);

// 6e. Flat 200 bars -> ma50 === ma200 -> spread = 0
const flat200 = Array.from({ length: 200 }, () => 100);
const flatCross = computeMaCrossSpread(flat200, 50, 200);
assert.equal(flatCross.ma50, 100);
assert.equal(flatCross.ma200, 100);
assert.equal(flatCross.ma50VsMa200Pct, 0);

console.log("All marketScreener indicator unit tests passed!");
