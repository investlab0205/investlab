import assert from "node:assert/strict";
import { calculateBlackScholes } from "./blackScholes.ts";

// Standard textbook check: S=100, K=100, T=365d (1 yr), IV=20%, r=5%, q=0%
// Known Black-Scholes: Call ≈ 10.45, Put ≈ 5.57, Call Delta ≈ 0.6368
const res = calculateBlackScholes({
  spotPrice: 100,
  strikePrice: 100,
  daysToExpiry: 365,
  impliedVolatilityPct: 20,
  riskFreeRatePct: 5,
  dividendYieldPct: 0,
});

assert.ok(Math.abs(res.call.price - 10.45) < 0.05, `Expected call ~10.45, got ${res.call.price}`);
assert.ok(Math.abs(res.put.price - 5.57) < 0.05, `Expected put ~5.57, got ${res.put.price}`);
assert.ok(Math.abs(res.call.delta - 0.6368) < 0.005, `Expected call delta ~0.6368, got ${res.call.delta}`);

// Put-Call Parity: C - P = S - K * exp(-rT)
const parityLhs = res.call.price - res.put.price;
const parityRhs = 100 - 100 * Math.exp(-0.05);
assert.ok(Math.abs(parityLhs - parityRhs) < 0.03, `Put-Call Parity mismatch: ${parityLhs} vs ${parityRhs}`);

// Call Delta - Put Delta should equal 1 (when q=0)
assert.ok(Math.abs(res.call.delta - res.put.delta - 1) < 0.001);

// Theta for ATM long options should be negative
assert.ok(res.call.thetaPerDay < 0);
assert.ok(res.put.thetaPerDay < 0);

// Decay curve starts at 365 days and ends at 0
assert.equal(res.decayCurve[0].daysLeft, 365);
assert.equal(res.decayCurve[res.decayCurve.length - 1].daysLeft, 0);

console.log("All blackScholes unit tests passed!");
