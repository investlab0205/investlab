export type ContributionFreq = "monthly" | "weekly" | "annually";
export type CompoundFreq = "daily" | "monthly" | "annually";

export interface CompoundInput {
  initialPrincipal: number;
  contributionAmount: number;
  contributionFreq: ContributionFreq;
  annualReturnPct: number;
  compoundFreq: CompoundFreq;
  years: number;
  inflationPct: number;
}

export interface CompoundYearlyPoint {
  year: number;
  totalContributed: number;
  nominalBalance: number;
  realBalance: number;
  totalInterest: number;
}

export interface CompoundSummary {
  finalNominalBalance: number;
  finalRealBalance: number;
  totalContributed: number;
  totalInterest: number;
  interestSharePct: number;
  yearlyPoints: CompoundYearlyPoint[];
}

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateCompoundInterest(input: CompoundInput): CompoundSummary {
  const years = Math.min(50, Math.max(1, Math.round(input.years)));
  const initial = Math.max(0, input.initialPrincipal);
  const contrib = Math.max(0, input.contributionAmount);
  const r = Math.max(-99.99, input.annualReturnPct) / 100;
  const inf = Math.max(0, input.inflationPct) / 100;

  // Convert nominal annual rate & compounding frequency into exact effective monthly growth rate
  const periodsPerYear =
    input.compoundFreq === "daily" ? 365 : input.compoundFreq === "monthly" ? 12 : 1;
  const effectiveAnnualRate = Math.pow(1 + r / periodsPerYear, periodsPerYear) - 1;
  const monthlyGrowthFactor = Math.pow(1 + effectiveAnnualRate, 1 / 12);

  // Convert contribution schedule to equivalent monthly contribution
  const monthlyContrib =
    input.contributionFreq === "weekly"
      ? (contrib * 52) / 12
      : input.contributionFreq === "annually"
      ? contrib / 12
      : contrib;

  let balance = initial;
  let totalContributed = initial;

  const yearlyPoints: CompoundYearlyPoint[] = [
    {
      year: 0,
      totalContributed: round2(initial),
      nominalBalance: round2(initial),
      realBalance: round2(initial),
      totalInterest: 0,
    },
  ];

  for (let y = 1; y <= years; y++) {
    for (let m = 1; m <= 12; m++) {
      balance = balance * monthlyGrowthFactor + monthlyContrib;
      totalContributed += monthlyContrib;
    }

    const inflationDeflator = Math.pow(1 + inf, y);
    const nominal = round2(balance);
    const contribRounded = round2(totalContributed);
    const real = round2(balance / inflationDeflator);
    const interest = round2(Math.max(0, nominal - contribRounded));

    yearlyPoints.push({
      year: y,
      totalContributed: contribRounded,
      nominalBalance: nominal,
      realBalance: real,
      totalInterest: interest,
    });
  }

  const last = yearlyPoints[yearlyPoints.length - 1];
  const interestSharePct =
    last.nominalBalance > 0
      ? round2((last.totalInterest / last.nominalBalance) * 100)
      : 0;

  return {
    finalNominalBalance: last.nominalBalance,
    finalRealBalance: last.realBalance,
    totalContributed: last.totalContributed,
    totalInterest: last.totalInterest,
    interestSharePct,
    yearlyPoints,
  };
}
