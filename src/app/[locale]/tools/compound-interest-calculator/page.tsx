import type { Metadata } from "next";
import { CompoundInterestCalculator } from "@/components/CompoundInterestCalculator";
import { RelatedResources } from "@/components/RelatedResources";
import { WebAppSchema } from "@/components/WebAppSchema";
import { Locale, SEO_YEAR, siteConfig } from "@/config/site";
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
    ? `DCA 複利計算機 (${SEO_YEAR} 免費)｜月供定期定額與通脹購買力試算 | ${siteConfig.name}`
    : `Compound Interest & DCA Calculator with Inflation (Free, ${SEO_YEAR}) | ${siteConfig.name}`;
  const description = isZh
    ? "免費免登入 DCA 複利計算機：輸入本金與每週／每月／每年定期定額（DCA）供款，雙曲線對比未來帳面總資產與扣除通脹後的今日實質購買力，支援 USD & HKD。"
    : "Free compound interest & DCA calculator (no login): model lump sum plus weekly, monthly, or annual deposits alongside inflation-adjusted real purchasing power.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/compound-interest-calculator/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/compound-interest-calculator/`,
        en: `${siteConfig.url}/en/tools/compound-interest-calculator/`,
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

export default async function CompoundInterestPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const dict = getDict(typedLocale);
  const pageTitle =
    typedLocale === "zh-hk"
      ? "DCA 複利計算機：定期定額與通脹實質購買力"
      : dict.compoundCalc.title;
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
        name: pageTitle,
        item: `${siteConfig.url}/${typedLocale}/tools/compound-interest-calculator/`,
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
        name={pageTitle}
        description={dict.compoundCalc.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/compound-interest-calculator/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {dict.compoundCalc.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {pageTitle}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.compoundCalc.subtitle}
        </p>
      </div>

      <CompoundInterestCalculator locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="compound-interest-calculator" />
    </div>
  );
}
