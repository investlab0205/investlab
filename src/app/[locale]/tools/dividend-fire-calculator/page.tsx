import type { Metadata } from "next";
import { DividendFireCalculator } from "@/components/DividendFireCalculator";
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
    title: `${dict.dividendCalc.title} | ${siteConfig.name}`,
    description: dict.dividendCalc.subtitle,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/tools/dividend-fire-calculator/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/dividend-fire-calculator/`,
        en: `${siteConfig.url}/en/tools/dividend-fire-calculator/`,
      },
    },
    openGraph: {
      title: `${dict.dividendCalc.title} | ${siteConfig.name}`,
      description: dict.dividendCalc.subtitle,
      url: `${siteConfig.url}/${typedLocale}/tools/dividend-fire-calculator/`,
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
    </div>
  );
}
