import ratesData from "../data/rates.json" with { type: "json" };

export type OptionStrategy =
  | "covered_call"
  | "cash_secured_put"
  | "long_call"
  | "long_put"
  | "bull_call_spread";

export interface OptionInput {
  strategy: OptionStrategy;
  /** Current stock price (or entry price for Covered Call) */
  stockPrice: number;
  /** Primary strike price (Long strike for Bull Call Spread) */
  strikePrice: number;
  /** Primary option premium per share */
  premium: number;
  /** Secondary strike price (Short strike for Bull Call Spread) */
  shortStrikePrice: number;
  /** Secondary option premium per share (Short premium for Bull Call Spread) */
  shortPremium: number;
  /** Number of option contracts (1 contract = 100 shares) */
  contracts: number;
  /** Days to expiration */
  daysToExpiry: number;
  /** Implied volatility in percent (e.g., 35 means 35%) */
  impliedVolatilityPct: number;
  /** Annual risk-free interest rate in percent (e.g., 4.25 means 4.25%) */
  riskFreeRatePct?: number;
}

export interface PayoffPoint {
  price: number;
  pnl: number;
}

export interface OptionSummary {
  maxProfit: number | null; // null means unlimited
  maxLoss: number;
  breakeven: number;
  capitalRequired: number;
  /** Return on capital if max profit is achieved (%), null if unlimited */
  maxRocPct: number | null;
  /** Annualized return on capital based on DTE (%), null if unlimited */
  annualizedYieldPct: number | null;
  /** Net credit (+) or net debit (-) per contract * contracts */
  netCashFlow: number;
  /** Probability of expiring In-The-Money (%) via Black-Scholes N(d2) */
  probItmPct: number;
  /** Probability of Profit at expiration (%) based on breakeven */
  probProfitPct: number;
  points: PayoffPoint[];
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Standard Normal CDF N(x) using Abramowitz & Stegun approximation (error < 1.5e-7) */
export function normalCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf =
    1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-z * z);
  return 0.5 * (1 + sign * erf);
}

/** Probability that S_T > targetPrice under risk-neutral GBM (Black-Scholes N(d2)) */
export function probAbovePrice(
  spot: number,
  target: number,
  daysToExpiry: number,
  ivPct: number,
  riskFreeRate = 0.0425
): number {
  if (target <= 0) return 100;
  if (spot <= 0) return 0;
  const T = Math.max(1 / 365, daysToExpiry / 365);
  const sigma = Math.max(0.01, ivPct / 100);
  const d2 =
    (Math.log(spot / target) + (riskFreeRate - 0.5 * sigma * sigma) * T) /
    (sigma * Math.sqrt(T));
  return round2(Math.min(99.9, Math.max(0.1, normalCdf(d2) * 100)));
}

export function calculatePnlAtPrice(input: OptionInput, expiryPrice: number): number {
  const mult = Math.max(1, input.contracts) * 100;
  const S = Math.max(0, expiryPrice);
  const S0 = Math.max(0.01, input.stockPrice);
  const K1 = Math.max(0.01, input.strikePrice);
  const P1 = Math.max(0, input.premium);
  const K2 = Math.max(K1 + 0.01, input.shortStrikePrice);
  const P2 = Math.max(0, input.shortPremium);

  switch (input.strategy) {
    case "long_call": {
      const intrinsic = Math.max(0, S - K1);
      return round2((intrinsic - P1) * mult);
    }
    case "long_put": {
      const intrinsic = Math.max(0, K1 - S);
      return round2((intrinsic - P1) * mult);
    }
    case "covered_call": {
      // Long 100 shares at S0 + Short 1 Call at K1 for P1
      const stockPnl = S - S0;
      const shortCallPnl = P1 - Math.max(0, S - K1);
      return round2((stockPnl + shortCallPnl) * mult);
    }
    case "cash_secured_put": {
      // Short 1 Put at K1 for P1, backed by K1 * 100 cash
      const shortPutPnl = P1 - Math.max(0, K1 - S);
      return round2(shortPutPnl * mult);
    }
    case "bull_call_spread": {
      // Long Call K1 (pay P1) + Short Call K2 (receive P2)
      const longLeg = Math.max(0, S - K1) - P1;
      const shortLeg = P2 - Math.max(0, S - K2);
      return round2((longLeg + shortLeg) * mult);
    }
  }
}

