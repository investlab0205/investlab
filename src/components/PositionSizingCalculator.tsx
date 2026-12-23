"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  HelpCircle,
  Plus,
  Scale,
  ShieldCheck,
  Target,
  Trash2,
} from "lucide-react";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import { getDict } from "@/lib/i18n";
import {
  calculateAverageDown,
  calculateKellyCriterion,
  calculatePositionSize,
  solveTargetAveragePrice,
  Tranche,
} from "@/lib/positionCalculator";

type ToolTab = "average" | "sizing" | "kelly";

export function PositionSizingCalculator({
  locale,
  initialTab = "average",
}: {
  locale: Locale;
  initialTab?: ToolTab;
}) {
  const dict = getDict(locale);
  const t = dict.positionCalc;

  const [tab, setTab] = useState<ToolTab>(initialTab);
  const [currency, setCurrency] = useState<"USD" | "HKD">("USD");

  // Tab 1: Average Down state
  const [tranches, setTranches] = useState<Tranche[]>([
    { id: "1", shares: 50, price: 150 },
    { id: "2", shares: 50, price: 120 },
  ]);
  const [currentPrice, setCurrentPrice] = useState<number>(120);
  const [targetAvgPrice, setTargetAvgPrice] = useState<number>(130);

  // Tab 2: Stop-Loss Position Sizing state
  const [accountSize, setAccountSize] = useState<number>(50000);
  const [riskPct, setRiskPct] = useState<number>(2);
  const [entryPrice, setEntryPrice] = useState<number>(120);
  const [stopLossPrice, setStopLossPrice] = useState<number>(112);
  const [targetPrice, setTargetPrice] = useState<number>(140);

  // Tab 3: Kelly Criterion state
  const [winRatePct, setWinRatePct] = useState<number>(55);
  const [winLossRatio, setWinLossRatio] = useState<number>(1.8);

  const fmtMoney = (n: number) => {
    const prefix = currency === "USD" ? "USD $" : "HK$";
    return `${prefix}${n.toLocaleString("en-US", {
      minimumFractionDigits: Math.abs(n) < 1000 ? 2 : 0,
      maximumFractionDigits: 2,
    })}`;
  };

  const fmtApproxHkd = (usd: number) => {
    const hkd = usd * ratesData.usdToHkd;
    return `≈ HK$${hkd.toLocaleString("en-US", {
      minimumFractionDigits: hkd < 1000 ? 2 : 0,
      maximumFractionDigits: hkd < 1000 ? 2 : 0,
    })}`;
  };

  const avgResult = useMemo(
    () => calculateAverageDown(tranches, currentPrice),
    [tranches, currentPrice]
  );

  const solverResult = useMemo(
    () =>
      solveTargetAveragePrice(
        avgResult.totalShares,
        avgResult.averagePrice,
        currentPrice,
        targetAvgPrice
      ),
    [avgResult.totalShares, avgResult.averagePrice, currentPrice, targetAvgPrice]
  );

  const sizingResult = useMemo(
    () =>
      calculatePositionSize({
        accountSize,
        riskPct,
        entryPrice,
        stopLossPrice,
        targetPrice,
      }),
    [accountSize, riskPct, entryPrice, stopLossPrice, targetPrice]
  );

  const kellyResult = useMemo(
    () => calculateKellyCriterion(winRatePct, winLossRatio),
    [winRatePct, winLossRatio]
  );

  const addTranche = () => {
    setTranches((prev) => [
      ...prev,
      { id: String(Date.now()), shares: 25, price: currentPrice || 100 },
    ]);
  };

  const updateTranche = (id: string, field: "shares" | "price", value: number) => {
    setTranches((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: Math.max(0, value) } : item
      )
    );
  };

  const removeTranche = (id: string) => {
    setTranches((prev) => (prev.length > 1 ? prev.filter((i) => i.id !== id) : prev));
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

      {/* Top Controls: 3 Tabs + Currency Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          {(
            [
              ["average", t.tabs.average],
              ["sizing", t.tabs.sizing],
              ["kelly", t.tabs.kelly],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
                tab === key
                  ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab !== "kelly" && (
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
        )}
      </div>

      {/* TAB 1: AVERAGE DOWN & REVERSE SOLVER */}
      {tab === "average" && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Tranches Input */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.average.tranchesTitle}
                </h2>
                <button
                  type="button"
                  onClick={addTranche}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.average.addTranche.replace("+ ", "")}
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {tranches.map((tr, idx) => (
                  <div
                    key={tr.id}
                    className="grid grid-cols-12 items-end gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="col-span-12 text-xs font-bold text-slate-500 sm:col-span-2 dark:text-slate-400">
                      {t.average.trancheLabel.replace("{n}", String(idx + 1))}
                    </div>
                    <div className="col-span-5 sm:col-span-4">
                      <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {t.average.shares}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={tr.shares}
                        onChange={(e) =>
                          updateTranche(tr.id, "shares", Number(e.target.value) || 0)
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="col-span-5 sm:col-span-5">
                      <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {t.average.buyPrice} ({currency})
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={0.5}
                        value={tr.price}
                        onChange={(e) =>
                          updateTranche(tr.id, "price", Number(e.target.value) || 0)
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="col-span-2 flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeTranche(tr.id)}
                        disabled={tranches.length <= 1}
                        aria-label="Remove tranche"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30 dark:hover:bg-rose-950/50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.average.currentPrice} ({currency})
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
                  <span className="mr-1.5 text-xs font-semibold text-slate-400">
                    {currency === "USD" ? "USD $" : "HK$"}
                  </span>
                  <input
                    type="number"
                    min={0.01}
                    step={0.5}
                    value={currentPrice}
                    onChange={(e) =>
                      setCurrentPrice(Math.max(0.01, Number(e.target.value) || 0))
                    }
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                </div>
              </div>
            </section>

            {/* Summary KPIs */}
            <section className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-2xl border-2 border-blue-500/40 bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                  {t.average.newAvg}
                </div>
                <div className="mt-1.5 text-3xl font-extrabold tabular-nums">
                  {fmtMoney(avgResult.averagePrice)}
                </div>
                {currency === "USD" && (
                  <div className="mt-0.5 text-xs font-semibold text-blue-100 tabular-nums">
                    {fmtApproxHkd(avgResult.averagePrice)}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.average.totalShares}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                    {avgResult.totalShares.toLocaleString("en-US")}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.average.totalCost}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                    {fmtMoney(avgResult.totalCost)}
                  </div>
                  {currency === "USD" && (
                    <div className="text-[11px] text-slate-400 tabular-nums">
                      {fmtApproxHkd(avgResult.totalCost)}
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.average.breakevenGain}
                </div>
                <div
                  className={`mt-1 text-lg font-extrabold tabular-nums ${
                    avgResult.breakevenGainPct <= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400"
                  }`}
                >
                  {avgResult.breakevenGainPct <= 0
                    ? t.average.alreadyProfit
                    : `+${avgResult.breakevenGainPct.toFixed(2)}%`}
                </div>
              </div>
            </section>
          </div>

          {/* Reverse Target Average Price Solver */}
          <section className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.average.solverTitle}
              </h3>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.average.targetAvg} ({currency})
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:border-emerald-500 dark:border-slate-700 dark:bg-slate-900">
                  <span className="mr-1 text-xs font-semibold text-slate-400">
                    {currency === "USD" ? "USD $" : "HK$"}
                  </span>
                  <input
                    type="number"
                    min={0.01}
                    step={0.5}
                    value={targetAvgPrice}
                    onChange={(e) =>
                      setTargetAvgPrice(Math.max(0.01, Number(e.target.value) || 0))
                    }
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                </div>
              </div>

              {solverResult.achievable ? (
                <>
                  <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {t.average.solverNeedShares}
                    </div>
                    <div className="mt-1 text-xl font-extrabold text-emerald-700 tabular-nums dark:text-emerald-400">
                      +{solverResult.additionalSharesNeeded.toLocaleString("en-US")}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {t.average.solverNeedCapital}
                    </div>
                    <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                      {fmtMoney(solverResult.additionalCapitalNeeded)}
                    </div>
                    {currency === "USD" && (
                      <div className="text-[11px] text-slate-400 tabular-nums">
                        {fmtApproxHkd(solverResult.additionalCapitalNeeded)}
                      </div>
                    )}
                  </div>
                  <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {t.average.solverNewTotal}
                    </div>
                    <div className="mt-1 text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                      {solverResult.newTotalShares.toLocaleString("en-US")}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center rounded-xl bg-white/80 p-4 text-xs text-slate-600 sm:col-span-3 dark:bg-slate-900/70 dark:text-slate-300">
                  {t.average.solverInvalid}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: STOP-LOSS POSITION SIZING */}
      {tab === "sizing" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.sizing.accountSize} ({currency})
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                  <span className="mr-1.5 text-xs font-semibold text-slate-400">
                    {currency === "USD" ? "USD $" : "HK$"}
                  </span>
                  <input
                    type="number"
                    min={100}
                    step={1000}
                    value={accountSize}
                    onChange={(e) => setAccountSize(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.sizing.riskPct}
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                  <input
                    type="number"
                    min={0.1}
                    max={25}
                    step={0.25}
                    value={riskPct}
                    onChange={(e) => setRiskPct(Math.max(0.1, Number(e.target.value) || 0))}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                  <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.sizing.entryPrice} ({currency})
                </label>
                <input
                  type="number"
                  min={0.01}
                  step={0.5}
                  value={entryPrice}
                  onChange={(e) => setEntryPrice(Math.max(0.01, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.sizing.stopLossPrice} ({currency})
                </label>
                <input
                  type="number"
                  min={0.01}
                  step={0.5}
                  value={stopLossPrice}
                  onChange={(e) => setStopLossPrice(Math.max(0.01, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.sizing.targetPrice} ({currency})
                </label>
                <input
                  type="number"
                  min={0.01}
                  step={0.5}
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Math.max(0.01, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 outline-none tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-100">
                <ShieldCheck className="h-4 w-4" />
                {t.sizing.recShares}
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                <span className="text-4xl font-extrabold tabular-nums">
                  {sizingResult.recommendedShares.toLocaleString("en-US")}
                </span>
                <span className="text-sm font-semibold text-emerald-100">
                  ({t.sizing.positionCost}: {fmtMoney(sizingResult.positionCost)} ·{" "}
                  {sizingResult.portfolioAllocationPct}%)
                </span>
              </div>
              {currency === "USD" && (
                <div className="mt-1 text-xs text-emerald-100 tabular-nums">
                  {fmtApproxHkd(sizingResult.positionCost)}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/30">
                <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                  {t.sizing.maxRisk}
                </div>
                <div className="mt-1 text-lg font-extrabold text-rose-700 tabular-nums dark:text-rose-300">
                  -{fmtMoney(sizingResult.riskAmount)}
                </div>
                {currency === "USD" && (
                  <div className="text-[11px] text-rose-600/80 tabular-nums dark:text-rose-300/80">
                    {fmtApproxHkd(sizingResult.riskAmount)}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {t.sizing.potentialProfit}
                </div>
                <div className="mt-1 text-lg font-extrabold text-emerald-700 tabular-nums dark:text-emerald-300">
                  +{fmtMoney(sizingResult.potentialProfit)}
                </div>
                {currency === "USD" && (
                  <div className="text-[11px] text-emerald-600/80 tabular-nums dark:text-emerald-300/80">
                    {fmtApproxHkd(sizingResult.potentialProfit)}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
                <div className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                  {t.sizing.rrRatio}
                </div>
                <div className="mt-1 text-xl font-extrabold text-blue-700 tabular-nums dark:text-blue-300">
                  1 : {sizingResult.riskRewardRatio.toFixed(2)}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: KELLY CRITERION */}
      {tab === "kelly" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.kelly.winRate}
                </label>
                <div className="mt-1.5 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                  <input
                    type="number"
                    min={1}
                    max={99}
                    step={1}
                    value={winRatePct}
                    onChange={(e) => setWinRatePct(Math.min(99, Math.max(1, Number(e.target.value) || 0)))}
                    className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none tabular-nums dark:text-white"
                  />
                  <span className="ml-1 text-xs font-semibold text-slate-400">%</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t.kelly.winLossRatio}
                </label>
                <input
                  type="number"
                  min={0.1}
                  max={20}
                  step={0.1}
                  value={winLossRatio}
                  onChange={(e) => setWinLossRatio(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-900 outline-none tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                {t.kelly.tip}
              </p>
            </div>
          </section>

          <section className="flex flex-col justify-center gap-4 lg:col-span-7">
            {!kellyResult.positiveExpectancy ? (
              <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm font-semibold text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span>{t.kelly.negativeWarn}</span>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/70 p-5 dark:border-emerald-500/40 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <Scale className="h-4 w-4" />
                    {t.kelly.halfKelly}
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-emerald-700 tabular-nums dark:text-emerald-300">
                    {kellyResult.halfKellyPct.toFixed(1)}%
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.kelly.quarterKelly}
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                    {kellyResult.quarterKellyPct.toFixed(1)}%
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.kelly.fullKelly}
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-blue-700 tabular-nums dark:text-blue-400">
                    {kellyResult.fullKellyPct.toFixed(1)}%
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Cross-Link to Regression Channel */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-5 dark:border-blue-900/50 dark:bg-blue-950/30">
        <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {locale === "zh-hk"
            ? "準備分批加碼前，先用 10 年回歸通道確認股票是否處於統計低位區？"
            : "Before averaging down, check where the stock sits in its 10-year regression channel:"}
        </div>
        <Link
          href={`/${locale}/tools/regression-channel/`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
          {dict.nav.regressionTool}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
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
