import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  TrendingDown,
  TrendingUp,
  Shield,
  Activity,
} from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import ratesData from "@/data/rates.json";
import { formatPrimaryMetricValue, stockRankings } from "@/data/rankings";
import { getMarketScreenerSnapshot, getRankedRows } from "@/lib/marketScreener";

const USD_TO_HKD = ratesData.usdToHkd || 7.8;

function formatPriceShort(value: number, currency: "USD" | "HKD"): string {
  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return currency === "HKD" ? `HK$${formatted}` : `USD $${formatted}`;
}

function formatHkdApprox(value: number): string {
  return `≈ HK$${(value * USD_TO_HKD).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const snapshot = getMarketScreenerSnapshot(504);

  const title = isZh
    ? `每日港美股量化排行榜（${snapshot.rows.length} 隻恒指與美股自動更新）| ${siteConfig.name}`
    : `Daily Quantitative Stock Rankings (${snapshot.rows.length} HK & US Tickers) | ${siteConfig.name}`;
  const description = isZh
    ? `數據截至 ${snapshot.latestDate}：收錄 ${stockRankings.length} 大每日自動更新港美股量化榜單，涵蓋 2 年回歸 Z-Score 超賣榜、恒指與美股超賣榜、14 日 Wilder RSI 超賣／超買榜、52 週新高／新低／回撤、200 天均線正負乖離、50/200 天線黃金交叉乖離、R² 上升趨勢、近 1 年升跌幅及最高／最低年化波幅。`
    : `Updated ${snapshot.latestDate}: ${stockRankings.length} daily quantitative rankings across ${snapshot.rows.length} HK & US stocks—covering 2Y Z-Score, HSI & US oversold screens, 14-day Wilder RSI oversold & overbought, 52-week high/low & drawdown, 200-day SMA, MA50/MA200 Golden Cross spread, R² uptrend, 1-year returns, and volatility.`;

  const canonicalUrl = `${siteConfig.url}/${typedLocale}/rankings/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/rankings/`,
        en: `${siteConfig.url}/en/rankings/`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: "website",
    },
  };
}

function getToneClasses(
  tone: "emerald" | "blue" | "amber" | "indigo" | "rose"
) {
  switch (tone) {
    case "emerald":
      return {
        badge:
          "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900/60",
        pill: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300",
        Icon: TrendingDown,
      };
    case "amber":
      return {
        badge:
          "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900/60",
        pill: "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300",
        Icon: Activity,
      };
    case "indigo":
      return {
        badge:
          "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-900/60",
        pill: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-300",
        Icon: BarChart2,
      };
    case "rose":
      return {
        badge:
          "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-900/60",
        pill: "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300",
        Icon: TrendingUp,
      };
    default:
      return {
        badge:
          "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-900/60",
        pill: "bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300",
        Icon: Shield,
      };
  }
}

export default async function StockRankingsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const snapshot = getMarketScreenerSnapshot(504);

  const hkCount = snapshot.rows.filter((r) => r.market === "HK").length;
  const usCount = snapshot.rows.filter((r) => r.market === "US").length;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: siteConfig.name,
        item: `${siteConfig.url}/${typedLocale}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isZh ? "每日量化排行榜" : "Daily Quantitative Rankings",
        item: `${siteConfig.url}/${typedLocale}/rankings/`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isZh
      ? "InvestLab 每日港美股量化排行榜"
      : "InvestLab Daily Quantitative Stock Rankings",
    numberOfItems: stockRankings.length,
    itemListElement: stockRankings.map((ranking, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: ranking.h1[typedLocale],
      url: `${siteConfig.url}/${typedLocale}/rankings/${ranking.slug}/`,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {isZh
              ? `每日收市自動更新 · 截至 ${snapshot.latestDate} · 共 ${snapshot.rows.length} 隻標的`
              : `Auto-Updated Daily · Data as of ${snapshot.latestDate} · ${snapshot.rows.length} Tickers`}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {isZh
              ? "每日港美股量化統計排行榜"
              : "Daily Quantitative Stock Rankings"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {isZh
              ? `基於全部 ${hkCount} 隻恒指／港股與 ${usCount} 隻熱門美股及 ETF 的 10 年真實日線數據，每日收市後自動重算 ${stockRankings.length} 大客觀量化榜單：涵蓋 2 年對數回歸 Z-Score、14 日 Wilder RSI 超賣與超買、52 週新高／新低／回撤、200 天均線正負乖離、50/200 天線黃金交叉乖離、R² 穩定上升趨勢、近 1 年回報及年化波幅。`
              : `Powered by 10-year daily price history across ${hkCount} HK/HSI and ${usCount} US stocks & ETFs. Auto-updated after market close across ${stockRankings.length} objective statistical screens: 2Y Regression Z-Score, 14-day Wilder RSI oversold & overbought, 52-week high/low & drawdown, 200-day SMA, MA50/MA200 Golden Cross spread, R² trend consistency, 1-year returns, and 1-year volatility.`}
          </p>
        </div>
        <Link
          href={`/${typedLocale}/screener/`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/60 dark:text-blue-300"
        >
          {isZh ? "開啟互動多指標篩選表" : "Open Interactive Screener"}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Specialized Ranking Cards with Live Top-3 Previews */}
      <div className="grid gap-6 md:grid-cols-2">
        {stockRankings.map((ranking) => {
          const ranked = getRankedRows(snapshot.rows, ranking.query);
          const top3 = ranked.slice(0, 3);
          const { badge, pill, Icon } = getToneClasses(ranking.tone);

          return (
            <section
              key={ranking.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${badge}`}
                  >
                    <Icon className="h-3 w-3" />
                    {ranking.badge[typedLocale]}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    {isZh ? `${ranked.length} 隻標的` : `${ranked.length} tickers`}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                  <Link
                    href={`/${typedLocale}/rankings/${ranking.slug}/`}
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {ranking.shortTitle[typedLocale]}
                  </Link>
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {ranking.summary[typedLocale]}
                </p>

                {/* Live Top-3 Preview */}
                <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-1 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-800/40">
                  {top3.map((row, idx) => (
                    <Link
                      key={row.symbol}
                      href={`/${typedLocale}/regression/${row.slug}/`}
                      className="flex items-center justify-between gap-2 py-2.5 text-xs transition hover:opacity-80"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-[10px] font-extrabold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                          {idx + 1}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white">
                          {row.symbol}
                        </span>
                        <span className="truncate text-slate-500 dark:text-slate-400">
                          {row.name[typedLocale].replace(` (${row.symbol})`, "")}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5 text-right tabular-nums">
                        <div className="hidden sm:block">
                          <div className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                            {formatPriceShort(row.currentPrice, row.currency)}
                          </div>
                          {row.currency === "USD" && (
                            <div className="text-[10px] text-slate-400">
                              {formatHkdApprox(row.currentPrice)}
                            </div>
                          )}
                        </div>
                        <span className={`rounded-md px-2 py-0.5 font-bold ${pill}`}>
                          {formatPrimaryMetricValue(row, ranking.primaryMetric)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  {isZh
                    ? `排序指標：${ranking.metricLabel["zh-hk"]}`
                    : `Metric: ${ranking.metricLabel.en}`}
                </span>
                <Link
                  href={`/${typedLocale}/rankings/${ranking.slug}/`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  {isZh
                    ? `查看完整 ${ranked.length} 隻榜單`
                    : `View Full ${ranked.length}-Ticker List`}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      {/* SFC Compliance Disclaimer */}
      <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        {isZh
          ? `免責聲明：本頁所有榜單與指標（Z-Score、14 日 RSI、52 週新高／新低／回撤、200 天均線乖離、50/200 天均線差、R²、近 1 年回報及歷史波幅）均根據公開歷史收市價自動運算，美元參考換算率為 1 USD ≈ ${USD_TO_HKD} HKD。內容純屬客觀統計及教育研究用途，不構成任何證券買賣建議、招攬或未來回報保證。InvestLab 並非香港證監會（SFC）持牌機構。`
          : `Disclaimer: All rankings and statistical indicators (Z-Score, 14D RSI, 52W high/low/drawdown, 200D SMA distance, MA50/MA200 spread, R², 1Y return, and historical volatility) are computed objectively from historical closing prices (reference FX: 1 USD ≈ ${USD_TO_HKD} HKD). For educational and quantitative research purposes only; nothing on this page constitutes investment advice or a solicitation. InvestLab is not licensed by the Hong Kong SFC.`}
      </div>
    </div>
  );
}
