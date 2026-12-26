import assert from "node:assert/strict";
import { analyzeOptionStrategy, calculatePnlAtPrice } from "./optionsCalculator.ts";

// 1. Cash-Secured Put (Wheel): Strike 100, Premium 2.5, 2 contracts, 30 DTE
const csp = analyzeOptionStrategy({
  strategy: "cash_secured_put",
  stockPrice: 105,
  strikePrice: 100,
  premium: 2.5,
  shortStrikePrice: 110,
  shortPremium: 1,
  contracts: 2,
  daysToExpiry: 30,
  impliedVolatilityPct: 30,
});
assert.equal(csp.maxProfit, 500);
assert.equal(csp.breakeven, 97.5);
assert.equal(csp.capitalRequired, 20000);
assert.equal(csp.maxRocPct, 2.5);
assert.ok(csp.probItmPct > 20 && csp.probItmPct < 40, `Expected OTM put probItm 20-40%, got ${csp.probItmPct}`);
assert.ok(csp.probProfitPct > 65, `Expected OTM CSP probProfit > 65%, got ${csp.probProfitPct}`);
assert.equal(calculatePnlAtPrice({
  strategy: "cash_secured_put",
  stockPrice: 105,
  strikePrice: 100,
  premium: 2.5,
  shortStrikePrice: 110,
  shortPremium: 1,
  contracts: 2,
  daysToExpiry: 30,
  impliedVolatilityPct: 30,
}, 90), -1500);

// 2. Covered Call: Stock 135, Strike 145, Premium 3, 1 contract, 30 DTE
const cc = analyzeOptionStrategy({
  strategy: "covered_call",
  stockPrice: 135,
  strikePrice: 145,
  premium: 3,
  shortStrikePrice: 150,
  shortPremium: 1,
  contracts: 1,
  daysToExpiry: 30,
  impliedVolatilityPct: 45,
});
assert.equal(cc.maxProfit, 1300); // (145-135+3)*100
assert.equal(cc.breakeven, 132);
assert.ok(cc.probItmPct > 20 && cc.probItmPct < 45, `Expected OTM call probItm 20-45%, got ${cc.probItmPct}`);

// 3. Long Call: Strike 200, Premium 5, 1 contract
const lc = analyzeOptionStrategy({
  strategy: "long_call",
  stockPrice: 198,
  strikePrice: 200,
  premium: 5,
  shortStrikePrice: 210,
  shortPremium: 2,
  contracts: 1,
  daysToExpiry: 45,
  impliedVolatilityPct: 25,
});
assert.equal(lc.maxProfit, null);
assert.equal(lc.maxLoss, -500);
assert.equal(lc.breakeven, 205);
assert.ok(lc.probItmPct > 35 && lc.probItmPct < 55);

// 4. Bull Call Spread: Buy 500 @ 12, Sell 520 @ 5, 1 contract
const bcs = analyzeOptionStrategy({
  strategy: "bull_call_spread",
  stockPrice: 505,
  strikePrice: 500,
  premium: 12,
  shortStrikePrice: 520,
  shortPremium: 5,
  contracts: 1,
  daysToExpiry: 30,
  impliedVolatilityPct: 20,
});
assert.equal(bcs.maxProfit, 1300); // (20 - 7) * 100
assert.equal(bcs.maxLoss, -700);
assert.equal(bcs.breakeven, 507);

// 5. Deep ITM Covered Call locked-in loss: S0=100, K1=90, P1=5 -> maxProfit=-500, probProfitPct=0
const lockedLossCc = analyzeOptionStrategy({
  strategy: "covered_call",
  stockPrice: 100,
  strikePrice: 90,
  premium: 5,
  shortStrikePrice: 110,
  shortPremium: 1,
  contracts: 1,
  daysToExpiry: 30,
  impliedVolatilityPct: 30,
});
assert.equal(lockedLossCc.maxProfit, -500);
assert.equal(lockedLossCc.probProfitPct, 0);

// 6. Inverted Bull Call Spread (credit arbitrage): P1=2, P2=5, K1=100, K2=110
const invBcsInput = {
  strategy: "bull_call_spread" as const,
  stockPrice: 105,
  strikePrice: 100,
  premium: 2,
  shortStrikePrice: 110,
  shortPremium: 5,
  contracts: 1,
  daysToExpiry: 30,
  impliedVolatilityPct: 25,
};
const invBcs = analyzeOptionStrategy(invBcsInput);
assert.equal(invBcs.maxProfit, 1300);
assert.equal(invBcs.maxLoss, 300);
assert.equal(invBcs.maxLoss, calculatePnlAtPrice(invBcsInput, 0));
assert.equal(invBcs.capitalRequired, 0);
assert.equal(invBcs.annualizedYieldPct, null);
assert.equal(invBcs.probProfitPct, 100);

console.log("All optionsCalculator unit tests passed!");
