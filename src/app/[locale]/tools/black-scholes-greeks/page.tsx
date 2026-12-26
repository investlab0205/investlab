import type { Metadata } from "next";
import { BlackScholesCalculator } from "@/components/BlackScholesCalculator";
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
    ? `Black-Scholes 期權定價與希臘字母計算機 (免費)｜Delta、Theta 衰減曲線 | ${siteConfig.name}`
    : `Black-Scholes Option Pricing & Greeks Calculator (Free) | Delta & Theta Curve | ${siteConfig.name}`;
  const description = isZh
    ? "免費免登入 Black-Scholes 期權計算機：即時算出 Call/Put 理論價格、Delta/Gamma/Theta/Vega/Rho 希臘字母，內建最新美債無風險利率與每日 Theta 時間值衰減圖。"
    : "Free Black-Scholes Greeks calculator (no login): compute Call/Put fair value, Delta, Gamma, Theta, Vega & Rho with live US T-Bill rate and daily Theta decay curve.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/black-scholes-greeks/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/black-scholes-greeks/`,
        en: `${siteConfig.url}/en/tools/black-scholes-greeks/`,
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

export default async function BlackScholesGreeksPage({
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
        name: dict.greeksCalc.title,
        item: `${siteConfig.url}/${typedLocale}/tools/black-scholes-greeks/`,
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
        name={dict.greeksCalc.title}
        description={dict.greeksCalc.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/black-scholes-greeks/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {dict.greeksCalc.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {dict.greeksCalc.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.greeksCalc.subtitle}
        </p>
      </div>

      <BlackScholesCalculator locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="black-scholes-greeks" />
    </div>
  );
}
