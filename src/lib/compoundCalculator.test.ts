import assert from "node:assert/strict";
import { calculateCompoundInterest } from "./compoundCalculator.ts";

// 1. Classic check: $10,000 initial, $0 contrib, 10% annual compounding, 10 years -> $25,937.42
const pure = calculateCompoundInterest({
  initialPrincipal: 10000,
  contributionAmount: 0,
  contributionFreq: "monthly",
  annualReturnPct: 10,
  compoundFreq: "annually",
  years: 10,
  inflationPct: 0,
});
assert.ok(
  Math.abs(pure.finalNominalBalance - 25937.42) < 1,
  `Expected ~25937.42, got ${pure.finalNominalBalance}`
);
assert.equal(pure.finalNominalBalance, pure.finalRealBalance);

// 2. With 3% inflation: real purchasing power must be strictly less than nominal
const withInf = calculateCompoundInterest({
  initialPrincipal: 10000,
  contributionAmount: 1000,
  contributionFreq: "monthly",
  annualReturnPct: 8,
  compoundFreq: "monthly",
  years: 20,
  inflationPct: 3,
});
assert.equal(withInf.totalContributed, 250000);
assert.ok(withInf.finalNominalBalance > 600000);
assert.ok(withInf.finalRealBalance < withInf.finalNominalBalance);
assert.equal(withInf.yearlyPoints.length, 21);

// 3. Negative annual return must report true negative net gain/loss
const neg = calculateCompoundInterest({
  initialPrincipal: 10000,
  contributionAmount: 0,
  contributionFreq: "monthly",
  annualReturnPct: -5,
  compoundFreq: "annually",
  years: 5,
  inflationPct: 0,
});
assert.ok(neg.finalNominalBalance < 10000);
assert.ok(
  neg.totalInterest < 0,
  `Expected negative totalInterest for -5% return, got ${neg.totalInterest}`
);

console.log("All compoundCalculator unit tests passed!");
