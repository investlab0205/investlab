import type { Metadata } from "next";
import { PositionSizingCalculator } from "@/components/PositionSizingCalculator";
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
    ? `止蝕倉位 (2%法則) & 凱利公式計算機 (${SEO_YEAR}) | ${siteConfig.name}`
    : `Position Size (2% Rule) & Kelly Calculator (${SEO_YEAR}) | ${siteConfig.name}`;
  const description = isZh
    ? "免登入免費倉位風控計算機：依 2% 止蝕法則精算最大買入股數與風險回報比，另內建凱利公式 Half-Kelly 與股票溝貨反推（USD / HKD）。"
    : "Free stock position size calculator (no login): compute max shares using the 2% stop-loss rule, R:R ratio, Half-Kelly sizing & average-down cost basis.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/position-sizing-calculator/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/position-sizing-calculator/`,
        en: `${siteConfig.url}/en/tools/position-sizing-calculator/`,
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

export default async function PositionSizingPage({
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
        name: dict.positionCalc.title,
        item: `${siteConfig.url}/${typedLocale}/tools/position-sizing-calculator/`,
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
        name={dict.positionCalc.title}
        description={dict.positionCalc.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/position-sizing-calculator/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {dict.positionCalc.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {dict.positionCalc.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.positionCalc.subtitle}
        </p>
      </div>

      <PositionSizingCalculator locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="position-sizing-calculator" />
    </div>
  );
}
