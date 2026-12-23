export interface Tranche {
  id: string;
  shares: number;
  price: number;
}

export interface AverageDownResult {
  totalShares: number;
  totalCost: number;
  averagePrice: number;
  breakevenGainPct: number;
}

export interface TargetAverageResult {
  achievable: boolean;
  additionalSharesNeeded: number;
  additionalCapitalNeeded: number;
  newTotalShares: number;
}

export interface PositionSizeInput {
  accountSize: number;
  riskPct: number;
  entryPrice: number;
  stopLossPrice: number;
  targetPrice: number;
}

export interface PositionSizeResult {
  valid: boolean;
  riskAmount: number;
  riskPerShare: number;
  recommendedShares: number;
  positionCost: number;
  portfolioAllocationPct: number;
  potentialProfit: number;
  riskRewardRatio: number;
}

export interface KellyResult {
  fullKellyPct: number;
  halfKellyPct: number;
  quarterKellyPct: number;
  positiveExpectancy: boolean;
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateAverageDown(
  tranches: Tranche[],
  currentMarketPrice: number
): AverageDownResult {
  let totalShares = 0;
  let totalCost = 0;

  for (const t of tranches) {
    const s = Math.max(0, t.shares);
    const p = Math.max(0, t.price);
    totalShares += s;
    totalCost += s * p;
  }

  const averagePrice = totalShares > 0 ? totalCost / totalShares : 0;
  const breakevenGainPct =
    currentMarketPrice > 0 && averagePrice > 0
      ? ((averagePrice - currentMarketPrice) / currentMarketPrice) * 100
      : 0;

  return {
    totalShares: round2(totalShares),
    totalCost: round2(totalCost),
    averagePrice: round2(averagePrice),
    breakevenGainPct: round2(breakevenGainPct),
  };
}

/**
 * Solve how many additional shares at `buyPrice` are needed to bring
 * current holding (`existingShares` @ `existingAvg`) down to `targetAvg`.
 */
export function solveTargetAveragePrice(
  existingShares: number,
  existingAvg: number,
  buyPrice: number,
  targetAvg: number
): TargetAverageResult {
  if (existingShares <= 0 || buyPrice <= 0 || targetAvg <= 0) {
    return {
      achievable: false,
      additionalSharesNeeded: 0,
      additionalCapitalNeeded: 0,
      newTotalShares: existingShares,
    };
  }

  // Must strictly lie between buyPrice and existingAvg
  const isAveragingDown = existingAvg > targetAvg && targetAvg > buyPrice;
  const isAveragingUp = existingAvg < targetAvg && targetAvg < buyPrice;

  if (!isAveragingDown && !isAveragingUp) {
    return {
      achievable: false,
      additionalSharesNeeded: 0,
      additionalCapitalNeeded: 0,
      newTotalShares: existingShares,
    };
  }

  // (existingShares * existingAvg + x * buyPrice) / (existingShares + x) = targetAvg
  // x = existingShares * (existingAvg - targetAvg) / (targetAvg - buyPrice)
  const rawShares =
    (existingShares * (existingAvg - targetAvg)) / (targetAvg - buyPrice);
  const additionalSharesNeeded = Math.ceil(rawShares - 1e-9);
  const additionalCapitalNeeded = round2(additionalSharesNeeded * buyPrice);

  return {
    achievable: true,
    additionalSharesNeeded,
    additionalCapitalNeeded,
    newTotalShares: round2(existingShares + additionalSharesNeeded),
  };
}

export function calculatePositionSize(input: PositionSizeInput): PositionSizeResult {
  const account = Math.max(0, input.accountSize);
  const riskPct = Math.max(0, input.riskPct);
  const entry = Math.max(0, input.entryPrice);
  const stop = Math.max(0, input.stopLossPrice);
  const target = Math.max(0, input.targetPrice);

  const riskPerShare = Math.abs(entry - stop);
  if (account <= 0 || entry <= 0 || riskPerShare <= 0) {
    return {
      valid: false,
      riskAmount: 0,
      riskPerShare: 0,
      recommendedShares: 0,
      positionCost: 0,
      portfolioAllocationPct: 0,
      potentialProfit: 0,
      riskRewardRatio: 0,
    };
  }

  const riskAmount = round2(account * (riskPct / 100));
  const rawSharesByRisk = Math.floor(riskAmount / riskPerShare + 1e-9);
  const maxAffordableShares = Math.floor(account / entry);
  const recommendedShares = Math.max(0, Math.min(rawSharesByRisk, maxAffordableShares));

  const positionCost = round2(recommendedShares * entry);
  const portfolioAllocationPct = round2((positionCost / account) * 100);

  const rewardPerShare = Math.max(
    0,
    entry > stop ? target - entry : entry - target
  );
  const potentialProfit = round2(recommendedShares * rewardPerShare);
  const riskRewardRatio =
    riskPerShare > 0 ? round2(rewardPerShare / riskPerShare) : 0;

  return {
    valid: true,
    riskAmount: round2(recommendedShares * riskPerShare),
    riskPerShare: round2(riskPerShare),
    recommendedShares,
    positionCost,
    portfolioAllocationPct,
    potentialProfit,
    riskRewardRatio,
  };
}

export function calculateKellyCriterion(
  winRatePct: number,
  winLossRatio: number
): KellyResult {
  if (!Number.isFinite(winRatePct) || !Number.isFinite(winLossRatio) || winLossRatio <= 0) {
    return {
      fullKellyPct: 0,
      halfKellyPct: 0,
      quarterKellyPct: 0,
      positiveExpectancy: false,
    };
  }
  const W = Math.min(1, Math.max(0, winRatePct / 100));
  const R = winLossRatio;

  // f* = W - (1 - W) / R
  const full = (W - (1 - W) / R) * 100;
  if (full <= 0) {
    return {
      fullKellyPct: 0,
      halfKellyPct: 0,
      quarterKellyPct: 0,
      positiveExpectancy: false,
    };
  }

  return {
    fullKellyPct: round2(Math.min(100, full)),
    halfKellyPct: round2(Math.min(100, full / 2)),
    quarterKellyPct: round2(Math.min(100, full / 4)),
    positiveExpectancy: true,
  };
}
