import type { Metadata } from "next";
import { OptionsProfitCalculator } from "@/components/OptionsProfitCalculator";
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
    ? `美股期權損益計算機 (${SEO_YEAR} 免費)｜盈虧曲線、打和點與價內機率 | ${siteConfig.name}`
    : `Options Profit Calculator (Free, No Login) | Payoff, Breakeven & Prob. ITM | ${siteConfig.name}`;
  const description = isZh
    ? "免登入免費美股期權計算機：支援 Long Call/Put、Covered Call、CSP 及 Bull Call Spread 5 大策略，即時繪製到期盈虧圖、打和價與 Black-Scholes N(d2) 價內機率（USD & HKD）。"
    : "Free US options profit calculator (no login): model Long Call/Put, Covered Call, Cash-Secured Put & Bull Call Spread with payoff charts, breakeven & N(d2) Prob. ITM in USD & HKD.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/options-profit-calculator/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/options-profit-calculator/`,
        en: `${siteConfig.url}/en/tools/options-profit-calculator/`,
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

export default async function OptionsProfitCalculatorPage({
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
        name: dict.optionsCalc.title,
        item: `${siteConfig.url}/${typedLocale}/tools/options-profit-calculator/`,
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
        name={dict.optionsCalc.title}
        description={dict.optionsCalc.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/options-profit-calculator/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {dict.optionsCalc.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {dict.optionsCalc.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.optionsCalc.subtitle}
        </p>
      </div>

      <OptionsProfitCalculator locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="options-profit-calculator" />
    </div>
  );
}
