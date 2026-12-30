"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Calculator,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import {
  BlackScholesInput,
  calculateBlackScholes,
  ImpliedVolatilityInput,
  solveImpliedVolatility,
} from "@/lib/blackScholes";
import { getDict } from "@/lib/i18n";

type CalculatorMode = "pricing" | "iv";

function fmtUsd(n: number) {
  return `USD $${n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtApproxHkd(usd: number) {
  const hkd = usd * ratesData.usdToHkd;
  return `≈ HK$${hkd.toLocaleString("en-US", {
    minimumFractionDigits: hkd < 100 ? 2 : 0,
    maximumFractionDigits: hkd < 100 ? 2 : 0,
  })}`;
}

export function BlackScholesCalculator({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.greeksCalc;
  const isZh = locale === "zh-hk";
  const pathname = usePathname();

  const [mode, setMode] = useState<CalculatorMode>(() =>
    pathname?.includes("implied-volatility-calculator") ? "iv" : "pricing"
  );

  // Tab 1: Option Pricing & Greeks (IV -> Price)
  const [input, setInput] = useState<BlackScholesInput>({
    spotPrice: 135,
    strikePrice: 135,
    daysToExpiry: 30,
    impliedVolatilityPct: 48,
    riskFreeRatePct: ratesData.usRiskFreeRatePct,
    dividendYieldPct: 0,
  });

  // Tab 2: Reverse Implied Volatility Solver (Price -> IV %)
  const [ivInput, setIvInput] = useState<ImpliedVolatilityInput>({
    optionType: "call",
    marketPrice: 7.6,
    spotPrice: 135,
    strikePrice: 135,
    daysToExpiry: 30,
    riskFreeRatePct: ratesData.usRiskFreeRatePct,
    dividendYieldPct: 0.03,
  });

  const output = useMemo(() => calculateBlackScholes(input), [input]);
  const ivResult = useMemo(() => solveImpliedVolatility(ivInput), [ivInput]);

  const applyPreset = (key: "nvdaAtm" | "spyOtm" | "aaplLeaps") => {
    const rf = input.riskFreeRatePct ?? ratesData.usRiskFreeRatePct;
    if (key === "nvdaAtm") {
      setInput({
        spotPrice: 135,
        strikePrice: 135,
        daysToExpiry: 30,
        impliedVolatilityPct: 48,
        riskFreeRatePct: rf,
        dividendYieldPct: 0.03,
      });
    } else if (key === "spyOtm") {
      setInput({
        spotPrice: 595,
        strikePrice: 610,
        daysToExpiry: 45,
        impliedVolatilityPct: 15,
        riskFreeRatePct: rf,
        dividendYieldPct: 1.3,
      });
    } else {
      setInput({
        spotPrice: 230,
        strikePrice: 240,
        daysToExpiry: 365,
        impliedVolatilityPct: 24,
        riskFreeRatePct: rf,
        dividendYieldPct: 0.45,
      });
    }
  };

  const applyIvPreset = (key: "nvdaCall" | "spyPut" | "aaplLeapsCall") => {
    const rf = ivInput.riskFreeRatePct ?? ratesData.usRiskFreeRatePct;
    if (key === "nvdaCall") {
      setIvInput({
        optionType: "call",
        marketPrice: 7.6,
        spotPrice: 135,
        strikePrice: 135,
        daysToExpiry: 30,
        riskFreeRatePct: rf,
        dividendYieldPct: 0.03,
      });
    } else if (key === "spyPut") {
      setIvInput({
        optionType: "put",
        marketPrice: 6.45,
        spotPrice: 595,
        strikePrice: 575,
        daysToExpiry: 45,
        riskFreeRatePct: rf,
        dividendYieldPct: 1.3,
      });
    } else {
      setIvInput({
        optionType: "call",
        marketPrice: 22.15,
        spotPrice: 230,
        strikePrice: 240,
        daysToExpiry: 365,
        riskFreeRatePct: rf,
        dividendYieldPct: 0.45,
      });
    }
  };

  const sendSolvedIvToPricing = () => {
    if (!ivResult.converged || ivResult.impliedVolatilityPct === null) return;
    setInput({
      spotPrice: ivInput.spotPrice,
      strikePrice: ivInput.strikePrice,
      daysToExpiry: ivInput.daysToExpiry,
      impliedVolatilityPct: ivResult.impliedVolatilityPct,
      riskFreeRatePct: ivInput.riskFreeRatePct ?? ratesData.usRiskFreeRatePct,
      dividendYieldPct: ivInput.dividendYieldPct ?? 0,
    });
    setMode("pricing");
  };

  const greekRows = [
    {
      symbol: "Delta (Δ)",
      call: output.call.delta.toFixed(4),
      put: output.put.delta.toFixed(4),
      desc: t.greeksTable.deltaDesc,
    },
    {
      symbol: "Gamma (Γ)",
      call: output.call.gamma.toFixed(4),
      put: output.put.gamma.toFixed(4),
      desc: t.greeksTable.gammaDesc,
    },
    {
      symbol: "Theta (Θ / day)",
      call: `USD $${output.call.thetaPerDay.toFixed(4)}`,
      put: `USD $${output.put.thetaPerDay.toFixed(4)}`,
      desc: t.greeksTable.thetaDesc,
    },
    {
      symbol: "Vega (ν / 1% IV)",
      call: `USD $${output.call.vegaPer1Pct.toFixed(4)}`,
      put: `USD $${output.put.vegaPer1Pct.toFixed(4)}`,
      desc: t.greeksTable.vegaDesc,
    },
    {
      symbol: "Rho (ρ / 1% r)",
      call: `USD $${output.call.rhoPer1Pct.toFixed(4)}`,
      put: `USD $${output.put.rhoPer1Pct.toFixed(4)}`,
      desc: t.greeksTable.rhoDesc,
    },
  ];

  // Expected move preview (1-day & 1-week) derived from solved IV
  const expectedMovePreview = useMemo(() => {
    if (!ivResult.converged || ivResult.impliedVolatilityPct === null) return null;
    const sigma = ivResult.impliedVolatilityPct / 100;
    const spot = Math.max(0.01, ivInput.spotPrice);
    const move1d = spot * sigma * Math.sqrt(1 / 365);
    const move1w = spot * sigma * Math.sqrt(7 / 365);
    return {
      oneDay: {
        dollar: move1d,
        pct: (move1d / spot) * 100,
        low: Math.max(0, spot - move1d),
        high: spot + move1d,
      },
      oneWeek: {
        dollar: move1w,
        pct: (move1w / spot) * 100,
        low: Math.max(0, spot - move1w),
        high: spot + move1w,
      },
    };
  }, [ivResult, ivInput.spotPrice]);

  const ivGreekRows = useMemo(() => {
    if (!ivResult.greeks) return [];
    const g = ivResult.greeks;
    return [
      {
        symbol: "Delta (Δ)",
        value: g.delta.toFixed(4),
        desc: t.greeksTable.deltaDesc,
      },
      {
        symbol: "Gamma (Γ)",
        value: g.gamma.toFixed(4),
        desc: t.greeksTable.gammaDesc,
      },
      {
        symbol: "Theta (Θ / day)",
        value: `USD $${g.thetaPerDay.toFixed(4)}`,
        desc: t.greeksTable.thetaDesc,
      },
      {
        symbol: "Vega (ν / 1% IV)",
        value: `USD $${g.vegaPer1Pct.toFixed(4)}`,
        desc: t.greeksTable.vegaDesc,
      },
      {
        symbol: "Rho (ρ / 1% r)",
        value: `USD $${g.rhoPer1Pct.toFixed(4)}`,
        desc: t.greeksTable.rhoDesc,
      },
    ];
  }, [ivResult.greeks, t.greeksTable]);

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

      {/* 2-Tab Mode Switcher */}
      <div className="grid grid-cols-1 gap-1.5 rounded-2xl bg-slate-100 p-1.5 sm:grid-cols-2 dark:bg-slate-800">
        <button
          type="button"
          onClick={() => setMode("pricing")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
            mode === "pricing"
              ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          }`}
        >
          <Calculator className="h-4 w-4 shrink-0" />
          <span>
            {isZh
              ? "理論定價與希臘字母 (IV → 期權價)"
              : "Option Pricing & Greeks (IV → Price)"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMode("iv")}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
            mode === "iv"
              ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          }`}
        >
          <Activity className="h-4 w-4 shrink-0" />
          <span>
            {isZh
              ? "引伸波幅反推計算機 (期權價 → IV %)"
              : "Reverse Implied Volatility Solver (Price → IV %)"}
          </span>
        </button>
      </div>

      {mode === "pricing" ? (
        <>
          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              {t.presetsLabel}
            </span>
            {(
              [
                ["nvdaAtm", t.presets.nvdaAtm],
                ["spyOtm", t.presets.spyOtm],
                ["aaplLeaps", t.presets.aaplLeaps],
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

          {/* Main Grid: Inputs + Call/Put Result Cards */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Inputs */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.spotPrice}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <span className="mr-1 text-[11px] font-semibold text-slate-400">
                      USD $
                    </span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={input.spotPrice}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          spotPrice: Math.max(0.5, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.strikePrice}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <span className="mr-1 text-[11px] font-semibold text-slate-400">
                      USD $
                    </span>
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
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.daysToExpiry}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1095}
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
                    {t.inputs.iv}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <input
                      type="number"
                      min={1}
                      max={500}
                      step={0.1}
                      value={input.impliedVolatilityPct}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          impliedVolatilityPct: Math.max(0.5, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                    <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.riskFreeRate}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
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
                    <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.dividendYield}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <input
                      type="number"
                      min={0}
                      max={25}
                      step={0.1}
                      value={input.dividendYieldPct ?? 0}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          dividendYieldPct: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                    <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 tabular-nums dark:border-slate-800 dark:text-slate-400">
                <span>
                  d₁ = {output.d1} · d₂ = {output.d2}
                </span>
                <span>1 USD ≈ {ratesData.usdToHkd} HKD</span>
              </div>
            </section>

            {/* Side-by-Side Call & Put Theoretical Pricing Cards */}
            <section className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {(
                [
                  {
                    title: t.results.callTitle,
                    data: output.call,
                    tone: "emerald",
                  },
                  {
                    title: t.results.putTitle,
                    data: output.put,
                    tone: "rose",
                  },
                ] as const
              ).map(({ title, data, tone }) => (
                <div
                  key={title}
                  className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${
                    tone === "emerald"
                      ? "border-emerald-200/80 bg-gradient-to-b from-emerald-50/70 to-white dark:border-emerald-900/50 dark:from-emerald-950/30 dark:to-slate-900"
                      : "border-rose-200/80 bg-gradient-to-b from-rose-50/70 to-white dark:border-rose-900/50 dark:from-rose-950/30 dark:to-slate-900"
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${
                        tone === "emerald"
                          ? "text-emerald-700 dark:text-emerald-300"
                          : "text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {title}
                    </div>
                    <div className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.results.perShare}
                    </div>
                    <div className="mt-0.5 text-3xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                      {fmtUsd(data.price)}
                    </div>
                    <div className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                      {fmtApproxHkd(data.price)}
                    </div>

                    <div className="mt-4 rounded-xl bg-white/80 p-3 text-xs dark:bg-slate-950/50">
                      <div className="flex justify-between">
                        <span className="text-slate-500 dark:text-slate-400">
                          {t.results.perContract}
                        </span>
                        <span className="font-bold text-slate-900 tabular-nums dark:text-white">
                          {fmtUsd(data.price * 100)}
                        </span>
                      </div>
                      <div className="mt-0.5 text-right text-[11px] text-slate-400 tabular-nums">
                        {fmtApproxHkd(data.price * 100)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-slate-200/70 pt-3 text-xs dark:border-slate-800">
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.results.intrinsic}
                      </span>
                      <span className="font-semibold text-slate-900 tabular-nums dark:text-white">
                        {fmtUsd(data.intrinsicValue)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.results.timeValue}
                      </span>
                      <span className="font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                        {fmtUsd(data.timeValue)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 dark:text-slate-400">
                        {t.results.probItm}
                      </span>
                      <span className="font-bold text-violet-700 tabular-nums dark:text-violet-300">
                        {data.probItmPct.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Greeks Breakdown Table */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t.greeksTable.title}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                  <tr>
                    <th className="px-6 py-3.5">{t.greeksTable.greek}</th>
                    <th className="px-4 py-3.5 text-right">{t.greeksTable.call}</th>
                    <th className="px-4 py-3.5 text-right">{t.greeksTable.put}</th>
                    <th className="px-6 py-3.5">{t.greeksTable.meaning}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {greekRows.map((row) => (
                    <tr
                      key={row.symbol}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-6 py-3.5 font-bold text-slate-900 dark:text-white">
                        {row.symbol}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                        {row.call}
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-rose-700 tabular-nums dark:text-rose-400">
                        {row.put}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-600 dark:text-slate-400">
                        {row.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Theta Time-Decay Curve */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.decayChart.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t.decayChart.subtitle}
            </p>

            <div className="mt-6 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={output.decayCurve}
                  margin={{ top: 16, right: 20, left: 10, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis
                    dataKey="daysLeft"
                    reversed
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickFormatter={(v) => `${v}${t.decayChart.dayUnit}`}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    width={78}
                    tickFormatter={(v) => `USD $${v}`}
                  />
                  <Tooltip
                    labelFormatter={(v) =>
                      `${t.decayChart.daysLeft}: ${v}${t.decayChart.dayUnit}`
                    }
                    formatter={(val: number) => `${fmtUsd(val)} (${fmtApproxHkd(val)})`}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                  <Line
                    type="monotone"
                    dataKey="callPrice"
                    name={t.results.callTitle}
                    stroke="#059669"
                    strokeWidth={2.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="putPrice"
                    name={t.results.putTitle}
                    stroke="#e11d48"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Tab 2: Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              {t.presetsLabel}
            </span>
            {(
              [
                [
                  "nvdaCall",
                  isZh ? "NVDA 價平 Call ($7.60 · 30天)" : "NVDA ATM Call ($7.60 · 30D)",
                ],
                [
                  "spyPut",
                  isZh ? "SPY 價外 Put ($6.45 · 45天)" : "SPY OTM Put ($6.45 · 45D)",
                ],
                [
                  "aaplLeapsCall",
                  isZh
                    ? "AAPL 1年期 LEAPS Call ($22.15)"
                    : "AAPL 1-Yr LEAPS Call ($22.15)",
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => applyIvPreset(key)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/60"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab 2 Main Grid: Solver Inputs + Solved IV & Expected Move Preview */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Solver Inputs */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              {/* Call / Put Selector */}
              <div className="mb-4">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {isZh ? "期權類型" : "Option Type"}
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setIvInput((prev) => ({ ...prev, optionType: "call" }))
                    }
                    className={`rounded-lg py-2 text-xs font-bold transition ${
                      ivInput.optionType === "call"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isZh ? "認購期權 (Call)" : "Call Option"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIvInput((prev) => ({ ...prev, optionType: "put" }))
                    }
                    className={`rounded-lg py-2 text-xs font-bold transition ${
                      ivInput.optionType === "put"
                        ? "bg-rose-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isZh ? "認沽期權 (Put)" : "Put Option"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.spotPrice}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <span className="mr-1 text-[11px] font-semibold text-slate-400">
                      USD $
                    </span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={ivInput.spotPrice}
                      onChange={(e) =>
                        setIvInput((prev) => ({
                          ...prev,
                          spotPrice: Math.max(0.5, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.strikePrice}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <span className="mr-1 text-[11px] font-semibold text-slate-400">
                      USD $
                    </span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={ivInput.strikePrice}
                      onChange={(e) =>
                        setIvInput((prev) => ({
                          ...prev,
                          strikePrice: Math.max(0.5, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                    {isZh ? "市場期權價格 (每股)" : "Market Option Price"}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-blue-300 bg-blue-50/50 px-3 py-2 focus-within:border-blue-500 dark:border-blue-700/80 dark:bg-blue-950/30">
                    <span className="mr-1 text-[11px] font-semibold text-blue-500 dark:text-blue-400">
                      USD $
                    </span>
                    <input
                      type="number"
                      min={0.01}
                      step={0.05}
                      value={ivInput.marketPrice}
                      onChange={(e) =>
                        setIvInput((prev) => ({
                          ...prev,
                          marketPrice: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.daysToExpiry}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1095}
                    value={ivInput.daysToExpiry}
                    onChange={(e) =>
                      setIvInput((prev) => ({
                        ...prev,
                        daysToExpiry: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.riskFreeRate}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <input
                      type="number"
                      min={0}
                      max={20}
                      step={0.05}
                      value={ivInput.riskFreeRatePct ?? ratesData.usRiskFreeRatePct}
                      onChange={(e) =>
                        setIvInput((prev) => ({
                          ...prev,
                          riskFreeRatePct: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                    <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {t.inputs.dividendYield}
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <input
                      type="number"
                      min={0}
                      max={25}
                      step={0.1}
                      value={ivInput.dividendYieldPct ?? 0}
                      onChange={(e) =>
                        setIvInput((prev) => ({
                          ...prev,
                          dividendYieldPct: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                    />
                    <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 tabular-nums dark:border-slate-800 dark:text-slate-400">
                <span>
                  {isZh ? "折現內在下限" : "Intrinsic Floor"}:{" "}
                  {fmtUsd(ivResult.intrinsicFloor)}
                </span>
                <span>1 USD ≈ {ratesData.usdToHkd} HKD</span>
              </div>
            </section>

            {/* Solver Output Panel */}
            <section className="flex flex-col gap-4 lg:col-span-7">
              {!ivResult.converged ||
              ivResult.impliedVolatilityPct === null ||
              !ivResult.greeks ? (
                <div className="flex h-full flex-col justify-center rounded-2xl border border-amber-300/80 bg-amber-50/70 p-6 shadow-sm dark:border-amber-800/60 dark:bg-amber-950/30">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                      <h3 className="text-base font-bold text-amber-900 dark:text-amber-200">
                        {ivResult.reason === "below_intrinsic"
                          ? isZh
                            ? "期權價格低於理論內在價值下限"
                            : "Option Price Is Below Theoretical Intrinsic Floor"
                          : ivResult.reason === "above_upper_bound"
                            ? isZh
                              ? "期權價格超出無套利上限（或超過 500% IV）"
                              : "Option Price Exceeds No-Arbitrage Upper Bound (or 500% IV)"
                            : isZh
                              ? "請輸入大於 USD $0.00 的有效市場期權價格"
                              : "Enter a Valid Market Option Price Above USD $0.00"}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-amber-800/90 dark:text-amber-300/90">
                        {ivResult.reason === "below_intrinsic"
                          ? isZh
                            ? `在目前現價、行使價、無風險利率與股息率條件下，該合約的折現內在下限為 ${fmtUsd(ivResult.intrinsicFloor)}（${fmtApproxHkd(ivResult.intrinsicFloor)}）。市場報價必須高於此下限才包含正時間值與有效引伸波幅（IV）。`
                            : `Given the current spot, strike, risk-free rate, and dividend yield, the discounted intrinsic floor is ${fmtUsd(ivResult.intrinsicFloor)} (${fmtApproxHkd(ivResult.intrinsicFloor)}). Enter a market option price strictly above this floor to solve for positive implied volatility.`
                          : ivResult.reason === "above_upper_bound"
                            ? isZh
                              ? "輸入的期權價格高於 Black-Scholes 理論上限（Call 不得超過折現股價、Put 不得超過折現行使價）或對應 IV 高於 500%。請核對現價、行使價與每股權利金單位。"
                              : "The entered option price exceeds the Black-Scholes upper bound (discounted spot for Calls, discounted strike for Puts) or implies an IV above 500%. Please check your per-share option price, spot, and strike."
                            : isZh
                              ? "市場期權價格必須為正數（每股 USD $）。例如期權鏈顯示 7.60 即代表每股 USD $7.60、每張合約 USD $760.00。"
                              : "Market option price must be a positive per-share dollar quote (e.g., 7.60 means USD $7.60 per share, or USD $760.00 per 100-share contract)."}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Solved IV Hero Card */}
                  <div
                    className={`rounded-2xl border p-6 shadow-sm ${
                      ivInput.optionType === "call"
                        ? "border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 via-white to-blue-50/50 dark:border-emerald-900/50 dark:from-emerald-950/30 dark:via-slate-900 dark:to-blue-950/20"
                        : "border-rose-200/80 bg-gradient-to-br from-rose-50/70 via-white to-blue-50/50 dark:border-rose-900/50 dark:from-rose-950/30 dark:via-slate-900 dark:to-blue-950/20"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          ivInput.optionType === "call"
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        {isZh
                          ? `反推引伸波幅 · ${ivInput.optionType === "call" ? "認購 (Call)" : "認沽 (Put)"}`
                          : `Solved Implied Volatility · ${ivInput.optionType === "call" ? "Call" : "Put"}`}
                      </span>
                      <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 shadow-2xs tabular-nums dark:bg-slate-800 dark:text-slate-300">
                        {isZh
                          ? `精確收斂 (${ivResult.iterations} 次迭代)`
                          : `Converged in ${ivResult.iterations} iter.`}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <div className="text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-5xl dark:text-white">
                          {ivResult.impliedVolatilityPct.toFixed(2)}%
                        </div>
                        <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                          {isZh
                            ? "年化引伸波幅 (Annualized Black-Scholes IV)"
                            : "Annualized Black-Scholes Implied Volatility"}
                        </div>
                      </div>

                      <div className="rounded-xl bg-white/85 px-4 py-3 text-right shadow-2xs dark:bg-slate-950/60">
                        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {t.results.perContract}
                        </div>
                        <div className="mt-0.5 text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                          {fmtUsd(ivInput.marketPrice * 100)}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                          {fmtApproxHkd(ivInput.marketPrice * 100)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200/70 pt-4 text-xs dark:border-slate-800">
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {t.results.intrinsic}
                        </div>
                        <div className="mt-0.5 font-bold text-slate-900 tabular-nums dark:text-white">
                          {fmtUsd(ivResult.greeks.intrinsicValue)}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {t.results.timeValue}
                        </div>
                        <div className="mt-0.5 font-bold text-blue-700 tabular-nums dark:text-blue-400">
                          {fmtUsd(ivResult.greeks.timeValue)}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {t.results.probItm}
                        </div>
                        <div className="mt-0.5 font-bold text-violet-700 tabular-nums dark:text-violet-300">
                          {ivResult.greeks.probItmPct.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 1-Day & 1-Week Expected Move Preview */}
                  {expectedMovePreview && (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {(
                        [
                          {
                            label: isZh
                              ? "1 天預期波動 (±1σ · 68.3%)"
                              : "1-Day Expected Move (±1σ · 68.3%)",
                            data: expectedMovePreview.oneDay,
                          },
                          {
                            label: isZh
                              ? "1 週預期波動 (±1σ · 7天)"
                              : "1-Week Expected Move (±1σ · 7D)",
                            data: expectedMovePreview.oneWeek,
                          },
                        ] as const
                      ).map(({ label, data }) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {label}
                          </div>
                          <div className="mt-1.5 flex items-baseline gap-2">
                            <span className="text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                              ±{fmtUsd(data.dollar)}
                            </span>
                            <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-xs font-bold text-blue-700 tabular-nums dark:bg-blue-950/60 dark:text-blue-300">
                              ±{data.pct.toFixed(2)}%
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                            {fmtApproxHkd(data.dollar)}
                          </div>
                          <div className="mt-2 border-t border-slate-100 pt-2 text-xs text-slate-600 tabular-nums dark:border-slate-800 dark:text-slate-300">
                            {isZh ? "統計區間：" : "Implied Range: "}
                            <span className="font-semibold text-slate-900 dark:text-white">
                              {fmtUsd(data.low)} – {fmtUsd(data.high)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          </div>

          {/* Full Greeks Table at Solved IV */}
          {ivResult.converged &&
            ivResult.impliedVolatilityPct !== null &&
            ivGreekRows.length > 0 && (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {isZh
                        ? `反推 IV (${ivResult.impliedVolatilityPct.toFixed(2)}%) 對應完整希臘字母`
                        : `Full Greeks at Solved IV (${ivResult.impliedVolatilityPct.toFixed(2)}%)`}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {isZh
                        ? `合約：${ivInput.optionType === "call" ? "認購 (Call)" : "認沽 (Put)"} · 現價 ${fmtUsd(ivInput.spotPrice)} · 行使價 ${fmtUsd(ivInput.strikePrice)} · ${ivInput.daysToExpiry} 天到期`
                        : `Contract: ${ivInput.optionType === "call" ? "Call" : "Put"} · Spot ${fmtUsd(ivInput.spotPrice)} · Strike ${fmtUsd(ivInput.strikePrice)} · ${ivInput.daysToExpiry} DTE`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={sendSolvedIvToPricing}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/50"
                  >
                    {isZh
                      ? "套用此 IV 查看 Theta 時間衰減圖"
                      : "View Theta Decay Curve at This IV"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                      <tr>
                        <th className="px-6 py-3.5">{t.greeksTable.greek}</th>
                        <th className="px-4 py-3.5 text-right">
                          {ivInput.optionType === "call"
                            ? t.greeksTable.call
                            : t.greeksTable.put}
                        </th>
                        <th className="px-6 py-3.5">{t.greeksTable.meaning}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {ivGreekRows.map((row) => (
                        <tr
                          key={row.symbol}
                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-6 py-3.5 font-bold text-slate-900 dark:text-white">
                            {row.symbol}
                          </td>
                          <td
                            className={`px-4 py-3.5 text-right font-semibold tabular-nums ${
                              ivInput.optionType === "call"
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-rose-700 dark:text-rose-400"
                            }`}
                          >
                            {row.value}
                          </td>
                          <td className="px-6 py-3.5 text-xs text-slate-600 dark:text-slate-400">
                            {row.desc}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
        </>
      )}

      {/* Funnel Links */}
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
            href={`/${locale}/tools/regression-channel/`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {dict.nav.regressionTool}
          </Link>
        </div>
      </section>

      {/* FAQ */}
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
