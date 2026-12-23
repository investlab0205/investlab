export interface ExpectedMoveInput {
  /** Underlying stock/ETF spot price (USD) */
  spotPrice: number;
  /** Annualized Implied Volatility in percent, e.g. 55 for 55% */
  impliedVolatilityPct: number;
  /** Calendar days to expiration (DTE) */
  daysToExpiry: number;
  /** Optional At-The-Money Call option price (USD) */
  atmCallPrice?: number;
  /** Optional At-The-Money Put option price (USD) */
  atmPutPrice?: number;
}

export interface PriceRange {
  moveDollar: number;
  movePct: number;
  lowerPrice: number;
  upperPrice: number;
}

export interface StraddleMoveResult {
  straddleCost: number;
  /** Standard market-maker 0.85x ATM straddle rule of thumb */
  marketMaker: PriceRange;
  /** 1.0x full ATM straddle width (long straddle breakeven range) */
  fullStraddle: PriceRange;
  /** Difference: marketMaker.moveDollar - ivOneSigma.moveDollar */
  diffVsIvDollar: number;
  /** Difference in percentage points: marketMaker.movePct - ivOneSigma.movePct */
  diffVsIvPct: number;
}

export type ExpectedMoveValidationError =
  | "INVALID_SPOT_PRICE"
  | "INVALID_IV"
  | "INVALID_DTE"
  | "INVALID_ATM_CALL"
  | "INVALID_ATM_PUT";

export interface ExpectedMoveResult {
  isValid: boolean;
  errors: ExpectedMoveValidationError[];
  spotPrice: number;
  impliedVolatilityPct: number;
  daysToExpiry: number;
  /** 1-sigma (~68.3%) IV-based expected move */
  oneSigma: PriceRange;
  /** 2-sigma (~95.4%) IV-based expected move */
  twoSigma: PriceRange;
  /** 1-calendar-day 1-sigma IV move for reference */
  dailyMoveDollar: number;
  dailyMovePct: number;
  /** Present when at least one valid positive ATM straddle leg is provided */
  straddle: StraddleMoveResult | null;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function buildRange(spot: number, moveDollar: number): PriceRange {
  const safeMove = Math.max(0, moveDollar);
  const movePct = spot > 0 ? (safeMove / spot) * 100 : 0;
  return {
    moveDollar: round2(safeMove),
    movePct: round2(movePct),
    lowerPrice: round2(Math.max(0, spot - safeMove)),
    upperPrice: round2(spot + safeMove),
  };
}

/**
 * Compute Options Expected Move using both:
 * 1) IV formula: EM_1sigma = S * (IV/100) * sqrt(DTE / 365), EM_2sigma = 2 * EM_1sigma
 * 2) Optional ATM Straddle: 0.85x (market maker rule of thumb) and 1.0x (full straddle width)
 */
export function calculateExpectedMove(
  input: ExpectedMoveInput
): ExpectedMoveResult {
  const errors: ExpectedMoveValidationError[] = [];

  const rawSpot = input.spotPrice;
  const rawIv = input.impliedVolatilityPct;
  const rawDte = input.daysToExpiry;
  const rawCall = input.atmCallPrice;
  const rawPut = input.atmPutPrice;

  const spotValid = Number.isFinite(rawSpot) && rawSpot > 0;
  if (!spotValid) {
    errors.push("INVALID_SPOT_PRICE");
  }

  const ivValid = Number.isFinite(rawIv) && rawIv >= 0;
  if (!ivValid) {
    errors.push("INVALID_IV");
  }

  const dteValid = Number.isFinite(rawDte) && rawDte >= 0;
  if (!dteValid) {
    errors.push("INVALID_DTE");
  }

  const hasCallInput = rawCall !== undefined;
  const hasPutInput = rawPut !== undefined;

  const callValid = !hasCallInput || (Number.isFinite(rawCall) && rawCall >= 0);
  if (!callValid) {
    errors.push("INVALID_ATM_CALL");
  }

  const putValid = !hasPutInput || (Number.isFinite(rawPut) && rawPut >= 0);
  if (!putValid) {
    errors.push("INVALID_ATM_PUT");
  }

  const spot = spotValid ? rawSpot : 0;
  const iv = ivValid ? rawIv : 0;
  const dte = dteValid ? rawDte : 0;

  const isValid = errors.length === 0;

  if (!spotValid) {
    const zeroRange: PriceRange = {
      moveDollar: 0,
      movePct: 0,
      lowerPrice: 0,
      upperPrice: 0,
    };
    return {
      isValid: false,
      errors,
      spotPrice: 0,
      impliedVolatilityPct: round2(iv),
      daysToExpiry: round2(dte),
      oneSigma: zeroRange,
      twoSigma: zeroRange,
      dailyMoveDollar: 0,
      dailyMovePct: 0,
      straddle: null,
    };
  }

  const ivDecimal = iv / 100;
  const em1Raw = spot * ivDecimal * Math.sqrt(dte / 365);
  const em2Raw = 2 * em1Raw;

  const oneSigma = buildRange(spot, em1Raw);
  const twoSigma = buildRange(spot, em2Raw);

  const dailyRaw = spot * ivDecimal * Math.sqrt(1 / 365);
  const dailyMoveDollar = round2(dailyRaw);
  const dailyMovePct = round4((dailyRaw / spot) * 100);

  let straddle: StraddleMoveResult | null = null;
  if (callValid && putValid && (hasCallInput || hasPutInput)) {
    const callVal = hasCallInput ? (rawCall as number) : 0;
    const putVal = hasPutInput ? (rawPut as number) : 0;
    const straddleCostRaw = callVal + putVal;

    if (straddleCostRaw > 0) {
      const mmMoveRaw = straddleCostRaw * 0.85;
      const marketMaker = buildRange(spot, mmMoveRaw);
      const fullStraddle = buildRange(spot, straddleCostRaw);

      straddle = {
        straddleCost: round2(straddleCostRaw),
        marketMaker,
        fullStraddle,
        diffVsIvDollar: round2(mmMoveRaw - em1Raw),
        diffVsIvPct: round2(((mmMoveRaw - em1Raw) / spot) * 100),
      };
    }
  }

  return {
    isValid,
    errors,
    spotPrice: round2(spot),
    impliedVolatilityPct: round2(iv),
    daysToExpiry: round2(dte),
    oneSigma,
    twoSigma,
    dailyMoveDollar,
    dailyMovePct,
    straddle,
  };
}
