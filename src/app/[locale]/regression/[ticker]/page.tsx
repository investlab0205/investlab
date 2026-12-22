import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RegressionChannelAnalyzer } from "@/components/RegressionChannelAnalyzer";
import { Locale, siteConfig } from "@/config/site";
import { getTickerBySlug, regressionTickers } from "@/data/regressionTickers";

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    regressionTickers.map((t) => ({
      locale,
      ticker: t.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; ticker: string }>;
}): Promise<Metadata> {
  const { locale, ticker } = await params;
  const typedLocale = locale as Locale;
  const item = getTickerBySlug(ticker);
  if (!item) return {};

  const isZh = typedLocale === "zh-hk";
  const title = isZh
    ? `${item.name["zh-hk"]} 10年線性回歸通道與均值回歸 Z-Score 分析 | ${siteConfig.name}`
    : `${item.symbol} 10-Year Linear Regression Channel & Mean Reversion Z-Score | ${siteConfig.name}`;
  const description = isZh
    ? `免費查看 ${item.name["zh-hk"]} 10 年真實日線對數回歸通道、每 10% 機率分位帶、即時 Z-Score、R² 趨勢擬合度與歷史觸軌回歸統計。`
    : `Free 10-year daily OLS log-linear regression channel for ${item.name.en}: 10% probability decile bands, Z-Score, R², custom start date, and historical reversion stats.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/regression/${item.slug}/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/regression/${item.slug}/`,
        en: `${siteConfig.url}/en/regression/${item.slug}/`,
      },
    },
  };
}

export default async function TickerRegressionPage({
  params,
}: {
  params: Promise<{ locale: string; ticker: string }>;
}) {
  const { locale, ticker } = await params;
  const typedLocale = locale as Locale;
  const item = getTickerBySlug(ticker);

  if (!item) {
    notFound();
  }

  const isZh = typedLocale === "zh-hk";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {isZh
            ? `${item.market === "HK" ? "港股" : "美股"} 10 年真實日線 · 均值回歸定量分析`
            : `${item.market} 10-Year Daily Data · Mean Reversion Channel`}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {isZh
            ? `${item.name["zh-hk"]}：線性回歸通道與機率分位分析`
            : `${item.name.en}: Linear Regression Channel & Z-Score`}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {item.blurb[typedLocale]}
        </p>
      </div>

      <RegressionChannelAnalyzer
        locale={typedLocale}
        initialSymbol={item.symbol}
      />

      {/* Internal links to peer ticker pages + full HSI/US screener */}
      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {isZh
              ? "瀏覽其他恒指成份股與美股 10 年回歸通道"
              : "Explore Other HSI & US 10-Year Regression Channels"}
          </h2>
          <Link
            href={`/${typedLocale}/screener/`}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {isZh ? "查看全部每日偏離排行榜 →" : "View Full Daily Screener →"}
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {regressionTickers
            .filter((t) => t.market === item.market)
            .slice(0, 24)
            .map((t) => {
            const active = t.slug === item.slug;
            return (
              <Link
                key={t.slug}
                href={`/${typedLocale}/regression/${t.slug}/`}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {t.symbol} · {t.name[typedLocale].replace(` (${t.symbol})`, "")}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
