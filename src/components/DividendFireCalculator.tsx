"use client";

import { useMemo, useState } from "react";
import { HelpCircle, RefreshCw, Sparkles } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import { calculateDividendFire, DividendInput } from "@/lib/dividendCalculator";
import { getDict } from "@/lib/i18n";

function fmtUsd(n: number) {
  return `USD $${Math.round(n).toLocaleString("en-US")}`;
}

function fmtApproxHkd(usd: number) {
  const hkd = Math.round(usd * ratesData.usdToHkd);
  return `≈ HK$${hkd.toLocaleString("en-US")}`;
}

export function DividendFireCalculator({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.dividendCalc;

  const [input, setInput] = useState<DividendInput>({
    initialPrincipalUsd: 30000,
    monthlyContributionUsd: 1000,
    years: 20,
    startingYieldPct: 4.0,
    annualDividendGrowthPct: 5.0,
    annualPriceGrowthPct: 4.5,
    withholdingTaxPct: 15,
    reinvestDividends: true,
  });

  const summary = useMemo(() => calculateDividendFire(input), [input]);

  const applyPreset = (
    key: "hkDividend" | "usDividend" | "ucitsGlobal" | "hShareBank"
  ) => {
    if (key === "hkDividend") {
      setInput((prev) => ({
        ...prev,
        startingYieldPct: 5.5,
        annualDividendGrowthPct: 3.0,
        annualPriceGrowthPct: 2.0,
        withholdingTaxPct: 0,
      }));
    } else if (key === "usDividend") {
      setInput((prev) => ({
        ...prev,
        startingYieldPct: 3.5,
        annualDividendGrowthPct: 7.0,
        annualPriceGrowthPct: 5.0,
        withholdingTaxPct: 30,
      }));
    } else if (key === "ucitsGlobal") {
      setInput((prev) => ({
        ...prev,
        startingYieldPct: 2.0,
        annualDividendGrowthPct: 6.0,
        annualPriceGrowthPct: 6.5,
        withholdingTaxPct: 15,
      }));
    } else {
      setInput((prev) => ({
        ...prev,
        startingYieldPct: 6.5,
        annualDividendGrowthPct: 2.0,
        annualPriceGrowthPct: 1.5,
        withholdingTaxPct: 10,
      }));
    }
  };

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
            ["hkDividend", t.presets.hkDividend],
            ["usDividend", t.presets.usDividend],
            ["ucitsGlobal", t.presets.ucitsGlobal],
            ["hShareBank", t.presets.hShareBank],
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
        {/* Inputs */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.initial}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1 text-[11px] font-semibold text-slate-400">USD $</span>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={input.initialPrincipalUsd}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      initialPrincipalUsd: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.monthly}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1 text-[11px] font-semibold text-slate-400">USD $</span>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={input.monthlyContributionUsd}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      monthlyContributionUsd: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.years}
              </label>
              <input
                type="number"
                min={1}
                max={40}
                value={input.years}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    years: Math.min(40, Math.max(1, Math.floor(Number(e.target.value) || 1))),
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.startingYield}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={0}
                  max={25}
                  step={0.1}
                  value={input.startingYieldPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      startingYieldPct: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.divGrowth}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={-10}
                  max={25}
                  step={0.5}
                  value={input.annualDividendGrowthPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      annualDividendGrowthPct: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.priceGrowth}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={-10}
                  max={25}
                  step={0.5}
                  value={input.annualPriceGrowthPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      annualPriceGrowthPct: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>

            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.withholdingTax}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={0}
                  max={50}
                  step={1}
                  value={input.withholdingTaxPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      withholdingTaxPct: Math.min(50, Math.max(0, Number(e.target.value) || 0)),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>

            {/* DRIP Toggle */}
            <div className="col-span-2">
              <button
                type="button"
                onClick={() =>
                  setInput((prev) => ({
                    ...prev,
                    reinvestDividends: !prev.reinvestDividends,
                  }))
                }
                className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                  input.reinvestDividends
                    ? "border-emerald-500/60 bg-emerald-50/70 dark:border-emerald-500/40 dark:bg-emerald-950/40"
                    : "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <RefreshCw
                    className={`h-4 w-4 ${
                      input.reinvestDividends
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-slate-400"
                    }`}
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {t.inputs.reinvest}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {input.reinvestDividends
                        ? t.inputs.reinvestOn
                        : t.inputs.reinvestOff}
                    </div>
                  </div>
                </div>
                <span
                  className={`inline-flex h-6 w-11 items-center rounded-full p-0.5 transition ${
                    input.reinvestDividends
                      ? "bg-emerald-600 justify-end"
                      : "bg-slate-300 justify-start dark:bg-slate-600"
                  }`}
                >
                  <span className="h-5 w-5 rounded-full bg-white shadow-xs" />
                </span>
              </button>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3 text-right text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            1 USD ≈ {ratesData.usdToHkd} HKD ({ratesData.lastUpdated})
          </div>
        </section>

        {/* Right: KPIs & Snowball Bar Chart */}
        <section className="flex flex-col gap-5 lg:col-span-7">
          {/* Hero Monthly Passive Income Banner */}
          <div className="rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
              {t.kpis.monthlyIncome} ({input.years} {t.charts.yearUnit})
            </div>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold tabular-nums sm:text-4xl">
                {fmtUsd(summary.finalMonthlyNetDividendUsd)} / mo
              </span>
              <span className="text-sm font-semibold text-emerald-100 tabular-nums">
                {fmtApproxHkd(summary.finalMonthlyNetDividendUsd)} / mo
              </span>
            </div>
            <div className="mt-2 text-xs text-emerald-100 tabular-nums">
              {t.kpis.annualIncome}: {fmtUsd(summary.finalAnnualNetDividendUsd)} (
              {fmtApproxHkd(summary.finalAnnualNetDividendUsd)})
            </div>
          </div>

          {/* 4 Secondary KPI Tiles */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.finalPortfolio}
              </div>
              <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                {fmtUsd(summary.finalPortfolioValueUsd)}
              </div>
              <div className="text-[11px] text-slate-400 tabular-nums">
                {fmtApproxHkd(summary.finalPortfolioValueUsd)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.totalContributed}
              </div>
              <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                {fmtUsd(summary.totalContributedUsd)}
              </div>
              <div className="text-[11px] text-slate-400 tabular-nums">
                {fmtApproxHkd(summary.totalContributedUsd)}
              </div>
            </div>

            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
              <div className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                {t.kpis.yieldOnCost}
              </div>
              <div className="mt-1 text-xl font-extrabold text-blue-700 tabular-nums dark:text-blue-300">
                {summary.yieldOnCostPct.toFixed(2)}%
              </div>
            </div>

            <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                {t.kpis.totalTaxPaid}
              </div>
              <div className="mt-1 text-xl font-extrabold text-rose-700 tabular-nums dark:text-rose-300">
                {fmtUsd(summary.totalTaxPaidUsd)}
              </div>
              <div className="text-[11px] text-rose-600/80 tabular-nums dark:text-rose-300/80">
                {fmtApproxHkd(summary.totalTaxPaidUsd)}
              </div>
            </div>
          </div>

          {/* Chart 1: Annual Net Dividend Snowball */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.charts.incomeTitle}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.charts.incomeSubtitle}
            </p>
            <div className="mt-4 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={summary.yearlyPoints.slice(1)}
                  margin={{ top: 10, right: 16, left: 10, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickFormatter={(v) => `${v}${t.charts.yearUnit}`}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    width={82}
                    tickFormatter={(v) => `USD $${v >= 1000 ? `${Math.round(v / 1000)}k` : v}`}
                  />
                  <Tooltip
                    labelFormatter={(v) => `${v} ${t.charts.yearUnit}`}
                    formatter={(val: number) => [
                      `${fmtUsd(val)} (${fmtApproxHkd(val)})`,
                      t.charts.annualNetDiv,
                    ]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="annualNetDividendUsd"
                    name={t.charts.annualNetDiv}
                    fill="#059669"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>

      {/* Chart 2: Portfolio Value vs Total Contributed */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {t.charts.portfolioTitle}
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.charts.portfolioSubtitle}
        </p>
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={summary.yearlyPoints}
              margin={{ top: 12, right: 20, left: 10, bottom: 8 }}
            >
              <defs>
                <linearGradient id="fireValFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11, fill: "#64748b" }}
                tickFormatter={(v) => `${v}${t.charts.yearUnit}`}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#64748b" }}
                width={86}
                tickFormatter={(v) => `USD $${Math.round(v / 1000)}k`}
              />
              <Tooltip
                labelFormatter={(v) => `${v} ${t.charts.yearUnit}`}
                formatter={(val: number) => `${fmtUsd(val)} (${fmtApproxHkd(val)})`}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <Area
                type="monotone"
                dataKey="portfolioValueUsd"
                name={t.charts.portfolioVal}
                stroke="#2563eb"
                strokeWidth={2.5}
                fill="url(#fireValFill)"
              />
              <Area
                type="monotone"
                dataKey="contributedUsd"
                name={t.charts.contributed}
                stroke="#64748b"
                strokeDasharray="5 5"
                strokeWidth={2}
                fill="none"
              />
            </AreaChart>
          </ResponsiveContainer>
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
