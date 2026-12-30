import type { Metadata } from "next";
import { RegressionChannelAnalyzer } from "@/components/RegressionChannelAnalyzer";
import { RelatedResources } from "@/components/RelatedResources";
import { WebAppSchema } from "@/components/WebAppSchema";
import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const title = isZh
    ? `10年線性回歸通道與均值回歸分析 (每日更新)｜199隻港美股 Z-Score | ${siteConfig.name}`
    : `10-Year Linear Regression Channel & Z-Score Analyzer (Free, Daily) | ${siteConfig.name}`;
  const description = isZh
    ? "每日收市自動更新 199 隻恒指成份股及熱門美股／ETF 10 年真實日線對數回歸通道：每 10% 常態機率分位帶、Z-Score、R²、自訂起始日錨定與免費 CSV 上傳。"
    : "Updated daily: free 10-year OLS log-linear regression channel for 199 HK HSI & US stocks/ETFs with 10% probability deciles, live Z-Score, R², custom start date & CSV upload.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/regression-channel/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/regression-channel/`,
        en: `${siteConfig.url}/en/tools/regression-channel/`,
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

export default async function RegressionChannelPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const dict = getDict(typedLocale);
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
        name: dict.regressionCalc.title,
        item: `${siteConfig.url}/${typedLocale}/tools/regression-channel/`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <WebAppSchema
        name={dict.regressionCalc.title}
        description={dict.regressionCalc.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/regression-channel/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {dict.regressionCalc.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {dict.regressionCalc.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.regressionCalc.subtitle}
        </p>
      </div>

      <RegressionChannelAnalyzer locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="regression-channel" />
    </div>
  );
}
