import assert from "node:assert/strict";
import {
  calculateAverageDown,
  calculateKellyCriterion,
  calculatePositionSize,
  solveTargetAveragePrice,
} from "./positionCalculator.ts";

// 1. Average Down: 50 @ $150 + 50 @ $120 = 100 shares @ $135
const avg = calculateAverageDown(
  [
    { id: "1", shares: 50, price: 150 },
    { id: "2", shares: 50, price: 120 },
  ],
  120
);
assert.equal(avg.totalShares, 100);
assert.equal(avg.totalCost, 13500);
assert.equal(avg.averagePrice, 135);
assert.equal(avg.breakevenGainPct, 12.5);

// 2. Target Average Solver: 50 @ $150, buy at $120, target $130 -> need 100 more shares
const target = solveTargetAveragePrice(50, 150, 120, 130);
assert.equal(target.achievable, true);
assert.equal(target.additionalSharesNeeded, 100);
assert.equal(target.additionalCapitalNeeded, 12000);

// 3. Position Sizing: $50,000 account, 2% risk ($1,000), entry $100, stop $95 ($5 risk/share) -> 200 shares
const pos = calculatePositionSize({
  accountSize: 50000,
  riskPct: 2,
  entryPrice: 100,
  stopLossPrice: 95,
  targetPrice: 115,
});
assert.equal(pos.valid, true);
assert.equal(pos.recommendedShares, 200);
assert.equal(pos.positionCost, 20000);
assert.equal(pos.riskRewardRatio, 3);

// 4. Kelly Criterion: 55% win rate, 1.5 win/loss ratio -> f* = 0.55 - 0.45/1.5 = 25%
const kelly = calculateKellyCriterion(55, 1.5);
assert.equal(kelly.positiveExpectancy, true);
assert.equal(kelly.fullKellyPct, 25);
assert.equal(kelly.halfKellyPct, 12.5);

console.log("All positionCalculator unit tests passed!");
