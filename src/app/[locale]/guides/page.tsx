import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { quantGuides } from "@/data/guides";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const title = isZh
    ? `投資量化小百科與實戰教學指南 | ${siteConfig.name}`
    : `Quantitative Investing Guides & Glossary | ${siteConfig.name}`;
  const description = isZh
    ? "深入淺出講解線性回歸通道與 Z-Score、Covered Call 與 Wheel 策略、期權希臘字母與價內機率、香港股息預扣稅與 2% 止蝕倉位管理。"
    : "Practical bilingual guides covering OLS regression channels, Z-Score mean reversion, Covered Calls, Wheel strategy, Option Greeks, dividend withholding tax, and 2% position sizing.";

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/guides/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/guides/`,
        en: `${siteConfig.url}/en/guides/`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/${typedLocale}/guides/`,
      siteName: siteConfig.name,
      type: "website",
    },
  };
}

export default async function GuidesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <BookOpen className="h-3.5 w-3.5" />
          {isZh ? "投資量化小百科 · 知識庫" : "Quant Investing Knowledge Base"}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {isZh ? "量化投資與期權實戰指南" : "Quantitative Investing & Options Guides"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {isZh
            ? "每一篇指南都直接對應本站的免費互動計算機與全部恒生指數成份股數據，幫你快速掌握核心數學原理與實戰風控。"
            : "Each concise guide pairs directly with our free interactive calculators and live 104-ticker HK & US market data."}
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quantGuides.map((g) => (
          <Link
            key={g.slug}
            href={`/${typedLocale}/guides/${g.slug}/`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-md bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  {g.category[typedLocale]}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {g.readMinutes} {isZh ? "分鐘" : "min"}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                {g.title[typedLocale]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {g.description[typedLocale]}
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">
              {isZh ? "閱讀完整指南" : "Read Guide"}
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
