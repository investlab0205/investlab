import assert from "node:assert/strict";
import { calculateBlackScholes, solveImpliedVolatility } from "./blackScholes.ts";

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

// --- Reverse Implied Volatility Solver Tests ---

// 1. Round-trip recovery: ATM Call (NVDA-like)
{
  const targetIv = 48.0;
  const forward = calculateBlackScholes({
    spotPrice: 135,
    strikePrice: 135,
    daysToExpiry: 30,
    impliedVolatilityPct: targetIv,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0.03,
  });
  const solved = solveImpliedVolatility({
    optionType: "call",
    marketPrice: forward.call.price,
    spotPrice: 135,
    strikePrice: 135,
    daysToExpiry: 30,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0.03,
  });
  assert.equal(solved.converged, true, "ATM Call should converge");
  assert.ok(solved.impliedVolatilityPct !== null);
  assert.ok(
    Math.abs(solved.impliedVolatilityPct - targetIv) < 0.05,
    `ATM Call IV error too large: got ${solved.impliedVolatilityPct}, expected ${targetIv}`
  );
  assert.ok(solved.iterations > 0 && solved.iterations <= 100);
  assert.ok(solved.greeks && Math.abs(solved.greeks.delta - forward.call.delta) < 0.002);
}

// 2. Round-trip recovery: OTM Put (SPY-like)
{
  const targetIv = 18.5;
  const forward = calculateBlackScholes({
    spotPrice: 595,
    strikePrice: 575,
    daysToExpiry: 45,
    impliedVolatilityPct: targetIv,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 1.3,
  });
  const solved = solveImpliedVolatility({
    optionType: "put",
    marketPrice: forward.put.price,
    spotPrice: 595,
    strikePrice: 575,
    daysToExpiry: 45,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 1.3,
  });
  assert.equal(solved.converged, true, "OTM Put should converge");
  assert.ok(solved.impliedVolatilityPct !== null);
  assert.ok(
    Math.abs(solved.impliedVolatilityPct - targetIv) < 0.05,
    `OTM Put IV error too large: got ${solved.impliedVolatilityPct}, expected ${targetIv}`
  );
  assert.ok(solved.greeks && solved.greeks.delta < 0);
  assert.ok(solved.greeks && Math.abs(solved.greeks.vegaPer1Pct - forward.put.vegaPer1Pct) < 0.01);
}

// 3. Round-trip recovery: ITM Call with dividend
{
  const targetIv = 32.0;
  const forward = calculateBlackScholes({
    spotPrice: 150,
    strikePrice: 135,
    daysToExpiry: 90,
    impliedVolatilityPct: targetIv,
    riskFreeRatePct: 4.5,
    dividendYieldPct: 2.5,
  });
  const solved = solveImpliedVolatility({
    optionType: "call",
    marketPrice: forward.call.price,
    spotPrice: 150,
    strikePrice: 135,
    daysToExpiry: 90,
    riskFreeRatePct: 4.5,
    dividendYieldPct: 2.5,
  });
  assert.equal(solved.converged, true, "ITM Call with dividend should converge");
  assert.ok(solved.impliedVolatilityPct !== null);
  assert.ok(
    Math.abs(solved.impliedVolatilityPct - targetIv) < 0.05,
    `ITM Call IV error too large: got ${solved.impliedVolatilityPct}, expected ${targetIv}`
  );
  assert.ok(solved.intrinsicFloor > 14, `Expected discounted intrinsic floor > 14, got ${solved.intrinsicFloor}`);
  assert.ok(solved.greeks && Math.abs(solved.greeks.probItmPct - forward.call.probItmPct) < 0.2);
}

// 4. Round-trip recovery: LEAPS Call & Put (365 DTE)
{
  const targetIv = 24.0;
  const forward = calculateBlackScholes({
    spotPrice: 230,
    strikePrice: 240,
    daysToExpiry: 365,
    impliedVolatilityPct: targetIv,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0.45,
  });
  const solvedCall = solveImpliedVolatility({
    optionType: "call",
    marketPrice: forward.call.price,
    spotPrice: 230,
    strikePrice: 240,
    daysToExpiry: 365,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0.45,
  });
  const solvedPut = solveImpliedVolatility({
    optionType: "put",
    marketPrice: forward.put.price,
    spotPrice: 230,
    strikePrice: 240,
    daysToExpiry: 365,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0.45,
  });
  assert.equal(solvedCall.converged, true, "LEAPS Call should converge");
  assert.equal(solvedPut.converged, true, "LEAPS Put should converge");
  assert.ok(solvedCall.impliedVolatilityPct !== null && Math.abs(solvedCall.impliedVolatilityPct - targetIv) < 0.05);
  assert.ok(solvedPut.impliedVolatilityPct !== null && Math.abs(solvedPut.impliedVolatilityPct - targetIv) < 0.05);
}

