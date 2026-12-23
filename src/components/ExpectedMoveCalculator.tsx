"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  HelpCircle,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import { calculateExpectedMove } from "@/lib/expectedMove";

function fmtUsd(n: number): string {
  return `USD $${n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtUsdShort(n: number): string {
  return `$${n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtApproxHkd(usd: number): string {
  const hkd = usd * ratesData.usdToHkd;
  return `≈ HK$${hkd.toLocaleString("en-US", {
    minimumFractionDigits: hkd < 100 ? 2 : 0,
    maximumFractionDigits: hkd < 100 ? 2 : 0,
  })}`;
}

const copy = {
  "zh-hk": {
    presetsLabel: "快速套用熱門情境",
    presets: {
      nvdaEarnings: "NVDA 業績前 (5天 · IV 82%)",
      spyWeekly: "SPY 每週期權 (7天 · IV 14.5%)",
      aaplMonthly: "AAPL 月度期權 (30天 · IV 24%)",
    },
    inputsTitle: "輸入期權參數",
    spotPrice: "標的現價 (Spot)",
    iv: "引伸波幅 (IV)",
    dte: "距離到期日數 (DTE)",
    dteUnit: "日",
    dailyRef: "每日預期波動 (1D 1σ)",
    straddleSectionTitle: "選填：ATM 跨式期權驗證 (Straddle)",
    straddleSectionDesc:
      "輸入最接近現價的 Call 與 Put 權利金，對比造市商常用的 0.85× 經驗法則與 1.0× 完整跨式成本。",
    atmCall: "ATM Call 權利金",
    atmPut: "ATM Put 權利金",
    clearStraddle: "清除跨式數據",
    invalidSpotNotice: "請輸入大於 0 的標的現價以計算預期波動區間。",
    kpi: {
      oneSigmaBadge: "1σ 標準差 · 約 68.3% 機率",
      oneSigmaTitle: "1σ 預期波動區間",
      twoSigmaBadge: "2σ 標準差 · 約 95.4% 機率",
      twoSigmaTitle: "2σ 極端波動區間",
      lowerBound: "下限目標價",
      upperBound: "上限目標價",
      straddleTitle: "ATM 跨式定價對比 (Market Maker 0.85× vs 1.0×)",
      straddleEmpty:
        "在左側輸入 ATM Call 與 Put 價格，即可即時對比造市商 0.85× 經驗法則與 1.0× 完整跨式盈虧平衡點。",
      mmLabel: "0.85× 造市商法則",
      fullLabel: "1.0× 完整跨式寬度",
      straddleCost: "跨式總成本",
      diffHigher: "跨式定價較 IV 公式高出",
      diffLower: "跨式定價較 IV 公式低出",
      diffEqual: "跨式定價與 IV 公式一致",
    },
    rangeBar: {
      title: "到期價格分佈視覺化區間 (-2σ 至 +2σ)",
      subtitle:
        "根據對數常態分佈假設，股價到期時約有 68.3% 機會落在 ±1σ 內，約有 95.4% 機會落在 ±2σ 內。",
      coreLegend: "1σ 核心區間 (68.3%)",
      tailLegend: "2σ 尾部區間 (95.4%)",
      spotLabel: "現價 Spot",
      straddleLegend: "ATM 跨式 0.85×",
      flooredNote: "註：由於波幅較大，下限已自動截底於 USD $0.00。",
    },
    table: {
      title: "預期波動區間明細對照表",
      colMethod: "計算模型",
      colMoveUsd: "預期波幅 (USD / HKD)",
      colMovePct: "漲跌幅 (%)",
      colLower: "下限價格",
      colUpper: "上限價格",
      row1s: "IV 公式 1σ (68.3%)",
      row2s: "IV 公式 2σ (95.4%)",
      rowMm: "ATM 跨式 0.85× 法則",
      rowFull: "ATM 跨式 1.0× 盈虧平衡",
    },
    nextStep: {
      title: "想進一步模擬具體期權策略盈虧或希臘字母？",
      subtitle:
        "利用上方算出的 ±1σ 與 ±2σ 價格區間挑選行使價，再到策略模擬器測試 Iron Condor、Covered Call 或 Cash-Secured Put。",
      toOptions: "期權策略損益模擬器",
      toGreeks: "Black-Scholes 希臘字母",
    },
    faqTitle: "常見問題 (FAQ)",
    faqs: [
      {
        q: "期權預期波動區間 (Expected Move) 是如何由 IV 計算出來的？",
        a: "標準公式為 Expected Move (1σ) = 現價 (S) × 引伸波幅 (IV%) × √(距離到期日數 / 365)。此數值代表市場期權定價所隱含的 1 個標準差波幅，理論上股價在到期日落在 ±1σ 區間內的機率約為 68.3%，落在 ±2σ 區間內的機率約為 95.4%。",
      },
      {
        q: "為甚麼美股交易員常用「ATM 跨式期權 × 0.85」來估算業績波動？",
        a: "在業績期前，單純看軟體顯示的年化 IV 容易受期權鏈到期日結構與偏斜 (Skew) 影響。實務上，直接將最接近現價的 ATM Call 與 ATM Put 權利金相加（即 1.0× 跨式成本），再乘以約 0.85（85% 經驗法則），能更貼近造市商對單一業績事件的實際 1σ 預期波動定價。",
      },
      {
        q: "1.0× 完整跨式寬度與 0.85× 有何分別？",
        a: "1.0× 跨式寬度（ATM Call + ATM Put）是買入跨式期權 (Long Straddle) 到期時的實際盈虧平衡點：股價必須突破此範圍買方才開始獲利。而 0.85× 則是從統計學上由平均絕對偏差 (MAD ≈ 0.80σ) 調整至 1 個標準差預期波動的市場經驗係數。",
      },
      {
        q: "期權賣方在業績前如何運用預期波動區間？",
        a: "業績公佈後通常會出現引伸波幅急跌（IV Crush）。賣方（如 Short Strangle、Iron Condor 或 Cash-Secured Put）常以 ±1σ 作為基本防線，或將行使價設於 ±1.5σ 至 ±2σ 之外，以提高勝率並預留安全邊際；但仍須留意黑天鵝事件突破 2σ 的尾部風險。",
      },
    ],
    fxNote: `匯率換算參考：1 USD = ${ratesData.usdToHkd} HKD（更新日期：${ratesData.lastUpdated}）`,
  },
  en: {
    presetsLabel: "Quick Presets",
    presets: {
      nvdaEarnings: "NVDA Earnings (5d · 82% IV)",
      spyWeekly: "SPY Weekly (7d · 14.5% IV)",
      aaplMonthly: "AAPL Monthly (30d · 24% IV)",
    },
    inputsTitle: "Option Parameters",
    spotPrice: "Underlying Spot Price",
    iv: "Implied Volatility (IV)",
    dte: "Days to Expiry (DTE)",
    dteUnit: "days",
    dailyRef: "Daily Implied Move (1D 1σ)",
    straddleSectionTitle: "Optional: ATM Straddle Cross-Check",
    straddleSectionDesc:
      "Enter ATM Call & Put premiums to compare the 0.85× market-maker rule of thumb against 1.0× full straddle breakeven width.",
    atmCall: "ATM Call Price",
    atmPut: "ATM Put Price",
    clearStraddle: "Clear Straddle",
    invalidSpotNotice: "Enter a spot price greater than 0 to calculate expected move ranges.",
    kpi: {
      oneSigmaBadge: "1σ Std Dev · ~68.3% Probability",
      oneSigmaTitle: "1σ Expected Move Range",
      twoSigmaBadge: "2σ Std Dev · ~95.4% Probability",
      twoSigmaTitle: "2σ Tail Move Range",
      lowerBound: "Downside Target",
      upperBound: "Upside Target",
      straddleTitle: "ATM Straddle Implied Move (0.85× vs 1.0×)",
      straddleEmpty:
        "Enter ATM Call and Put prices on the left to compare the 0.85× market-maker rule against the 1.0× full straddle width.",
      mmLabel: "0.85× Market Maker Rule",
      fullLabel: "1.0× Full Straddle Width",
      straddleCost: "Total Straddle Cost",
      diffHigher: "Straddle prices higher than IV formula by",
      diffLower: "Straddle prices lower than IV formula by",
      diffEqual: "Straddle matches IV formula",
    },
    rangeBar: {
      title: "Visual Price-Range Distribution (-2σ to +2σ)",
      subtitle:
        "Under a normal distribution assumption, price finishes within ±1σ roughly 68.3% of the time and within ±2σ roughly 95.4% of the time.",
      coreLegend: "1σ Core Range (68.3%)",
      tailLegend: "2σ Tail Range (95.4%)",
      spotLabel: "Spot Price",
      straddleLegend: "ATM Straddle 0.85×",
      flooredNote: "Note: Downside price bounds are floored at USD $0.00.",
    },
    table: {
      title: "Expected Move Range Breakdown",
      colMethod: "Model / Method",
      colMoveUsd: "Expected Move (USD / HKD)",
      colMovePct: "Move (%)",
      colLower: "Lower Bound",
      colUpper: "Upper Bound",
      row1s: "IV Formula 1σ (68.3%)",
      row2s: "IV Formula 2σ (95.4%)",
      rowMm: "ATM Straddle 0.85× Rule",
      rowFull: "ATM Straddle 1.0× Breakeven",
    },
    nextStep: {
      title: "Ready to model exact strikes, payoff curves, or Greeks?",
      subtitle:
        "Use your ±1σ and ±2σ levels to pick strikes, then test Iron Condors, Covered Calls, or Cash-Secured Puts in our payoff simulator.",
      toOptions: "Options Profit Simulator",
      toGreeks: "Black-Scholes Greeks",
    },
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "How is Options Expected Move calculated from Implied Volatility?",
        a: "The standard formula is Expected Move (1σ) = Spot Price × (IV / 100) × √(DTE / 365). This represents one standard deviation of expected price movement by expiration (~68.3% probability inside ±1σ, and ~95.4% inside ±2σ).",
      },
      {
        q: "Why do traders multiply the ATM Straddle by 0.85?",
        a: "Before earnings or major catalysts, annualized IV can be distorted by term structure and skew. Adding the ATM Call and ATM Put premiums and multiplying by 0.85 (the 85% market-maker rule of thumb) gives a quick, market-calibrated estimate of the 1σ expected move.",
      },
      {
        q: "What is the difference between 0.85× and 1.0× ATM Straddle width?",
        a: "The 1.0× straddle cost (ATM Call + ATM Put) represents the exact expiration breakeven distance for a long straddle buyer. The 0.85× factor is an empirical adjustment used by options desks to approximate the 1-standard-deviation move from raw straddle pricing.",
      },
      {
        q: "How do options traders use Expected Move before earnings?",
        a: "Option sellers (e.g., Iron Condors, Short Strangles, or Cash-Secured Puts) often place short strikes outside the ±1σ or ±1.5σ expected move to capture post-earnings IV crush while keeping a statistical margin of safety. Always size positions for tail moves beyond ±2σ.",
      },
    ],
    fxNote: `FX Reference: 1 USD = ${ratesData.usdToHkd} HKD (Updated: ${ratesData.lastUpdated})`,
  },
} as const;