export function analyzeOptionStrategy(input: OptionInput): OptionSummary {
  const mult = Math.max(1, input.contracts) * 100;
  const dte = Math.max(1, input.daysToExpiry);
  const S0 = Math.max(0.01, input.stockPrice);
  const K1 = Math.max(0.01, input.strikePrice);
  const P1 = Math.max(0, input.premium);
  const K2 = Math.max(K1 + 0.01, input.shortStrikePrice);
  const P2 = Math.max(0, input.shortPremium);

  let maxProfit: number | null = 0;
  let maxLoss = 0;
  let breakeven = 0;
  let capitalRequired = 0;
  let netCashFlow = 0;

  switch (input.strategy) {
    case "long_call":
      maxProfit = null; // Unlimited
      maxLoss = round2(-P1 * mult);
      breakeven = round2(K1 + P1);
      capitalRequired = round2(P1 * mult);
      netCashFlow = round2(-P1 * mult);
      break;

    case "long_put":
      maxProfit = round2(Math.max(0, K1 - P1) * mult);
      maxLoss = round2(-P1 * mult);
      breakeven = round2(Math.max(0, K1 - P1));
      capitalRequired = round2(P1 * mult);
      netCashFlow = round2(-P1 * mult);
      break;

    case "covered_call":
      maxProfit = round2((K1 - S0 + P1) * mult);
      maxLoss = round2(-(S0 - P1) * mult);
      breakeven = round2(Math.max(0, S0 - P1));
      capitalRequired = round2(Math.max(0, S0 - P1) * mult);
      netCashFlow = round2(P1 * mult);
      break;

    case "cash_secured_put":
      maxProfit = round2(P1 * mult);
      maxLoss = round2(-(K1 - P1) * mult);
      breakeven = round2(Math.max(0, K1 - P1));
      capitalRequired = round2(K1 * mult);
      netCashFlow = round2(P1 * mult);
      break;

    case "bull_call_spread": {
      const netDebit = P1 - P2;
      const width = K2 - K1;
      maxProfit = round2((width - netDebit) * mult);
      maxLoss = round2(-netDebit * mult);
      breakeven = round2(Math.max(0, K1 + netDebit));
      capitalRequired = netDebit > 0 ? round2(netDebit * mult) : 0;
      netCashFlow = round2(-netDebit * mult);
      break;
    }
  }

  let maxRocPct: number | null = null;
  let annualizedYieldPct: number | null = null;

  if (maxProfit !== null && capitalRequired > 0) {
    const rawRoc = (maxProfit / capitalRequired) * 100;
    maxRocPct = round2(rawRoc);
    annualizedYieldPct = round2(rawRoc * (365 / dte));
  }

  // Generate smooth payoff curve around reference prices
  const anchor =
    input.strategy === "bull_call_spread" ? (K1 + K2) / 2 : (S0 + K1) / 2;
  const span = Math.max(anchor * 0.35, Math.abs(K2 - K1) * 1.5, 10);
  const minPrice = Math.max(0, Math.floor((anchor - span) * 10) / 10);
  const maxPrice = Math.ceil((anchor + span) * 10) / 10;

  const steps = 60;
  const priceSet = new Set<number>();
  for (let i = 0; i <= steps; i++) {
    const p = round2(minPrice + ((maxPrice - minPrice) * i) / steps);
    priceSet.add(p);
  }
  // Ensure exact kink & breakeven points are included so chart vertices are sharp
  [K1, breakeven, S0].forEach((p) => {
    if (p >= minPrice && p <= maxPrice) priceSet.add(round2(p));
  });
  if (input.strategy === "bull_call_spread" && K2 >= minPrice && K2 <= maxPrice) {
    priceSet.add(round2(K2));
  }

  const sortedPrices = Array.from(priceSet).sort((a, b) => a - b);
  const points: PayoffPoint[] = sortedPrices.map((price) => ({
    price,
    pnl: calculatePnlAtPrice(input, price),
  }));

  const iv = Math.max(1, input.impliedVolatilityPct ?? 30);
  const rfRate = Math.max(0, input.riskFreeRatePct ?? ratesData.usRiskFreeRatePct) / 100;
  const isPutStrategy =
    input.strategy === "long_put" || input.strategy === "cash_secured_put";

  // Prob(ITM): P(S_T > K1) for Calls, P(S_T < K1) for Puts
  const probAboveK1 = probAbovePrice(S0, K1, dte, iv, rfRate);
  const probItmPct = isPutStrategy ? round2(100 - probAboveK1) : probAboveK1;

  // Prob(Profit): P(S_T > breakeven) for bullish strategies, P(S_T < breakeven) for Long Put
  let probProfitPct: number;
  if (maxProfit !== null && maxProfit <= 0) {
    probProfitPct = 0;
  } else if (maxLoss > 0) {
    probProfitPct = 100;
  } else {
    const probAboveBe = probAbovePrice(S0, breakeven, dte, iv, rfRate);
    probProfitPct =
      input.strategy === "long_put" ? round2(100 - probAboveBe) : probAboveBe;
  }

  return {
    maxProfit,
    maxLoss,
    breakeven,
    capitalRequired,
    maxRocPct,
    annualizedYieldPct,
    netCashFlow,
    probItmPct,
    probProfitPct,
    points,
  };
}
