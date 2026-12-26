import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FullMarketScreenerTable,
  TopMoversWidget,
} from "@/components/MarketScreenerWidget";
import { Locale, siteConfig } from "@/config/site";
import { stockRankings } from "@/data/rankings";
import { getMarketScreenerSnapshot } from "@/lib/marketScreener";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const title = isZh
    ? `每日港美股 Z-Score 均值回歸排行榜（全部恒指成份股及美股）| ${siteConfig.name}`
    : `Daily Hang Seng Index & US Regression Z-Score Screener | ${siteConfig.name}`;
  const description = isZh
    ? "每個交易日收市後自動更新：掃描全部恒生指數成份股、盈富基金與熱門美股／ETF 的 2 年對數線性回歸通道 Z-Score、14 日 RSI、52 週回撤、200 天線乖離與 R² 趨勢穩定度。"
    : "Updated daily after market close: scan all Hang Seng Index (HSI) constituents and major US stocks/ETFs by 2-year log-linear regression Z-Score, 14-day RSI, 52-week drawdown, 200-day MA distance, and R².";

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/screener/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/screener/`,
        en: `${siteConfig.url}/en/screener/`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/${typedLocale}/screener/`,
      siteName: siteConfig.name,
      type: "website",
    },
  };
}

export default async function MarketScreenerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const snapshot = getMarketScreenerSnapshot(504);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {isZh
            ? `每日收市自動更新 · 截至 ${snapshot.latestDate}`
            : `Auto-Updated Daily · Data as of ${snapshot.latestDate}`}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {isZh
            ? "每日港美股 Z-Score 與多指標量化篩選器"
            : "Daily HK & US Quantitative Stock Screener"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {isZh
            ? `統一以 2 年（504 個交易日）對數線性回歸通道掃描全部恒生指數成份股與熱門美股（共 ${snapshot.rows.length} 隻），支援即時排序 Z-Score、14 日 Wilder RSI、52 週回撤、200 天均線乖離、R² 及 1 年年化波幅。`
            : `Scans all Hang Seng Index (HSI) constituents and flagship US stocks/ETFs (${snapshot.rows.length} tickers) on a uniform 2-year log-linear regression channel—sortable by Z-Score, 14D RSI, 52W drawdown, 200D MA distance, R², and 1Y volatility.`}
        </p>
      </div>

      <div className="space-y-8">
        <TopMoversWidget
          locale={typedLocale}
          latestDate={snapshot.latestDate}
          totalCount={snapshot.rows.length}
          lowestTop5={snapshot.lowestTop5}
          highestTop5={snapshot.highestTop5}
        />

        {/* Specialized Daily Rankings Card Grid */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {isZh ? "每日專題定量榜單" : "Specialized Daily Rankings"}
              </span>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                {isZh
                  ? "按策略指標瀏覽 8 大每日排行榜"
                  : "Browse 8 Daily Quantitative Stock Rankings"}
              </h2>
            </div>
            <Link
              href={`/${typedLocale}/rankings/`}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
            >
              {isZh ? "查看排行榜總覽" : "View Rankings Hub"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stockRankings.map((r) => (
              <Link
                key={r.slug}
                href={`/${typedLocale}/rankings/${r.slug}/`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-600"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {r.metricLabel[typedLocale]}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                    {r.shortTitle[typedLocale]}
                  </h3>
                </div>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 group-hover:text-blue-600 dark:text-slate-400 dark:group-hover:text-blue-400">
                  {isZh ? "查看完整榜單" : "Open Ranking"}
                  <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <FullMarketScreenerTable locale={typedLocale} rows={snapshot.rows} />
      </div>
    </div>
  );
}
