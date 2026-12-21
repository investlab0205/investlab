"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, Sparkles } from "lucide-react";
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
import { BlackScholesInput, calculateBlackScholes } from "@/lib/blackScholes";
import { getDict } from "@/lib/i18n";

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

  const [input, setInput] = useState<BlackScholesInput>({
    spotPrice: 135,
    strikePrice: 135,
    daysToExpiry: 30,
    impliedVolatilityPct: 48,
    riskFreeRatePct: ratesData.usRiskFreeRatePct,
    dividendYieldPct: 0,
  });

  const output = useMemo(() => calculateBlackScholes(input), [input]);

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
                <span className="mr-1 text-[11px] font-semibold text-slate-400">USD $</span>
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
                <span className="mr-1 text-[11px] font-semibold text-slate-400">USD $</span>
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
                <tr key={row.symbol} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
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
                labelFormatter={(v) => `${t.decayChart.daysLeft}: ${v}${t.decayChart.dayUnit}`}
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
