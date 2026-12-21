import assert from "node:assert/strict";
import { calculateDividendFire } from "./dividendCalculator.ts";

// 1. DRIP ON vs DRIP OFF: DRIP ON must produce strictly higher final value & monthly income
const dripOn = calculateDividendFire({
  initialPrincipalUsd: 30000,
  monthlyContributionUsd: 1000,
  years: 20,
  startingYieldPct: 4,
  annualDividendGrowthPct: 5,
  annualPriceGrowthPct: 5,
  withholdingTaxPct: 15,
  reinvestDividends: true,
});

const dripOff = calculateDividendFire({
  initialPrincipalUsd: 30000,
  monthlyContributionUsd: 1000,
  years: 20,
  startingYieldPct: 4,
  annualDividendGrowthPct: 5,
  annualPriceGrowthPct: 5,
  withholdingTaxPct: 15,
  reinvestDividends: false,
});

assert.ok(
  dripOn.finalPortfolioValueUsd > dripOff.finalPortfolioValueUsd,
  "DRIP ON should beat DRIP OFF"
);
assert.ok(
  dripOn.finalMonthlyNetDividendUsd > dripOff.finalMonthlyNetDividendUsd,
  "DRIP ON should generate higher monthly dividend income"
);

// 2. 0% HK tax vs 30% US tax: 0% tax must have 0 tax paid and strictly higher income
const hkTax = calculateDividendFire({
  initialPrincipalUsd: 50000,
  monthlyContributionUsd: 500,
  years: 15,
  startingYieldPct: 5,
  annualDividendGrowthPct: 3,
  annualPriceGrowthPct: 2,
  withholdingTaxPct: 0,
  reinvestDividends: true,
});

const usTax = calculateDividendFire({
  initialPrincipalUsd: 50000,
  monthlyContributionUsd: 500,
  years: 15,
  startingYieldPct: 5,
  annualDividendGrowthPct: 3,
  annualPriceGrowthPct: 2,
  withholdingTaxPct: 30,
  reinvestDividends: true,
});

assert.equal(hkTax.totalTaxPaidUsd, 0);
assert.ok(usTax.totalTaxPaidUsd > 10000);
assert.ok(hkTax.finalMonthlyNetDividendUsd > usTax.finalMonthlyNetDividendUsd);
assert.equal(hkTax.yearlyPoints.length, 16);

console.log("All dividendCalculator unit tests passed!");
