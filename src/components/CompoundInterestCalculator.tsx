"use client";

import { useMemo, useState } from "react";
import { HelpCircle, Sparkles } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import {
  calculateCompoundInterest,
  CompoundFreq,
  CompoundInput,
  ContributionFreq,
} from "@/lib/compoundCalculator";
import { getDict } from "@/lib/i18n";

export function CompoundInterestCalculator({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.compoundCalc;

  const [currency, setCurrency] = useState<"USD" | "HKD">("USD");
  const [input, setInput] = useState<CompoundInput>({
    initialPrincipal: 10000,
    contributionAmount: 1000,
    contributionFreq: "monthly",
    annualReturnPct: 9.5,
    compoundFreq: "monthly",
    years: 20,
    inflationPct: 2.5,
  });

  const summary = useMemo(() => calculateCompoundInterest(input), [input]);

  const fmtMoney = (n: number) => {
    const prefix = currency === "USD" ? "USD $" : "HK$";
    return `${prefix}${Math.round(n).toLocaleString("en-US")}`;
  };

  const fmtApproxHkd = (usd: number) => {
    const hkd = Math.round(usd * ratesData.usdToHkd);
    return `≈ HK$${hkd.toLocaleString("en-US")}`;
  };

  const applyPreset = (key: "sp500" | "retire30" | "conservative") => {
    if (key === "sp500") {
      setInput((prev) => ({
        ...prev,
        initialPrincipal: 10000,
        contributionAmount: 1000,
        contributionFreq: "monthly",
        annualReturnPct: 10,
        years: 20,
        inflationPct: 2.5,
      }));
    } else if (key === "retire30") {
      setInput((prev) => ({
        ...prev,
        initialPrincipal: 20000,
        contributionAmount: 1200,
        contributionFreq: "monthly",
        annualReturnPct: 8,
        years: 30,
        inflationPct: 2.5,
      }));
    } else {
      setInput((prev) => ({
        ...prev,
        initialPrincipal: 50000,
        contributionAmount: 800,
        contributionFreq: "monthly",
        annualReturnPct: 5,
        years: 15,
        inflationPct: 2.5,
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

      {/* Quick Presets + Currency Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            {t.presetsLabel}
          </span>
          {(
            [
              ["sp500", t.presets.sp500],
              ["retire30", t.presets.retire30],
              ["conservative", t.presets.conservative],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.currencyLabel}:
          </span>
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {(["USD", "HKD"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                  currency === c
                    ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Inputs + Hero KPIs */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.initial} ({currency})
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1.5 text-xs font-semibold text-slate-400">
                  {currency === "USD" ? "USD $" : "HK$"}
                </span>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={input.initialPrincipal}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      initialPrincipal: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.contribution} ({currency})
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <span className="mr-1 text-[11px] font-semibold text-slate-400">
                  {currency === "USD" ? "USD $" : "HK$"}
                </span>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={input.contributionAmount}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      contributionAmount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.contribFreq}
              </label>
              <select
                value={input.contributionFreq}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    contributionFreq: e.target.value as ContributionFreq,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="monthly">{t.inputs.monthly}</option>
                <option value="weekly">{t.inputs.weekly}</option>
                <option value="annually">{t.inputs.annually}</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.annualReturn}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={-10}
                  max={30}
                  step={0.5}
                  value={input.annualReturnPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      annualReturnPct: Number(e.target.value) || 0,
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.compoundFreq}
              </label>
              <select
                value={input.compoundFreq}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    compoundFreq: e.target.value as CompoundFreq,
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="monthly">{t.inputs.monthly}</option>
                <option value="daily">{t.inputs.daily}</option>
                <option value="annually">{t.inputs.annually}</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.years}
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={input.years}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    years: Math.min(50, Math.max(1, Math.floor(Number(e.target.value) || 1))),
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.inputs.inflation}
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                <input
                  type="number"
                  min={0}
                  max={15}
                  step={0.1}
                  value={input.inflationPct}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      inflationPct: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                />
                <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
              </div>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3 text-right text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            1 USD ≈ {ratesData.usdToHkd} HKD ({ratesData.lastUpdated})
          </div>
        </section>

        {/* Right: Hero KPIs */}
        <section className="flex flex-col gap-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-blue-500/40 bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                {t.kpis.nominalFinal} ({input.years} {t.chart.yearUnit})
              </div>
              <div className="mt-1.5 text-3xl font-extrabold tabular-nums">
                {fmtMoney(summary.finalNominalBalance)}
              </div>
              {currency === "USD" && (
                <div className="mt-1 text-xs font-semibold text-blue-100 tabular-nums">
                  {fmtApproxHkd(summary.finalNominalBalance)}
                </div>
              )}
            </div>

            <div className="rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-600 to-teal-600 p-6 text-white shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
                {t.kpis.realFinal}
              </div>
              <div className="mt-1.5 text-3xl font-extrabold tabular-nums">
                {fmtMoney(summary.finalRealBalance)}
              </div>
              {currency === "USD" && (
                <div className="mt-1 text-xs font-semibold text-emerald-100 tabular-nums">
                  {fmtApproxHkd(summary.finalRealBalance)}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.totalContributed}
              </div>
              <div className="mt-1 text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {fmtMoney(summary.totalContributed)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.totalInterest}
              </div>
              <div
                className={`mt-1 text-lg font-extrabold tabular-nums ${
                  summary.totalInterest >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {summary.totalInterest >= 0
                  ? `+${fmtMoney(summary.totalInterest)}`
                  : `-${fmtMoney(Math.abs(summary.totalInterest))}`}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.interestShare}
              </div>
              <div className="mt-1 text-lg font-extrabold text-blue-700 tabular-nums dark:text-blue-400">
                {summary.interestSharePct.toFixed(1)}%
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.chart.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.chart.subtitle}
            </p>
            <div className="mt-5 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={summary.yearlyPoints}
                  margin={{ top: 10, right: 16, left: 12, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="nomFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    tickFormatter={(v) => `${v}${t.chart.yearUnit}`}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    width={88}
                    tickFormatter={(v) =>
                      `${currency === "USD" ? "USD $" : "HK$"}${Math.round(v / 1000)}k`
                    }
                  />
                  <Tooltip
                    labelFormatter={(v) => `${v} ${t.chart.yearUnit}`}
                    formatter={(val: number) => fmtMoney(val)}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                  <Area
                    type="monotone"
                    dataKey="nominalBalance"
                    name={t.chart.nominal}
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    fill="url(#nomFill)"
                  />
                  <Area
                    type="monotone"
                    dataKey="realBalance"
                    name={t.chart.real}
                    stroke="#059669"
                    strokeWidth={2.2}
                    fill="none"
                  />
                  <Area
                    type="monotone"
                    dataKey="totalContributed"
                    name={t.chart.principal}
                    stroke="#64748b"
                    strokeDasharray="5 5"
                    strokeWidth={1.8}
                    fill="none"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>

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
