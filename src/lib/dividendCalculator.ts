export interface DividendInput {
  initialPrincipalUsd: number;
  monthlyContributionUsd: number;
  years: number;
  startingYieldPct: number;
  annualDividendGrowthPct: number;
  annualPriceGrowthPct: number;
  withholdingTaxPct: number;
  reinvestDividends: boolean;
}

export interface DividendYearlyPoint {
  year: number;
  contributedUsd: number;
  portfolioValueUsd: number;
  annualNetDividendUsd: number;
  monthlyNetDividendUsd: number;
  cumulativeTaxPaidUsd: number;
}

export interface DividendSummary {
  finalPortfolioValueUsd: number;
  totalContributedUsd: number;
  finalAnnualNetDividendUsd: number;
  finalMonthlyNetDividendUsd: number;
  totalNetDividendsEarnedUsd: number;
  totalTaxPaidUsd: number;
  yieldOnCostPct: number;
  yearlyPoints: DividendYearlyPoint[];
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateDividendFire(input: DividendInput): DividendSummary {
  const years = Math.min(50, Math.max(1, Math.round(input.years)));
  const initial = Math.max(0, input.initialPrincipalUsd);
  const monthly = Math.max(0, input.monthlyContributionUsd);
  const startYield = Math.max(0, input.startingYieldPct) / 100;
  const divGrowth = Math.max(-99, input.annualDividendGrowthPct) / 100;
  const priceGrowth = Math.max(-99, input.annualPriceGrowthPct) / 100;
  const taxRate = Math.min(1, Math.max(0, input.withholdingTaxPct) / 100);

  // Model using normalized share price starting at $100 so dividend-per-share & price growth track cleanly
  let sharePrice = 100;
  let annualDivPerShare = sharePrice * startYield;
  let shares = initial / sharePrice;
  let totalContributed = initial;
  let totalNetDividendsEarned = 0;
  let totalTaxPaid = 0;

  const monthlyPriceFactor = Math.pow(1 + priceGrowth, 1 / 12);
  const monthlyDivGrowthFactor = Math.pow(1 + divGrowth, 1 / 12);

  const yearlyPoints: DividendYearlyPoint[] = [
    {
      year: 0,
      contributedUsd: round2(totalContributed),
      portfolioValueUsd: round2(shares * sharePrice),
      annualNetDividendUsd: round2(shares * annualDivPerShare * (1 - taxRate)),
      monthlyNetDividendUsd: round2((shares * annualDivPerShare * (1 - taxRate)) / 12),
      cumulativeTaxPaidUsd: 0,
    },
  ];

  for (let y = 1; y <= years; y++) {
    let yearNetDiv = 0;

    for (let m = 1; m <= 12; m++) {
      // Monthly contribution buys shares at current price
      if (monthly > 0) {
        shares += monthly / sharePrice;
        totalContributed += monthly;
      }

      // Monthly dividend accrual
      const grossDiv = (shares * annualDivPerShare) / 12;
      const tax = grossDiv * taxRate;
      const netDiv = grossDiv - tax;

      totalTaxPaid += tax;
      totalNetDividendsEarned += netDiv;
      yearNetDiv += netDiv;

      if (input.reinvestDividends && netDiv > 0) {
        shares += netDiv / sharePrice;
      }

      // Advance share price & dividend-per-share by 1 month
      sharePrice *= monthlyPriceFactor;
      annualDivPerShare *= monthlyDivGrowthFactor;
    }

    yearlyPoints.push({
      year: y,
      contributedUsd: round2(totalContributed),
      portfolioValueUsd: round2(shares * sharePrice),
      annualNetDividendUsd: round2(yearNetDiv),
      monthlyNetDividendUsd: round2(yearNetDiv / 12),
      cumulativeTaxPaidUsd: round2(totalTaxPaid),
    });
  }

  const last = yearlyPoints[yearlyPoints.length - 1];
  const yieldOnCostPct =
    totalContributed > 0
      ? round2((last.annualNetDividendUsd / totalContributed) * 100)
      : 0;

  return {
    finalPortfolioValueUsd: last.portfolioValueUsd,
    totalContributedUsd: last.contributedUsd,
    finalAnnualNetDividendUsd: last.annualNetDividendUsd,
    finalMonthlyNetDividendUsd: last.monthlyNetDividendUsd,
    totalNetDividendsEarnedUsd: round2(totalNetDividendsEarned),
    totalTaxPaidUsd: round2(totalTaxPaid),
    yieldOnCostPct,
    yearlyPoints,
  };
}