// 5. High-IV deep OTM stress test (verifies Newton + Bisection hybrid stability)
{
  const targetIv = 145.0;
  const forward = calculateBlackScholes({
    spotPrice: 100,
    strikePrice: 160,
    daysToExpiry: 60,
    impliedVolatilityPct: targetIv,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0,
  });
  const solved = solveImpliedVolatility({
    optionType: "call",
    marketPrice: forward.call.price,
    spotPrice: 100,
    strikePrice: 160,
    daysToExpiry: 60,
    riskFreeRatePct: 4.33,
    dividendYieldPct: 0,
  });
  assert.equal(solved.converged, true, "High-IV deep OTM call should converge");
  assert.ok(solved.impliedVolatilityPct !== null);
  assert.ok(
    Math.abs(solved.impliedVolatilityPct - targetIv) < 0.15,
    `High-IV OTM error too large: got ${solved.impliedVolatilityPct}, expected ${targetIv}`
  );
}

// 6. Arbitrage-bound rejection tests
{
  // Invalid price (<= 0)
  const zeroPrice = solveImpliedVolatility({
    optionType: "call",
    marketPrice: 0,
    spotPrice: 100,
    strikePrice: 100,
    daysToExpiry: 30,
  });
  assert.equal(zeroPrice.converged, false);
  assert.equal(zeroPrice.impliedVolatilityPct, null);
  assert.equal(zeroPrice.reason, "invalid_price");
  assert.equal(zeroPrice.iterations, 0);

  const negPrice = solveImpliedVolatility({
    optionType: "put",
    marketPrice: -2.5,
    spotPrice: 100,
    strikePrice: 100,
    daysToExpiry: 30,
  });
  assert.equal(negPrice.converged, false);
  assert.equal(negPrice.reason, "invalid_price");

  // Below discounted intrinsic floor (ITM Call)
  const belowCall = solveImpliedVolatility({
    optionType: "call",
    marketPrice: 45,
    spotPrice: 150,
    strikePrice: 100,
    daysToExpiry: 30,
    riskFreeRatePct: 5,
    dividendYieldPct: 0,
  });
  assert.equal(belowCall.converged, false);
  assert.equal(belowCall.impliedVolatilityPct, null);
  assert.equal(belowCall.reason, "below_intrinsic");
  assert.ok(belowCall.intrinsicFloor > 50, `Expected intrinsicFloor > 50, got ${belowCall.intrinsicFloor}`);
  assert.equal(belowCall.iterations, 0);

  // Below discounted intrinsic floor (ITM Put)
  const belowPut = solveImpliedVolatility({
    optionType: "put",
    marketPrice: 40,
    spotPrice: 100,
    strikePrice: 150,
    daysToExpiry: 30,
    riskFreeRatePct: 5,
    dividendYieldPct: 0,
  });
  assert.equal(belowPut.converged, false);
  assert.equal(belowPut.impliedVolatilityPct, null);
  assert.equal(belowPut.reason, "below_intrinsic");
  assert.ok(belowPut.intrinsicFloor > 49);

  // Above upper bound (Call > S*exp(-qT))
  const aboveCall = solveImpliedVolatility({
    optionType: "call",
    marketPrice: 105,
    spotPrice: 100,
    strikePrice: 100,
    daysToExpiry: 30,
    riskFreeRatePct: 5,
    dividendYieldPct: 0,
  });
  assert.equal(aboveCall.converged, false);
  assert.equal(aboveCall.impliedVolatilityPct, null);
  assert.equal(aboveCall.reason, "above_upper_bound");
  assert.equal(aboveCall.iterations, 0);

  // Above upper bound (Put > K*exp(-rT))
  const abovePut = solveImpliedVolatility({
    optionType: "put",
    marketPrice: 100,
    spotPrice: 100,
    strikePrice: 100,
    daysToExpiry: 365,
    riskFreeRatePct: 5,
    dividendYieldPct: 0,
  });
  assert.equal(abovePut.converged, false);
  assert.equal(abovePut.impliedVolatilityPct, null);
  assert.equal(abovePut.reason, "above_upper_bound");
}

console.log("All blackScholes unit tests passed!");
