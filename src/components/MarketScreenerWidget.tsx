"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpDown, Search, TrendingDown, TrendingUp } from "lucide-react";
import { Locale } from "@/config/site";
import { ScreenerRow } from "@/lib/marketScreener";

function fmtPrice(val: number, currency: "USD" | "HKD") {
  const prefix = currency === "USD" ? "USD $" : "HK$";
  return `${prefix}${val.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function TopMoversWidget({
  locale,
  latestDate,
  totalCount,
  lowestTop5,
  highestTop5,
}: {
  locale: Locale;
  latestDate: string;
  totalCount: number;
  lowestTop5: ScreenerRow[];
  highestTop5: ScreenerRow[];
}) {
  const isZh = locale === "zh-hk";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {isZh
              ? `每日自動更新 · 數據截至 ${latestDate} 收市`
              : `Updated Daily · Data as of ${latestDate}`}
          </span>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isZh
              ? `今日港美股回歸偏離榜（涵蓋全部恒指成份股及美股共 ${totalCount} 隻）`
              : `Daily Regression Z-Score Leaders (${totalCount} HSI & US Stocks)`}
          </h2>
        </div>
        <Link
          href={`/${locale}/screener/`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          {isZh
            ? `查看全部 ${totalCount} 隻完整掃描表`
            : `View Full ${totalCount}-Ticker Screener`}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {/* Lowest Percentile Top 5 */}
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            <TrendingDown className="h-4 w-4" />
            {isZh
              ? "統計百分位最偏低 Top 5（低於中軸）"
              : "Lowest Statistical Percentile Top 5"}
          </div>
          <div className="mt-3 divide-y divide-emerald-200/50 dark:divide-emerald-900/40">
            {lowestTop5.map((r) => (
              <Link
                key={r.symbol}
                href={`/${locale}/regression/${r.slug}/`}
                className="flex items-center justify-between py-2.5 text-xs transition hover:opacity-80"
              >
                <div>
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {r.symbol}
                  </span>
                  <span className="ml-2 text-slate-500 dark:text-slate-400">
                    {r.name[locale].replace(` (${r.symbol})`, "")}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-right tabular-nums">
                  <span className="hidden text-slate-500 sm:inline dark:text-slate-400">
                    {fmtPrice(r.currentPrice, r.currency)}
                  </span>
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
                    {r.percentilePct.toFixed(1)}% ({r.zScore > 0 ? "+" : ""}
                    {r.zScore.toFixed(2)}σ)
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Highest Percentile Top 5 */}
        <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
            <TrendingUp className="h-4 w-4" />
            {isZh
              ? "統計百分位最偏高 Top 5（高於中軸）"
              : "Highest Statistical Percentile Top 5"}
          </div>
          <div className="mt-3 divide-y divide-rose-200/50 dark:divide-rose-900/40">
            {highestTop5.map((r) => (
              <Link
                key={r.symbol}
                href={`/${locale}/regression/${r.slug}/`}
                className="flex items-center justify-between py-2.5 text-xs transition hover:opacity-80"
              >
                <div>
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {r.symbol}
                  </span>
                  <span className="ml-2 text-slate-500 dark:text-slate-400">
                    {r.name[locale].replace(` (${r.symbol})`, "")}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-right tabular-nums">
                  <span className="hidden text-slate-500 sm:inline dark:text-slate-400">
                    {fmtPrice(r.currentPrice, r.currency)}
                  </span>
                  <span className="rounded-md bg-rose-100 px-2 py-0.5 font-bold text-rose-800 dark:bg-rose-900/60 dark:text-rose-300">
                    {r.percentilePct.toFixed(1)}% ({r.zScore > 0 ? "+" : ""}
                    {r.zScore.toFixed(2)}σ)
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 text-[11px] text-slate-400 dark:text-slate-500">
        {isZh
          ? "註：以上按 2 年對數線性回歸通道之 Z-Score 與常態分佈百分位排序，純屬客觀歷史統計，不構成任何投資建議。"
          : "Note: Ranked by 2-Year Log-Linear Regression Z-Score and normal percentile. Objective statistical data only; not financial advice."}
      </p>
    </section>
  );
}

export function FullMarketScreenerTable({
  locale,
  rows,
}: {
  locale: Locale;
  rows: ScreenerRow[];
}) {
  const isZh = locale === "zh-hk";
  const [marketFilter, setMarketFilter] = useState<"ALL" | "US" | "HK">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = rows.filter((r) => {
      if (marketFilter !== "ALL" && r.market !== marketFilter) return false;
      if (!q) return true;
      return (
        r.symbol.toLowerCase().includes(q) ||
        r.name["zh-hk"].toLowerCase().includes(q) ||
        r.name.en.toLowerCase().includes(q)
      );
    });
    return [...base].sort((a, b) =>
      sortAsc ? a.zScore - b.zScore : b.zScore - a.zScore
    );
  }, [rows, marketFilter, searchQuery, sortAsc]);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {(
              [
                ["ALL", isZh ? `全部 (${rows.length})` : `All (${rows.length})`],
                ["HK", isZh ? "恒指 / 港股" : "HSI / HK"],
                ["US", isZh ? "美股 (US)" : "US"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMarketFilter(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                  marketFilter === key
                    ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
            <Search className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isZh ? "搜尋股票代號或名稱..." : "Search ticker or name..."}
              className="w-44 bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSortAsc((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          {sortAsc
            ? isZh
              ? "排序：由最偏低 → 最偏高"
              : "Sort: Lowest → Highest Z-Score"
            : isZh
            ? "排序：由最偏高 → 最偏低"
            : "Sort: Highest → Lowest Z-Score"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-6 py-3.5">{isZh ? "標的" : "Ticker"}</th>
              <th className="px-4 py-3.5 text-right">{isZh ? "最新收市" : "Close"}</th>
              <th className="px-4 py-3.5 text-right">{isZh ? "2年中軸價" : "2Y Mean"}</th>
              <th className="px-4 py-3.5 text-right">{isZh ? "百分位 / Z-Score" : "Percentile / Z"}</th>
              <th className="px-4 py-3.5 text-right">{isZh ? "距中軸空間" : "To Mean"}</th>
              <th className="px-4 py-3.5 text-right">R²</th>
              <th className="px-4 py-3.5 text-right">{isZh ? "年化斜率" : "Slope / yr"}</th>
              <th className="px-6 py-3.5 text-right">{isZh ? "詳細圖表" : "Chart"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((r) => (
              <tr
                key={r.symbol}
                className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              >
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {r.symbol}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        r.market === "HK"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {r.market}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {r.name[locale].replace(` (${r.symbol})`, "")}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-slate-900 dark:text-white">
                  {fmtPrice(r.currentPrice, r.currency)}
                  <div className="text-[10px] font-normal text-slate-400">
                    {r.lastDate}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums text-slate-600 dark:text-slate-300">
                  {fmtPrice(r.currentMean, r.currency)}
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                      r.zScore <= -1
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300"
                        : r.zScore >= 1
                        ? "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {r.percentilePct.toFixed(1)}% ({r.zScore > 0 ? "+" : ""}
                    {r.zScore.toFixed(2)}σ)
                  </span>
                </td>
                <td
                  className={`px-4 py-3.5 text-right font-bold tabular-nums ${
                    r.reversionToMeanPct >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {r.reversionToMeanPct > 0 ? "+" : ""}
                  {r.reversionToMeanPct.toFixed(1)}%
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums text-slate-700 dark:text-slate-300">
                  {r.rSquared.toFixed(2)}
                </td>
                <td
                  className={`px-4 py-3.5 text-right font-semibold tabular-nums ${
                    r.annualizedSlopePct >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {r.annualizedSlopePct > 0 ? "+" : ""}
                  {r.annualizedSlopePct.toFixed(1)}%
                </td>
                <td className="px-6 py-3.5 text-right">
                  <Link
                    href={`/${locale}/regression/${r.slug}/`}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                  >
                    {isZh ? "看通道" : "Analyze"}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
