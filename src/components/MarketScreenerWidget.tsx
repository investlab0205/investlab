"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  Search,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Locale } from "@/config/site";
import ratesData from "@/data/rates.json";
import { ScreenerRow } from "@/lib/marketScreener";

const USD_TO_HKD = ratesData.usdToHkd || 7.8;

function fmtPrice(val: number, currency: "USD" | "HKD") {
  const prefix = currency === "USD" ? "USD $" : "HK$";
  return `${prefix}${val.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtHkdRef(val: number) {
  return `≈ HK$${(val * USD_TO_HKD).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

type SortKey =
  | "zScore"
  | "rsi14"
  | "drawdown52wPct"
  | "distFromMa200Pct"
  | "rSquared"
  | "annualizedSlopePct"
  | "volatility1yPct";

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
        <div className="flex items-center gap-4">
          <Link
            href={`/${locale}/rankings/`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400"
          >
            {isZh ? "8 大專題排行榜" : "8 Specialized Rankings"}
          </Link>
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
                  <div className="hidden sm:block">
                    <div className="text-slate-600 dark:text-slate-300">
                      {fmtPrice(r.currentPrice, r.currency)}
                    </div>
                    {r.currency === "USD" && (
                      <div className="text-[10px] text-slate-400">
                        {fmtHkdRef(r.currentPrice)}
                      </div>
                    )}
                  </div>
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
                  <div className="hidden sm:block">
                    <div className="text-slate-600 dark:text-slate-300">
                      {fmtPrice(r.currentPrice, r.currency)}
                    </div>
                    {r.currency === "USD" && (
                      <div className="text-[10px] text-slate-400">
                        {fmtHkdRef(r.currentPrice)}
                      </div>
                    )}
                  </div>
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
          ? `註：以上按 2 年對數線性回歸通道之 Z-Score 與常態分佈百分位排序（參考匯率 1 USD ≈ ${USD_TO_HKD} HKD），純屬客觀歷史統計，不構成任何投資建議。`
          : `Note: Ranked by 2-Year Log-Linear Regression Z-Score and normal percentile (Ref FX: 1 USD ≈ ${USD_TO_HKD} HKD). Objective statistical data only; not financial advice.`}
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
  const [sortBy, setSortBy] = useState<SortKey>("zScore");
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const sortOptions: { key: SortKey; label: string; defaultAsc: boolean }[] = [
    { key: "zScore", label: isZh ? "2年 Z-Score" : "2Y Z-Score", defaultAsc: true },
    { key: "rsi14", label: isZh ? "14日 RSI" : "14D RSI", defaultAsc: true },
    {
      key: "drawdown52wPct",
      label: isZh ? "52週回撤" : "52W Drawdown",
      defaultAsc: true,
    },
    {
      key: "distFromMa200Pct",
      label: isZh ? "距 200天線" : "Dist. 200D MA",
      defaultAsc: true,
    },
    { key: "rSquared", label: "R²", defaultAsc: false },
    {
      key: "annualizedSlopePct",
      label: isZh ? "年化斜率" : "Slope / yr",
      defaultAsc: false,
    },
    {
      key: "volatility1yPct",
      label: isZh ? "1年波幅" : "1Y Volatility",
      defaultAsc: true,
    },
  ];

  const handleSortClick = (key: SortKey) => {
    if (sortBy === key) {
      setSortAsc((prev) => !prev);
    } else {
      const opt = sortOptions.find((o) => o.key === key);
      setSortBy(key);
      setSortAsc(opt ? opt.defaultAsc : true);
    }
  };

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
    return [...base].sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      // Push nulls to the bottom regardless of sort direction
      if (av === null && bv === null) return a.symbol.localeCompare(b.symbol);
      if (av === null) return 1;
      if (bv === null) return -1;
      return sortAsc ? av - bv : bv - av;
    });
  }, [rows, marketFilter, searchQuery, sortBy, sortAsc]);

  const renderSortIcon = (key: SortKey) => {
    if (sortBy !== key) {
      return <ArrowUpDown className="h-3 w-3 opacity-40" />;
    }
    return sortAsc ? (
      <ArrowUp className="h-3 w-3 text-blue-600 dark:text-blue-400" />
    ) : (
      <ArrowDown className="h-3 w-3 text-blue-600 dark:text-blue-400" />
    );
  };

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
              placeholder={
                isZh ? "搜尋股票代號或名稱..." : "Search ticker or name..."
              }
              className="w-44 bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="screener-sort-select">
            {isZh ? "排序指標" : "Sort metric"}
          </label>
          <select
            id="screener-sort-select"
            value={sortBy}
            onChange={(e) => {
              const key = e.target.value as SortKey;
              const opt = sortOptions.find((o) => o.key === key);
              setSortBy(key);
              setSortAsc(opt ? opt.defaultAsc : true);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {sortOptions.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {isZh ? `指標：${opt.label}` : `Sort: ${opt.label}`}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setSortAsc((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {sortAsc ? (
              <ArrowUp className="h-3.5 w-3.5" />
            ) : (
              <ArrowDown className="h-3.5 w-3.5" />
            )}
            {sortAsc
              ? isZh
                ? "由低 → 高"
                : "Low → High"
              : isZh
              ? "由高 → 低"
              : "High → Low"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th className="px-5 py-3.5">{isZh ? "標的" : "Ticker"}</th>
              <th className="px-3 py-3.5 text-right">
                {isZh ? "最新收市" : "Close"}
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("zScore")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {isZh ? "百分位 / Z-Score" : "Pct / Z-Score"}
                  {renderSortIcon("zScore")}
                </button>
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("rsi14")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {isZh ? "14日 RSI" : "14D RSI"}
                  {renderSortIcon("rsi14")}
                </button>
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("drawdown52wPct")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {isZh ? "52週回撤" : "52W DD"}
                  {renderSortIcon("drawdown52wPct")}
                </button>
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("distFromMa200Pct")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {isZh ? "距 200天線" : "vs 200D MA"}
                  {renderSortIcon("distFromMa200Pct")}
                </button>
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("rSquared")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  R²
                  {renderSortIcon("rSquared")}
                </button>
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("annualizedSlopePct")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {isZh ? "年化斜率" : "Slope / yr"}
                  {renderSortIcon("annualizedSlopePct")}
                </button>
              </th>
              <th className="px-3 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSortClick("volatility1yPct")}
                  className="ml-auto inline-flex items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {isZh ? "1年波幅" : "1Y Vol"}
                  {renderSortIcon("volatility1yPct")}
                </button>
              </th>
              <th className="px-5 py-3.5 text-right">
                {isZh ? "詳細圖表" : "Chart"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((r) => (
              <tr
                key={r.symbol}
                className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              >
                <td className="px-5 py-3.5">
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
                <td className="px-3 py-3.5 text-right font-semibold tabular-nums text-slate-900 dark:text-white">
                  <div>{fmtPrice(r.currentPrice, r.currency)}</div>
                  {r.currency === "USD" ? (
                    <div className="text-[10px] font-normal text-slate-400">
                      {fmtHkdRef(r.currentPrice)}
                    </div>
                  ) : (
                    <div className="text-[10px] font-normal text-slate-400">
                      {r.lastDate}
                    </div>
                  )}
                </td>
                <td className="px-3 py-3.5 text-right tabular-nums">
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
                <td className="px-3 py-3.5 text-right text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                  {r.rsi14 !== null ? (
                    <span
                      className={
                        r.rsi14 <= 30
                          ? "font-bold text-emerald-600 dark:text-emerald-400"
                          : r.rsi14 >= 70
                          ? "font-bold text-rose-600 dark:text-rose-400"
                          : ""
                      }
                    >
                      {r.rsi14.toFixed(1)}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-3 py-3.5 text-right text-xs font-medium tabular-nums text-slate-700 dark:text-slate-300">
                  {r.drawdown52wPct.toFixed(1)}%
                </td>
                <td
                  className={`px-3 py-3.5 text-right text-xs font-semibold tabular-nums ${
                    r.distFromMa200Pct !== null && r.distFromMa200Pct < 0
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  {r.distFromMa200Pct !== null
                    ? `${r.distFromMa200Pct > 0 ? "+" : ""}${r.distFromMa200Pct.toFixed(1)}%`
                    : "—"}
                </td>
                <td className="px-3 py-3.5 text-right text-xs tabular-nums text-slate-700 dark:text-slate-300">
                  {r.rSquared.toFixed(2)}
                </td>
                <td
                  className={`px-3 py-3.5 text-right text-xs font-semibold tabular-nums ${
                    r.annualizedSlopePct >= 0
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {r.annualizedSlopePct > 0 ? "+" : ""}
                  {r.annualizedSlopePct.toFixed(1)}%
                </td>
                <td className="px-3 py-3.5 text-right text-xs tabular-nums text-slate-700 dark:text-slate-300">
                  {r.volatility1yPct !== null
                    ? `${r.volatility1yPct.toFixed(1)}%`
                    : "—"}
                </td>
                <td className="px-5 py-3.5 text-right">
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
