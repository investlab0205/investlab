import type { Metadata } from "next";
import { DividendFireCalculator } from "@/components/DividendFireCalculator";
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
    ? `股息 FIRE 被動收入計算機 (${SEO_YEAR} 免費)｜30% 美股稅 vs 15% 愛爾蘭 ETF | ${siteConfig.name}`
    : `Dividend FIRE & Withholding Tax Calculator (0%/10%/15%/30%) | Free | ${siteConfig.name}`;
  const description = isZh
    ? "免費免登入收息與 FIRE 計算機：一鍵切換港股 0%、H 股 10%、愛爾蘭 ETF 15% 及美股 30% 股息稅，開關 DRIP 股息再投資對比未來每月現金流與成本殖利率（YoC）。"
    : "Free Dividend FIRE & withholding tax calculator (no login): compare 0% HK, 10% H-shares, 15% Irish UCITS & 30% US tax with DRIP compounding, monthly income & Yield on Cost.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/dividend-fire-calculator/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/dividend-fire-calculator/`,
        en: `${siteConfig.url}/en/tools/dividend-fire-calculator/`,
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

export default async function DividendFireCalculatorPage({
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
        name: dict.dividendCalc.title,
        item: `${siteConfig.url}/${typedLocale}/tools/dividend-fire-calculator/`,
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
        name={dict.dividendCalc.title}
        description={dict.dividendCalc.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/dividend-fire-calculator/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {dict.dividendCalc.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {dict.dividendCalc.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.dividendCalc.subtitle}
        </p>
      </div>

      <DividendFireCalculator locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="dividend-fire-calculator" />
    </div>
  );
}
