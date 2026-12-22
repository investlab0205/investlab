import type { Metadata } from "next";
import {
  FullMarketScreenerTable,
  TopMoversWidget,
} from "@/components/MarketScreenerWidget";
import { Locale, siteConfig } from "@/config/site";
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
    ? "每個交易日收市後自動更新：掃描全部恒生指數成份股、盈富基金與熱門美股／ETF 的 2 年對數線性回歸通道 Z-Score、常態分佈百分位與 R² 趨勢穩定度。"
    : "Updated daily after market close: scan all Hang Seng Index (HSI) constituents and major US stocks/ETFs by 2-year log-linear regression Z-Score, percentile, and R².";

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
            ? "每日港美股 Z-Score 均值回歸排行榜"
            : "Daily HK & US Regression Z-Score Screener"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {isZh
            ? `統一以 2 年（504 個交易日）對數線性回歸通道掃描全部恒生指數成份股與熱門美股（共 ${snapshot.rows.length} 隻），即時排序常態分佈百分位、Z-Score 偏離倍數與距離回歸中軸的潛在空間。`
            : `Scans all Hang Seng Index (HSI) constituents and flagship US stocks/ETFs (${snapshot.rows.length} tickers) on a uniform 2-year log-linear regression channel—ranked by percentile, Z-Score, and R².`}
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

        <FullMarketScreenerTable locale={typedLocale} rows={snapshot.rows} />
      </div>
    </div>
  );
}
