import ratesData from "../data/rates.json" with { type: "json" };

/** Standard Normal CDF N(x) using Abramowitz & Stegun approximation (error < 1.5e-7) */
function normalCdf(x: number): number {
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

export interface BlackScholesInput {
  spotPrice: number;
  strikePrice: number;
  daysToExpiry: number;
  impliedVolatilityPct: number;
  riskFreeRatePct?: number;
  dividendYieldPct?: number;
}

export interface OptionGreeks {
  price: number;
  intrinsicValue: number;
  timeValue: number;
  delta: number;
  gamma: number;
  /** Daily time decay in USD per share (annual theta / 365) */
  thetaPerDay: number;
  /** Price change per +1% point change in IV */
  vegaPer1Pct: number;
  /** Price change per +1% point change in risk-free rate */
  rhoPer1Pct: number;
  probItmPct: number;
}

export interface ThetaDecayPoint {
  daysLeft: number;
  callPrice: number;
  putPrice: number;
}

export interface BlackScholesOutput {
  d1: number;
  d2: number;
  call: OptionGreeks;
  put: OptionGreeks;
  decayCurve: ThetaDecayPoint[];
}

const SQRT_2PI = Math.sqrt(2 * Math.PI);
const normalPdf = (x: number) => Math.exp(-0.5 * x * x) / SQRT_2PI;
const round4 = (n: number) => Math.round((n + Number.EPSILON) * 10000) / 10000;
const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateBlackScholes(input: BlackScholesInput): BlackScholesOutput {
  const S = Math.max(0.01, input.spotPrice);
  const K = Math.max(0.01, input.strikePrice);
  const dte = Math.max(0.5, input.daysToExpiry);
  const T = dte / 365;
  const sigma = Math.max(0.005, input.impliedVolatilityPct / 100);
  const r = Math.max(0, input.riskFreeRatePct ?? ratesData.usRiskFreeRatePct) / 100;
  const q = Math.max(0, input.dividendYieldPct ?? 0) / 100;

  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;

  const discR = Math.exp(-r * T);
  const discQ = Math.exp(-q * T);
  const nd1 = normalCdf(d1);
  const nd2 = normalCdf(d2);
  const nNegD1 = normalCdf(-d1);
  const nNegD2 = normalCdf(-d2);
  const pdfD1 = normalPdf(d1);

  const callPrice = Math.max(0, S * discQ * nd1 - K * discR * nd2);
  const putPrice = Math.max(0, K * discR * nNegD2 - S * discQ * nNegD1);

  const callIntrinsic = Math.max(0, S - K);
  const putIntrinsic = Math.max(0, K - S);

  const callDelta = discQ * nd1;
  const putDelta = discQ * (nd1 - 1);

  const gamma = (discQ * pdfD1) / (S * sigma * sqrtT);

  const commonTheta = -(S * discQ * pdfD1 * sigma) / (2 * sqrtT);
  const callThetaAnnual = commonTheta - r * K * discR * nd2 + q * S * discQ * nd1;
  const putThetaAnnual = commonTheta + r * K * discR * nNegD2 - q * S * discQ * nNegD1;

  // Vega per 1% IV change (same for call & put)
  const vegaPer1Pct = (S * discQ * pdfD1 * sqrtT) / 100;

  // Rho per 1% rate change
  const callRhoPer1Pct = (K * T * discR * nd2) / 100;
  const putRhoPer1Pct = (-K * T * discR * nNegD2) / 100;

  // Build Time-Decay curve from current DTE down to 0 days
  const totalDays = Math.max(1, Math.round(input.daysToExpiry));
  const stepCount = Math.min(40, totalDays);
  const decayCurve: ThetaDecayPoint[] = [];
  for (let i = 0; i <= stepCount; i++) {
    const daysLeft = Math.round(totalDays - (totalDays * i) / stepCount);
    if (daysLeft <= 0) {
      decayCurve.push({
        daysLeft: 0,
        callPrice: round2(callIntrinsic),
        putPrice: round2(putIntrinsic),
      });
    } else {
      const tCur = daysLeft / 365;
      const sq = Math.sqrt(tCur);
      const d1c = (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * tCur) / (sigma * sq);
      const d2c = d1c - sigma * sq;
      const cP = Math.max(
        0,
        S * Math.exp(-q * tCur) * normalCdf(d1c) - K * Math.exp(-r * tCur) * normalCdf(d2c)
      );
      const pP = Math.max(
        0,
        K * Math.exp(-r * tCur) * normalCdf(-d2c) - S * Math.exp(-q * tCur) * normalCdf(-d1c)
      );
      decayCurve.push({
        daysLeft,
        callPrice: round2(cP),
        putPrice: round2(pP),
      });
    }
  }

  return {
    d1: round4(d1),
    d2: round4(d2),
    call: {
      price: round2(callPrice),
      intrinsicValue: round2(callIntrinsic),
      timeValue: round2(Math.max(0, callPrice - callIntrinsic)),
      delta: round4(callDelta),
      gamma: round4(gamma),
      thetaPerDay: round4(callThetaAnnual / 365),
      vegaPer1Pct: round4(vegaPer1Pct),
      rhoPer1Pct: round4(callRhoPer1Pct),
      probItmPct: round2(nd2 * 100),
    },
    put: {
      price: round2(putPrice),
      intrinsicValue: round2(putIntrinsic),
      timeValue: round2(Math.max(0, putPrice - putIntrinsic)),
      delta: round4(putDelta),
      gamma: round4(gamma),
      thetaPerDay: round4(putThetaAnnual / 365),
      vegaPer1Pct: round4(vegaPer1Pct),
      rhoPer1Pct: round4(putRhoPer1Pct),
      probItmPct: round2(nNegD2 * 100),
    },
    decayCurve,
  };
}
