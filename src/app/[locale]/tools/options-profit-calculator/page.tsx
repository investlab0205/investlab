import type { Metadata } from "next";
import { OptionsProfitCalculator } from "@/components/OptionsProfitCalculator";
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
    title: `${dict.optionsCalc.title} | ${siteConfig.name}`,
    description: dict.optionsCalc.subtitle,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/tools/options-profit-calculator/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/options-profit-calculator/`,
        en: `${siteConfig.url}/en/tools/options-profit-calculator/`,
      },
    },
    openGraph: {
      title: `${dict.optionsCalc.title} | ${siteConfig.name}`,
      description: dict.optionsCalc.subtitle,
      url: `${siteConfig.url}/${typedLocale}/tools/options-profit-calculator/`,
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
    </div>
  );
}
