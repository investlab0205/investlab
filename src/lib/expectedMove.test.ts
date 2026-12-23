import assert from "node:assert/strict";
import { calculateExpectedMove } from "./expectedMove.ts";

// 1. Textbook 1-year check: S=100, IV=20%, DTE=365 -> EM_1sigma = 20, EM_2sigma = 40
{
  const res = calculateExpectedMove({
    spotPrice: 100,
    impliedVolatilityPct: 20,
    daysToExpiry: 365,
  });

  assert.equal(res.isValid, true);
  assert.deepEqual(res.errors, []);
  assert.equal(res.oneSigma.moveDollar, 20);
  assert.equal(res.oneSigma.movePct, 20);
  assert.equal(res.oneSigma.lowerPrice, 80);
  assert.equal(res.oneSigma.upperPrice, 120);

  assert.equal(res.twoSigma.moveDollar, 40);
  assert.equal(res.twoSigma.movePct, 40);
  assert.equal(res.twoSigma.lowerPrice, 60);
  assert.equal(res.twoSigma.upperPrice, 140);
  assert.equal(res.straddle, null);
}

// 2. Earnings short-DTE check: NVDA S=135, IV=82%, DTE=5
// EM_1sigma = 135 * 0.82 * sqrt(5/365) = 110.7 * 0.117041147... ≈ 12.956 -> 12.96
{
  const res = calculateExpectedMove({
    spotPrice: 135,
    impliedVolatilityPct: 82,
    daysToExpiry: 5,
    atmCallPrice: 7.2,
    atmPutPrice: 6.9,
  });

  assert.equal(res.isValid, true);
  assert.ok(
    Math.abs(res.oneSigma.moveDollar - 12.96) <= 0.01,
    `Expected ~12.96, got ${res.oneSigma.moveDollar}`
  );
  assert.ok(
    Math.abs(res.twoSigma.moveDollar - 25.91) <= 0.02,
    `Expected ~25.91, got ${res.twoSigma.moveDollar}`
  );

  // ATM Straddle: 7.2 + 6.9 = 14.10; 0.85x = 11.985 -> 11.99; 1.0x = 14.10
  assert.ok(res.straddle !== null);
  assert.equal(res.straddle.straddleCost, 14.1);
  assert.equal(res.straddle.marketMaker.moveDollar, 11.99);
  assert.equal(res.straddle.marketMaker.lowerPrice, 123.02);
  assert.equal(res.straddle.marketMaker.upperPrice, 146.99);

  assert.equal(res.straddle.fullStraddle.moveDollar, 14.1);
  assert.equal(res.straddle.fullStraddle.lowerPrice, 120.9);
  assert.equal(res.straddle.fullStraddle.upperPrice, 149.1);

  // Diff vs IV: 11.985 - 12.95645... ≈ -0.97
  assert.ok(
    Math.abs(res.straddle.diffVsIvDollar - -0.97) <= 0.02,
    `Expected diff ~-0.97, got ${res.straddle.diffVsIvDollar}`
  );
}

// 3. Lower bound floor at 0 when high IV & long DTE push 2-sigma below 0
{
  const res = calculateExpectedMove({
    spotPrice: 50,
    impliedVolatilityPct: 120,
    daysToExpiry: 365,
  });

  assert.equal(res.isValid, true);
  assert.equal(res.oneSigma.moveDollar, 60);
  assert.equal(res.oneSigma.lowerPrice, 0);
  assert.equal(res.oneSigma.upperPrice, 110);
  assert.equal(res.twoSigma.moveDollar, 120);
  assert.equal(res.twoSigma.lowerPrice, 0);
  assert.equal(res.twoSigma.upperPrice, 170);
}

// 4. Graceful handling of zero DTE and zero IV
{
  const zeroDte = calculateExpectedMove({
    spotPrice: 200,
    impliedVolatilityPct: 30,
    daysToExpiry: 0,
  });
  assert.equal(zeroDte.isValid, true);
  assert.equal(zeroDte.oneSigma.moveDollar, 0);
  assert.equal(zeroDte.oneSigma.lowerPrice, 200);
  assert.equal(zeroDte.oneSigma.upperPrice, 200);

  const zeroIv = calculateExpectedMove({
    spotPrice: 200,
    impliedVolatilityPct: 0,
    daysToExpiry: 30,
  });
  assert.equal(zeroIv.isValid, true);
  assert.equal(zeroIv.oneSigma.moveDollar, 0);
  assert.equal(zeroIv.dailyMoveDollar, 0);
}

// 5. Graceful handling of zero or negative spotPrice / IV / DTE / straddle legs
{
  const zeroSpot = calculateExpectedMove({
    spotPrice: 0,
    impliedVolatilityPct: 40,
    daysToExpiry: 14,
  });
  assert.equal(zeroSpot.isValid, false);
  assert.ok(zeroSpot.errors.includes("INVALID_SPOT_PRICE"));
  assert.equal(zeroSpot.oneSigma.moveDollar, 0);
  assert.equal(zeroSpot.straddle, null);

  const negInputs = calculateExpectedMove({
    spotPrice: -100,
    impliedVolatilityPct: -20,
    daysToExpiry: -5,
    atmCallPrice: -3,
    atmPutPrice: -2,
  });
  assert.equal(negInputs.isValid, false);
  assert.deepEqual(negInputs.errors, [
    "INVALID_SPOT_PRICE",
    "INVALID_IV",
    "INVALID_DTE",
    "INVALID_ATM_CALL",
    "INVALID_ATM_PUT",
  ]);
  assert.equal(Number.isNaN(negInputs.oneSigma.moveDollar), false);
  assert.equal(Number.isFinite(negInputs.twoSigma.upperPrice), true);
  assert.equal(negInputs.straddle, null);
}

// 6. NaN / Infinity inputs do not leak NaN or Infinity
{
  const nanRes = calculateExpectedMove({
    spotPrice: Number.NaN,
    impliedVolatilityPct: Number.POSITIVE_INFINITY,
    daysToExpiry: Number.NaN,
  });
  assert.equal(nanRes.isValid, false);
  assert.equal(nanRes.oneSigma.moveDollar, 0);
  assert.equal(nanRes.oneSigma.movePct, 0);
  assert.equal(nanRes.twoSigma.upperPrice, 0);
}

// 7. Zero straddle legs produce null straddle (no division/noise)
{
  const zeroStraddle = calculateExpectedMove({
    spotPrice: 100,
    impliedVolatilityPct: 25,
    daysToExpiry: 30,
    atmCallPrice: 0,
    atmPutPrice: 0,
  });
  assert.equal(zeroStraddle.isValid, true);
  assert.equal(zeroStraddle.straddle, null);
}

console.log("All expectedMove unit tests passed!");
