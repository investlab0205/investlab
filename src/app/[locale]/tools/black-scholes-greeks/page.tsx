import type { Metadata } from "next";
import { BlackScholesCalculator } from "@/components/BlackScholesCalculator";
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
  const dict = getDict(typedLocale);
  return {
    title: `${dict.greeksCalc.title} | ${siteConfig.name}`,
    description: dict.greeksCalc.subtitle,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/tools/black-scholes-greeks/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/black-scholes-greeks/`,
        en: `${siteConfig.url}/en/tools/black-scholes-greeks/`,
      },
    },
    openGraph: {
      title: `${dict.greeksCalc.title} | ${siteConfig.name}`,
      description: dict.greeksCalc.subtitle,
      url: `${siteConfig.url}/${typedLocale}/tools/black-scholes-greeks/`,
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
    </div>
  );
}
