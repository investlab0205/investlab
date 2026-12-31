import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Zap } from "lucide-react";
import { TopMoversWidget } from "@/components/MarketScreenerWidget";
import { Locale, SEO_YEAR, siteConfig, toolsRoadmap } from "@/config/site";
import { regressionTickers } from "@/data/regressionTickers";
import { seoLandingPages } from "@/data/seoPages";
import { getDict } from "@/lib/i18n";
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
    ? `${siteConfig.name} 免費美股港股定量工具箱 (${SEO_YEAR})｜期權、股息稅、溝貨、10年回歸通道`
    : `${siteConfig.name} (Free, No Login) | Options, Dividend Tax, Regression & Stock Calculators`;
  const description = isZh
    ? "免登入免費投資計算機：美股期權盈虧與價內機率、30% vs 15% 股息稅 FIRE、股票溝貨與止蝕倉位、每日更新 199 隻恒指及美股 10 年回歸通道與排行榜。"
    : "Free quantitative investing calculators: Options Profit & Prob. ITM, 30% vs 15% Dividend Tax FIRE, Position Sizing, Expected Move & daily 199-stock 10Y regression rankings.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/`,
        en: `${siteConfig.url}/en/`,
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

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const dict = getDict(typedLocale);
  const screener = getMarketScreenerSnapshot(504);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-white to-slate-50 dark:border-slate-800/80 dark:from-slate-950 dark:to-slate-900/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/60 dark:text-blue-300">
              {dict.home.eyebrow}
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15] dark:text-white">
              {dict.home.heroTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {dict.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${typedLocale}/tools/options-profit-calculator/`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                {dict.home.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {dict.home.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Trust Pillars */}
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Zap,
                title: dict.home.trust1Title,
                desc: dict.home.trust1Desc,
              },
              {
                icon: CheckCircle2,
                title: dict.home.trust2Title,
                desc: dict.home.trust2Desc,
              },
              {
                icon: ShieldCheck,
                title: dict.home.trust3Title,
                desc: dict.home.trust3Desc,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <item.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h2 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Tool Roadmap Section */}
      <section id="roadmap" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {dict.home.toolsSectionTitle}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {dict.home.toolsSectionSubtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {toolsRoadmap.map((tool) => {
            const isLive = tool.status === "live";
            const cardInner = (
              <div
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition ${
                  isLive
                    ? "border-blue-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-blue-900/60 dark:bg-slate-900 dark:hover:border-blue-500"
                    : "border-slate-200/80 bg-slate-50/70 opacity-85 dark:border-slate-800 dark:bg-slate-900/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {tool.monetizationTag[typedLocale]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        isLive
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                          : "bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {isLive ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {tool.badge[typedLocale]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {tool.title[typedLocale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {tool.description[typedLocale]}
                  </p>
                </div>

                <div className="mt-6 flex items-center text-sm font-semibold">
                  {isLive ? (
                    <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                      {dict.home.openTool}
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      {dict.home.comingSoon}
                    </span>
                  )}
                </div>
              </div>
            );

            return isLive ? (
              <Link
                key={tool.id}
                href={`/${typedLocale}/tools/${tool.slug}/`}
                className="block"
              >
                {cardInner}
              </Link>
            ) : (
              <div key={tool.id}>{cardInner}</div>
            );
          })}
        </div>

        {/* Daily Auto-Updated Z-Score Leaderboard */}
        <div className="mt-14">
          <TopMoversWidget
            locale={typedLocale}
            latestDate={screener.latestDate}
            totalCount={screener.rows.length}
            lowestTop5={screener.lowestTop5}
            highestTop5={screener.highestTop5}
          />
        </div>

        {/* Popular Stock & ETF Regression Channel Quick Links */}
        <div className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {typedLocale === "zh-hk"
                ? "熱門港美股與恒指藍籌 10 年回歸通道直達"
                : "10-Year Regression Channels by Ticker"}
            </h2>
            <Link
              href={`/${typedLocale}/screener/`}
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              {typedLocale === "zh-hk"
                ? `瀏覽全部 ${screener.rows.length} 隻恒指成份股及美股 →`
                : `Browse all ${screener.rows.length} HSI & US tickers →`}
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {regressionTickers.slice(0, 30).map((t) => (
              <Link
                key={t.slug}
                href={`/${typedLocale}/regression/${t.slug}/`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500"
              >
                <span>{t.symbol}</span>
                <span className="text-[11px] font-normal text-slate-400">
                  {t.name[typedLocale].replace(` (${t.symbol})`, "")}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Popular SEO Comparisons & Guides */}
        <div className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {typedLocale === "zh-hk"
              ? "精選實戰策略與分析指南"
              : "Featured Strategy & Analysis Guides"}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {seoLandingPages.map((page) => (
              <Link
                key={page.slug}
                href={`/${typedLocale}/compare/${page.slug}/`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                <span className="line-clamp-1">{page.h1[typedLocale]}</span>
                <ArrowRight className="ml-2 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