export function ExpectedMoveCalculator({ locale }: { locale: Locale }) {
  const t = copy[locale];

  const [spotPrice, setSpotPrice] = useState<string>("135");
  const [ivPct, setIvPct] = useState<string>("82");
  const [dte, setDte] = useState<string>("5");
  const [atmCall, setAtmCall] = useState<string>("7.20");
  const [atmPut, setAtmPut] = useState<string>("6.90");

  const parsedSpot = spotPrice.trim() === "" ? 0 : Number(spotPrice);
  const parsedIv = ivPct.trim() === "" ? 0 : Number(ivPct);
  const parsedDte = dte.trim() === "" ? 0 : Number(dte);
  const parsedCall = atmCall.trim() === "" ? undefined : Number(atmCall);
  const parsedPut = atmPut.trim() === "" ? undefined : Number(atmPut);

  const result = useMemo(
    () =>
      calculateExpectedMove({
        spotPrice: parsedSpot,
        impliedVolatilityPct: parsedIv,
        daysToExpiry: parsedDte,
        atmCallPrice: parsedCall,
        atmPutPrice: parsedPut,
      }),
    [parsedSpot, parsedIv, parsedDte, parsedCall, parsedPut]
  );

  const applyPreset = (key: "nvdaEarnings" | "spyWeekly" | "aaplMonthly") => {
    if (key === "nvdaEarnings") {
      setSpotPrice("135");
      setIvPct("82");
      setDte("5");
      setAtmCall("7.20");
      setAtmPut("6.90");
    } else if (key === "spyWeekly") {
      setSpotPrice("595");
      setIvPct("14.5");
      setDte("7");
      setAtmCall("6.40");
      setAtmPut("6.10");
    } else {
      setSpotPrice("230");
      setIvPct("24");
      setDte("30");
      setAtmCall("6.60");
      setAtmPut("6.30");
    }
  };

  // Proportional positions along the horizontal price-range bar (0% to 100%)
  const barGeometry = useMemo(() => {
    const minP = result.twoSigma.lowerPrice;
    const maxP = result.twoSigma.upperPrice;
    const span = maxP - minP;

    const toPct = (price: number) => {
      if (span <= 0) return 50;
      return Math.min(100, Math.max(0, ((price - minP) / span) * 100));
    };

    const pNeg1 = toPct(result.oneSigma.lowerPrice);
    const pSpot = toPct(result.spotPrice);
    const pPos1 = toPct(result.oneSigma.upperPrice);

    const mmLowerPct = result.straddle
      ? toPct(result.straddle.marketMaker.lowerPrice)
      : null;
    const mmUpperPct = result.straddle
      ? toPct(result.straddle.marketMaker.upperPrice)
      : null;

    const isFloored =
      result.spotPrice > 0 && result.spotPrice - result.twoSigma.moveDollar < 0;

    return {
      pNeg1,
      pSpot,
      pPos1,
      mmLowerPct,
      mmUpperPct,
      isFloored,
    };
  }, [result]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const rangeMarkers = [
    {
      label: "-2σ",
      sub: `-${result.twoSigma.movePct.toFixed(2)}%`,
      price: result.twoSigma.lowerPrice,
      tone: "text-rose-600 dark:text-rose-400",
      cardBg:
        "border-rose-200/80 bg-rose-50/50 dark:border-rose-900/40 dark:bg-rose-950/20",
    },
    {
      label: "-1σ",
      sub: `-${result.oneSigma.movePct.toFixed(2)}%`,
      price: result.oneSigma.lowerPrice,
      tone: "text-blue-700 dark:text-blue-400",
      cardBg:
        "border-blue-200/80 bg-blue-50/50 dark:border-blue-900/40 dark:bg-blue-950/20",
    },
    {
      label: t.rangeBar.spotLabel,
      sub: "0.00%",
      price: result.spotPrice,
      tone: "text-slate-900 dark:text-white",
      cardBg:
        "border-slate-300 bg-slate-100/80 dark:border-slate-700 dark:bg-slate-800/80",
    },
    {
      label: "+1σ",
      sub: `+${result.oneSigma.movePct.toFixed(2)}%`,
      price: result.oneSigma.upperPrice,
      tone: "text-blue-700 dark:text-blue-400",
      cardBg:
        "border-blue-200/80 bg-blue-50/50 dark:border-blue-900/40 dark:bg-blue-950/20",
    },
    {
      label: "+2σ",
      sub: `+${result.twoSigma.movePct.toFixed(2)}%`,
      price: result.twoSigma.upperPrice,
      tone: "text-emerald-600 dark:text-emerald-400",
      cardBg:
        "border-emerald-200/80 bg-emerald-50/50 dark:border-emerald-900/40 dark:bg-emerald-950/20",
    },
  ];

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          {t.presetsLabel}
        </span>
        {(
          [
            ["nvdaEarnings", t.presets.nvdaEarnings],
            ["spyWeekly", t.presets.spyWeekly],
            ["aaplMonthly", t.presets.aaplMonthly],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/60"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main Grid: Inputs + Hero KPIs */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Inputs Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {t.inputsTitle}
            </h2>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              EM = S × IV × √(DTE/365)
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.spotPrice}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1.5 text-xs font-semibold text-slate-400">
                  USD $
                </span>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={spotPrice}
                  onChange={(e) => setSpotPrice(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
              </div>
              {result.spotPrice > 0 && (
                <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
                  {fmtApproxHkd(result.spotPrice)}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.iv}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={0}
                  max={500}
                  step={0.5}
                  value={ivPct}
                  onChange={(e) => setIvPct(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">
                  %
                </span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.dte}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={0}
                  max={1095}
                  step={1}
                  value={dte}
                  onChange={(e) => setDte(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">
                  {t.dteUnit}
                </span>
              </div>
            </div>
          </div>

          {result.spotPrice > 0 && (
            <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-800/70">
              <span className="font-medium text-slate-500 dark:text-slate-400">
                {t.dailyRef}
              </span>
              <span className="font-bold text-slate-800 tabular-nums dark:text-slate-200">
                ±{fmtUsdShort(result.dailyMoveDollar)} (±
                {result.dailyMovePct.toFixed(2)}%)
              </span>
            </div>
          )}

          {/* Optional ATM Straddle Section */}
          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {t.straddleSectionTitle}
              </h3>
              {(atmCall !== "" || atmPut !== "") && (
                <button
                  type="button"
                  onClick={() => {
                    setAtmCall("");
                    setAtmPut("");
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  <RotateCcw className="h-3 w-3" />
                  {t.clearStraddle}
                </button>
              )}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {t.straddleSectionDesc}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.atmCall}
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                  <span className="mr-1 text-[11px] font-semibold text-slate-400">
                    USD $
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    placeholder="0.00"
                    value={atmCall}
                    onChange={(e) => setAtmCall(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.atmPut}
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                  <span className="mr-1 text-[11px] font-semibold text-slate-400">
                    USD $
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    placeholder="0.00"
                    value={atmPut}
                    onChange={(e) => setAtmPut(e.target.value)}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {!result.isValid && result.errors.includes("INVALID_SPOT_PRICE") && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
              {t.invalidSpotNotice}
            </div>
          )}
        </section>

        {/* Hero KPIs Column */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* 1-Sigma Card */}
            <section className="rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/70 via-white to-white p-5 shadow-sm dark:border-blue-900/50 dark:from-blue-950/30 dark:via-slate-900 dark:to-slate-900">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                <Activity className="h-3 w-3" />
                {t.kpi.oneSigmaBadge}
              </span>
              <h3 className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpi.oneSigmaTitle}
              </h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums dark:text-white">
                  ±{fmtUsd(result.oneSigma.moveDollar)}
                </span>
                <span className="text-sm font-bold text-blue-600 tabular-nums dark:text-blue-400">
                  (±{result.oneSigma.movePct.toFixed(2)}%)
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                ±{fmtApproxHkd(result.oneSigma.moveDollar)}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t.kpi.lowerBound} (-1σ)
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-rose-600 tabular-nums dark:text-rose-400">
                    {fmtUsd(result.oneSigma.lowerPrice)}
                  </div>
                  <div className="text-[11px] text-slate-400 tabular-nums">
                    {fmtApproxHkd(result.oneSigma.lowerPrice)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t.kpi.upperBound} (+1σ)
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
                    {fmtUsd(result.oneSigma.upperPrice)}
                  </div>
                  <div className="text-[11px] text-slate-400 tabular-nums">
                    {fmtApproxHkd(result.oneSigma.upperPrice)}
                  </div>
                </div>
              </div>
            </section>

            {/* 2-Sigma Card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                <TrendingUp className="h-3 w-3" />
                {t.kpi.twoSigmaBadge}
              </span>
              <h3 className="mt-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpi.twoSigmaTitle}
              </h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 tabular-nums dark:text-white">
                  ±{fmtUsd(result.twoSigma.moveDollar)}
                </span>
                <span className="text-sm font-bold text-amber-600 tabular-nums dark:text-amber-400">
                  (±{result.twoSigma.movePct.toFixed(2)}%)
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                ±{fmtApproxHkd(result.twoSigma.moveDollar)}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t.kpi.lowerBound} (-2σ)
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-rose-600 tabular-nums dark:text-rose-400">
                    {fmtUsd(result.twoSigma.lowerPrice)}
                  </div>
                  <div className="text-[11px] text-slate-400 tabular-nums">
                    {fmtApproxHkd(result.twoSigma.lowerPrice)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {t.kpi.upperBound} (+2σ)
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
                    {fmtUsd(result.twoSigma.upperPrice)}
                  </div>
                  <div className="text-[11px] text-slate-400 tabular-nums">
                    {fmtApproxHkd(result.twoSigma.upperPrice)}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ATM Straddle Comparison Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.kpi.straddleTitle}
              </h3>
              {result.straddle && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums dark:bg-slate-800 dark:text-slate-300">
                  {t.kpi.straddleCost}: {fmtUsd(result.straddle.straddleCost)} (
                  {fmtApproxHkd(result.straddle.straddleCost)})
                </span>
              )}
            </div>

            {result.straddle ? (
              <div className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-violet-200/80 bg-violet-50/50 p-3.5 dark:border-violet-900/40 dark:bg-violet-950/20">
                    <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
                      {t.kpi.mmLabel}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                        ±{fmtUsd(result.straddle.marketMaker.moveDollar)}
                      </span>
                      <span className="text-xs font-bold text-violet-600 tabular-nums dark:text-violet-400">
                        (±{result.straddle.marketMaker.movePct.toFixed(2)}%)
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                      ±{fmtApproxHkd(result.straddle.marketMaker.moveDollar)}
                    </div>
                    <div className="mt-2 text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                      {fmtUsdShort(result.straddle.marketMaker.lowerPrice)} –{" "}
                      {fmtUsdShort(result.straddle.marketMaker.upperPrice)}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t.kpi.fullLabel}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                        ±{fmtUsd(result.straddle.fullStraddle.moveDollar)}
                      </span>
                      <span className="text-xs font-bold text-slate-600 tabular-nums dark:text-slate-400">
                        (±{result.straddle.fullStraddle.movePct.toFixed(2)}%)
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                      ±{fmtApproxHkd(result.straddle.fullStraddle.moveDollar)}
                    </div>
                    <div className="mt-2 text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                      {fmtUsdShort(result.straddle.fullStraddle.lowerPrice)} –{" "}
                      {fmtUsdShort(result.straddle.fullStraddle.upperPrice)}
                    </div>
                  </div>
                </div>

                {/* Diff vs IV 1-Sigma */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs dark:bg-slate-800/70">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {result.straddle.diffVsIvDollar > 0.01
                      ? t.kpi.diffHigher
                      : result.straddle.diffVsIvDollar < -0.01
                        ? t.kpi.diffLower
                        : t.kpi.diffEqual}
                  </span>
                  <span
                    className={`font-bold tabular-nums ${
                      result.straddle.diffVsIvDollar > 0.01
                        ? "text-amber-600 dark:text-amber-400"
                        : result.straddle.diffVsIvDollar < -0.01
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {result.straddle.diffVsIvDollar >= 0 ? "+" : "-"}
                    {fmtUsd(Math.abs(result.straddle.diffVsIvDollar))} (
                    {result.straddle.diffVsIvPct >= 0 ? "+" : ""}
                    {result.straddle.diffVsIvPct.toFixed(2)}%)
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.kpi.straddleEmpty}
              </p>
            )}
          </section>
        </div>
      </div>

      {/* Visual Horizontal Price-Range Bar (-2σ, -1σ, Spot, +1σ, +2σ) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t.rangeBar.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {t.rangeBar.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
              {t.rangeBar.coreLegend}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-300 dark:bg-amber-600/70" />
              {t.rangeBar.tailLegend}
            </span>
            {result.straddle && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-600 dark:bg-violet-400" />
                {t.rangeBar.straddleLegend}
              </span>
            )}
          </div>
        </div>

        {/* Horizontal Scale Bar */}
        <div className="mt-7 px-1">
          <div className="relative h-10 w-full overflow-hidden rounded-xl border border-slate-200 bg-amber-100/80 dark:border-slate-700 dark:bg-amber-950/40">
            {/* 1-sigma core band */}
            <div
              className="absolute top-0 bottom-0 flex items-center justify-center bg-gradient-to-r from-blue-500/85 via-blue-600/90 to-blue-500/85 text-[11px] font-bold text-white transition-all duration-300"
              style={{
                left: `${barGeometry.pNeg1}%`,
                width: `${Math.max(0, barGeometry.pPos1 - barGeometry.pNeg1)}%`,
              }}
            >
              <span className="hidden sm:inline">±1σ (68.3%)</span>
            </div>

            {/* Optional 0.85x Straddle overlay markers */}
            {barGeometry.mmLowerPct !== null &&
              barGeometry.mmUpperPct !== null && (
                <>
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-violet-600 dark:bg-violet-300"
                    style={{ left: `${barGeometry.mmLowerPct}%` }}
                    title={`${t.rangeBar.straddleLegend}: ${fmtUsdShort(result.straddle?.marketMaker.lowerPrice ?? 0)}`}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-violet-600 dark:bg-violet-300"
                    style={{ left: `${barGeometry.mmUpperPct}%` }}
                    title={`${t.rangeBar.straddleLegend}: ${fmtUsdShort(result.straddle?.marketMaker.upperPrice ?? 0)}`}
                  />
                </>
              )}

            {/* Spot Price Center Pin */}
            <div
              className="absolute top-0 bottom-0 w-1 -translate-x-1/2 bg-slate-900 shadow-sm dark:bg-white"
              style={{ left: `${barGeometry.pSpot}%` }}
              title={`${t.rangeBar.spotLabel}: ${fmtUsdShort(result.spotPrice)}`}
            />
          </div>

          {/* 5-point Marker Cards (-2σ, -1σ, Spot, +1σ, +2σ) */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {rangeMarkers.map((m) => (
              <div
                key={m.label}
                className={`rounded-xl border p-3 text-center ${m.cardBg}`}
              >
                <div className={`text-xs font-extrabold ${m.tone}`}>
                  {m.label}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                  {m.sub}
                </div>
                <div className="mt-1.5 text-sm font-extrabold text-slate-900 tabular-nums dark:text-white">
                  {fmtUsdShort(m.price)}
                </div>
                <div className="text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  {fmtApproxHkd(m.price)}
                </div>
              </div>
            ))}
          </div>

          {barGeometry.isFloored && (
            <p className="mt-3 text-[11px] text-amber-700 dark:text-amber-400">
              {t.rangeBar.flooredNote}
            </p>
          )}
        </div>
      </section>

      {/* Detailed Breakdown Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.table.title}
          </h2>
          <span className="text-[11px] text-slate-400">{t.fxNote}</span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="pb-3 pr-4">{t.table.colMethod}</th>
                <th className="pb-3 pr-4">{t.table.colMoveUsd}</th>
                <th className="pb-3 pr-4">{t.table.colMovePct}</th>
                <th className="pb-3 pr-4">{t.table.colLower}</th>
                <th className="pb-3">{t.table.colUpper}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums dark:divide-slate-800">
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                  {t.table.row1s}
                </td>
                <td className="py-3.5 pr-4">
                  <div className="font-bold text-blue-600 dark:text-blue-400">
                    ±{fmtUsd(result.oneSigma.moveDollar)}
                  </div>
                  <div className="text-xs text-slate-400">
                    ±{fmtApproxHkd(result.oneSigma.moveDollar)}
                  </div>
                </td>
                <td className="py-3.5 pr-4 font-semibold text-slate-700 dark:text-slate-300">
                  ±{result.oneSigma.movePct.toFixed(2)}%
                </td>
                <td className="py-3.5 pr-4 font-semibold text-rose-600 dark:text-rose-400">
                  {fmtUsd(result.oneSigma.lowerPrice)}
                </td>
                <td className="py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  {fmtUsd(result.oneSigma.upperPrice)}
                </td>
              </tr>

              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                  {t.table.row2s}
                </td>
                <td className="py-3.5 pr-4">
                  <div className="font-bold text-amber-600 dark:text-amber-400">
                    ±{fmtUsd(result.twoSigma.moveDollar)}
                  </div>
                  <div className="text-xs text-slate-400">
                    ±{fmtApproxHkd(result.twoSigma.moveDollar)}
                  </div>
                </td>
                <td className="py-3.5 pr-4 font-semibold text-slate-700 dark:text-slate-300">
                  ±{result.twoSigma.movePct.toFixed(2)}%
                </td>
                <td className="py-3.5 pr-4 font-semibold text-rose-600 dark:text-rose-400">
                  {fmtUsd(result.twoSigma.lowerPrice)}
                </td>
                <td className="py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  {fmtUsd(result.twoSigma.upperPrice)}
                </td>
              </tr>

              {result.straddle && (
                <>
                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                      {t.table.rowMm}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-violet-600 dark:text-violet-400">
                        ±{fmtUsd(result.straddle.marketMaker.moveDollar)}
                      </div>
                      <div className="text-xs text-slate-400">
                        ±{fmtApproxHkd(result.straddle.marketMaker.moveDollar)}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-slate-700 dark:text-slate-300">
                      ±{result.straddle.marketMaker.movePct.toFixed(2)}%
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-rose-600 dark:text-rose-400">
                      {fmtUsd(result.straddle.marketMaker.lowerPrice)}
                    </td>
                    <td className="py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                      {fmtUsd(result.straddle.marketMaker.upperPrice)}
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                      {t.table.rowFull}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-slate-800 dark:text-slate-200">
                        ±{fmtUsd(result.straddle.fullStraddle.moveDollar)}
                      </div>
                      <div className="text-xs text-slate-400">
                        ±{fmtApproxHkd(result.straddle.fullStraddle.moveDollar)}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-slate-700 dark:text-slate-300">
                      ±{result.straddle.fullStraddle.movePct.toFixed(2)}%
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-rose-600 dark:text-rose-400">
                      {fmtUsd(result.straddle.fullStraddle.lowerPrice)}
                    </td>
                    <td className="py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                      {fmtUsd(result.straddle.fullStraddle.upperPrice)}
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cross-Tool Funnel Links */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-6 dark:border-blue-900/50 dark:bg-blue-950/30">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.nextStep.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t.nextStep.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/${locale}/tools/options-profit-calculator/`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            {t.nextStep.toOptions}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/${locale}/tools/black-scholes-greeks/`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {t.nextStep.toGreeks}
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {t.faqTitle}
          </h3>
        </div>
        <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
          {t.faqs.map((faq, i) => (
            <div key={i} className="py-4 first:pt-0 last:pb-0">
              <h4 className="font-semibold text-slate-900 dark:text-white">
                {faq.q}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
