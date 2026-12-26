"use client";

import { useMemo, useState } from "react";
import {
  HelpCircle,
  Percent,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import { getDict } from "@/lib/i18n";
import {
  analyzeOptionStrategy,
  calculatePnlAtPrice,
  OptionInput,
  OptionStrategy,
} from "@/lib/optionsCalculator";

function fmtUsd(n: number) {
  const sign = n < 0 ? "-" : "";
  return `${sign}USD $${Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: Math.abs(n) < 100 ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

function fmtSignedUsd(n: number) {
  const sign = n > 0 ? "+" : n < 0 ? "-" : "";
  return `${sign}USD $${Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: Math.abs(n) < 100 ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

function fmtApproxHkd(usd: number, signed = false) {
  const hkd = usd * ratesData.usdToHkd;
  const sign = signed ? (hkd > 0 ? "+" : hkd < 0 ? "-" : "") : hkd < 0 ? "-" : "";
  const abs = Math.abs(hkd);
  return `≈ ${sign}HK$${abs.toLocaleString("en-US", {
    minimumFractionDigits: abs < 100 ? 2 : 0,
    maximumFractionDigits: abs < 100 ? 2 : 0,
  })}`;
}

export function OptionsProfitCalculator({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.optionsCalc;

  const [input, setInput] = useState<OptionInput>({
    strategy: "covered_call",
    stockPrice: 135,
    strikePrice: 145,
    premium: 3.2,
    shortStrikePrice: 155,
    shortPremium: 1.5,
    contracts: 1,
    daysToExpiry: 30,
    impliedVolatilityPct: 48,
    riskFreeRatePct: ratesData.usRiskFreeRatePct,
  });

  const [targetPrice, setTargetPrice] = useState<number>(145);

  const summary = useMemo(() => analyzeOptionStrategy(input), [input]);

  const minChartPrice = summary.points[0]?.price ?? 0;
  const maxChartPrice = summary.points[summary.points.length - 1]?.price ?? 200;
  const clampedTarget = Math.min(maxChartPrice, Math.max(minChartPrice, targetPrice));
  const targetPnl = useMemo(
    () => calculatePnlAtPrice(input, clampedTarget),
    [input, clampedTarget]
  );

  // Calculate SVG gradient split offset at y = 0 (green above 0, red below 0)
  const gradientOffset = useMemo(() => {
    const pnls = summary.points.map((p) => p.pnl);
    const dataMax = Math.max(...pnls);
    const dataMin = Math.min(...pnls);
    if (dataMax <= 0) return 0;
    if (dataMin >= 0) return 1;
    return dataMax / (dataMax - dataMin);
  }, [summary.points]);

  const applyPreset = (key: "nvdaCc" | "aaplCsp" | "spyCall" | "qqqSpread") => {
    const rf = input.riskFreeRatePct ?? ratesData.usRiskFreeRatePct;
    if (key === "nvdaCc") {
      setInput({
        strategy: "covered_call",
        stockPrice: 135,
        strikePrice: 145,
        premium: 3.2,
        shortStrikePrice: 155,
        shortPremium: 1.5,
        contracts: 1,
        daysToExpiry: 30,
        impliedVolatilityPct: 48,
        riskFreeRatePct: rf,
      });
      setTargetPrice(145);
    } else if (key === "aaplCsp") {
      setInput({
        strategy: "cash_secured_put",
        stockPrice: 230,
        strikePrice: 220,
        premium: 3.5,
        shortStrikePrice: 235,
        shortPremium: 1.2,
        contracts: 2,
        daysToExpiry: 30,
        impliedVolatilityPct: 24,
        riskFreeRatePct: rf,
      });
      setTargetPrice(225);
    } else if (key === "spyCall") {
      setInput({
        strategy: "long_call",
        stockPrice: 595,
        strikePrice: 600,
        premium: 8.5,
        shortStrikePrice: 615,
        shortPremium: 3.0,
        contracts: 1,
        daysToExpiry: 45,
        impliedVolatilityPct: 15,
        riskFreeRatePct: rf,
      });
      setTargetPrice(620);
    } else {
      setInput({
        strategy: "bull_call_spread",
        stockPrice: 512,
        strikePrice: 510,
        premium: 12.0,
        shortStrikePrice: 525,
        shortPremium: 5.5,
        contracts: 2,
        daysToExpiry: 30,
        impliedVolatilityPct: 20,
        riskFreeRatePct: rf,
      });
      setTargetPrice(525);
    }
  };

  const strategies: OptionStrategy[] = [
    "covered_call",
    "cash_secured_put",
    "long_call",
    "long_put",
    "bull_call_spread",
  ];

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
            ["nvdaCc", t.presets.nvdaCc],
            ["aaplCsp", t.presets.aaplCsp],
            ["spyCall", t.presets.spyCall],
            ["qqqSpread", t.presets.qqqSpread],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/60 dark:hover:bg-blue-950/50 dark:hover:text-blue-300"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Strategy Selector */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {strategies.map((s) => {
          const active = input.strategy === s;
          const info = t.strategies[s];
          return (
            <button
              key={s}
              type="button"
              onClick={() => {
                setInput((prev) => ({ ...prev, strategy: s }));
                setTargetPrice(input.stockPrice);
              }}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? "border-blue-600 bg-blue-50/70 shadow-xs dark:border-blue-500 dark:bg-blue-950/50"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              }`}
            >
              <div
                className={`text-xs font-bold ${
                  active
                    ? "text-blue-700 dark:text-blue-300"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {info.name}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {info.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Inputs + Key Metrics */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
            {t.strategies[input.strategy].desc}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.stockPrice}
              </label>
              <input
                type="number"
                min={1}
                step={0.5}
                value={input.stockPrice}
                onChange={(e) => {
                  const v = Math.max(0.5, Number(e.target.value) || 0);
                  setInput((prev) => ({ ...prev, stockPrice: v }));
                  setTargetPrice(v);
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {input.strategy === "bull_call_spread"
                  ? t.inputs.longStrikePrice
                  : t.inputs.strikePrice}
              </label>
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={input.strikePrice}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    strikePrice: Math.max(0.5, Number(e.target.value) || 0),
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {input.strategy === "bull_call_spread"
                  ? t.inputs.longPremium
                  : t.inputs.premium}
              </label>
              <input
                type="number"
                min={0.01}
                step={0.1}
                value={input.premium}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    premium: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {input.strategy === "bull_call_spread" && (
              <>
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.shortStrikePrice}
                  </label>
                  <input
                    type="number"
                    min={input.strikePrice + 0.5}
                    step={0.5}
                    value={input.shortStrikePrice}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        shortStrikePrice: Math.max(
                          prev.strikePrice + 0.5,
                          Number(e.target.value) || 0
                        ),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.shortPremium}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    value={input.shortPremium}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        shortPremium: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </>
            )}

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.contracts}
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={input.contracts}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    contracts: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.daysToExpiry}
              </label>
              <input
                type="number"
                min={1}
                max={730}
                value={input.daysToExpiry}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    daysToExpiry: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.impliedVolatility}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={1}
                  max={500}
                  step={0.1}
                  value={input.impliedVolatilityPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      impliedVolatilityPct: Math.max(0.1, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-2 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.riskFreeRate}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.05}
                  value={input.riskFreeRatePct ?? ratesData.usRiskFreeRatePct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      riskFreeRatePct: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-2 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Metrics + Payoff Chart */}
        <section className="flex flex-col gap-5 lg:col-span-7">
          {/* 6 KPI Metric Tiles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <TrendingUp className="h-3.5 w-3.5" />
                {t.metrics.maxProfit}
              </div>
              <div className="mt-1.5 text-xl font-extrabold text-emerald-700 tabular-nums dark:text-emerald-300">
                {summary.maxProfit === null
                  ? t.metrics.unlimited
                  : fmtSignedUsd(summary.maxProfit)}
              </div>
              {summary.maxProfit !== null && (
                <div className="mt-0.5 text-[11px] font-medium text-emerald-700/75 tabular-nums dark:text-emerald-300/75">
                  {fmtApproxHkd(summary.maxProfit, true)}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
              <div className="flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
                <TrendingDown className="h-3.5 w-3.5" />
                {t.metrics.maxLoss}
              </div>
              <div className="mt-1.5 text-xl font-extrabold text-rose-700 tabular-nums dark:text-rose-300">
                {fmtSignedUsd(summary.maxLoss)}
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-rose-700/75 tabular-nums dark:text-rose-300/75">
                {fmtApproxHkd(summary.maxLoss, true)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.metrics.breakeven}
              </div>
              <div className="mt-1.5 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                {fmtUsd(summary.breakeven)}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                {fmtApproxHkd(summary.breakeven)}
              </div>
            </div>

            <div className="rounded-2xl border border-violet-200/80 bg-violet-50/50 p-4 dark:border-violet-900/50 dark:bg-violet-950/30">
              <div className="flex items-center gap-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                <Percent className="h-3.5 w-3.5" />
                {t.metrics.probItm}
              </div>
              <div className="mt-1.5 text-xl font-extrabold text-violet-700 tabular-nums dark:text-violet-300">
                {summary.probItmPct.toFixed(1)}%
              </div>
              <div className="text-[11px] text-violet-600/80 tabular-nums dark:text-violet-300/80">
                {t.metrics.probProfit}: {summary.probProfitPct.toFixed(1)}%
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.metrics.capitalRequired}
              </div>
              <div className="mt-1.5 text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                {fmtUsd(summary.capitalRequired)}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                {fmtApproxHkd(summary.capitalRequired)}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                {summary.netCashFlow >= 0 ? t.metrics.netCredit : t.metrics.netDebit}:{" "}
                {fmtSignedUsd(summary.netCashFlow)}
              </div>
            </div>

            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
              <div className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                {t.metrics.annualizedYield}
              </div>
              <div className="mt-1.5 text-lg font-extrabold text-blue-700 tabular-nums dark:text-blue-300">
                {summary.annualizedYieldPct === null
                  ? "—"
                  : `${summary.annualizedYieldPct.toLocaleString("en-US", {
                      maximumFractionDigits: 1,
                    })}%`}
              </div>
              {summary.maxRocPct !== null && (
                <div className="text-[11px] text-blue-600/80 tabular-nums dark:text-blue-300/80">
                  {t.metrics.roc}: {summary.maxRocPct}%
                </div>
              )}
            </div>
          </div>

          {/* Interactive Payoff Diagram */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.simulator.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.simulator.subtitle}
            </p>

            <div className="mt-5 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={summary.points}
                  margin={{ top: 28, right: 20, left: 6, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="splitFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset={0} stopColor="#10b981" stopOpacity={0.35} />
                      <stop
                        offset={gradientOffset}
                        stopColor="#10b981"
                        stopOpacity={0.08}
                      />
                      <stop
                        offset={gradientOffset}
                        stopColor="#ef4444"
                        stopOpacity={0.1}
                      />
                      <stop offset={1} stopColor="#ef4444" stopOpacity={0.35} />
                    </linearGradient>
                    <linearGradient id="splitStroke" x1="0" y1="0" x2="0" y2="1">
                      <stop offset={gradientOffset} stopColor="#059669" />
                      <stop offset={gradientOffset} stopColor="#dc2626" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis
                    dataKey="price"
                    type="number"
                    domain={["dataMin", "dataMax"]}
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickFormatter={(v) => `USD $${v}`}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    width={78}
                    tickFormatter={(v) => `USD $${v}`}
                  />
                  <Tooltip
                    labelFormatter={(v) => `${t.simulator.axisPrice}: USD $${v}`}
                    formatter={(val: number) => [
                      fmtSignedUsd(val),
                      t.simulator.axisPnl,
                    ]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <ReferenceLine y={0} stroke="#64748b" strokeWidth={1.5} />
                  <Area
                    type="linear"
                    dataKey="pnl"
                    stroke="url(#splitStroke)"
                    strokeWidth={2.5}
                    fill="url(#splitFill)"
                  />
                  <ReferenceLine
                    x={summary.breakeven}
                    stroke="#2563eb"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    isFront
                    label={{
                      value: `${t.simulator.refBreakeven} USD $${summary.breakeven}`,
                      position: "top",
                      offset: 8,
                      fill: "#2563eb",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  />
                  <ReferenceDot
                    x={summary.breakeven}
                    y={0}
                    r={5.5}
                    fill="#2563eb"
                    stroke="#ffffff"
                    strokeWidth={2}
                    isFront
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Interactive Target Expiry Price Simulator */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.simulator.targetPriceLabel}:{" "}
                  <strong className="text-sm text-slate-900 tabular-nums dark:text-white">
                    {fmtUsd(clampedTarget)}
                  </strong>
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.simulator.estimatedPnl}:
                  </span>
                  <span
                    className={`text-base font-extrabold tabular-nums ${
                      targetPnl >= 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {fmtSignedUsd(targetPnl)}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    (≈ {targetPnl < 0 ? "-" : ""}HK${Math.abs(Math.round(targetPnl * ratesData.usdToHkd)).toLocaleString()})
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={minChartPrice}
                max={maxChartPrice}
                step={0.5}
                value={clampedTarget}
                onChange={(e) => setTargetPrice(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </section>
      </div>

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
