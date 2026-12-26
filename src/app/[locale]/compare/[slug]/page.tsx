import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { BlackScholesCalculator } from "@/components/BlackScholesCalculator";
import { CompoundInterestCalculator } from "@/components/CompoundInterestCalculator";
import { DividendFireCalculator } from "@/components/DividendFireCalculator";
import { OptionsProfitCalculator } from "@/components/OptionsProfitCalculator";
import { PositionSizingCalculator } from "@/components/PositionSizingCalculator";
import { RegressionChannelAnalyzer } from "@/components/RegressionChannelAnalyzer";
import { WebAppSchema } from "@/components/WebAppSchema";
import { Locale, siteConfig } from "@/config/site";
import { seoLandingPages } from "@/data/seoPages";

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    seoLandingPages.map((page) => ({
      locale,
      slug: page.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  const page = seoLandingPages.find((p) => p.slug === slug);
  if (!page) return {};

  const canonicalUrl = `${siteConfig.url}/${typedLocale}/compare/${slug}/`;
  const title = `${page.title[typedLocale]} | ${siteConfig.name}`;
  const description = page.description[typedLocale];

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/compare/${slug}/`,
        en: `${siteConfig.url}/en/compare/${slug}/`,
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

export default async function SeoCompareLandingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  const page = seoLandingPages.find((p) => p.slug === slug);

  if (!page) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.url}/${typedLocale}/compare/${slug}/`;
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
        name: page.h1[typedLocale],
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <WebAppSchema
        name={page.h1[typedLocale]}
        description={page.description[typedLocale]}
        url={canonicalUrl}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {typedLocale === "zh-hk" ? "精選實戰對比指南" : "Featured Interactive Guide"}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {page.h1[typedLocale]}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {page.intro[typedLocale]}
        </p>

        <ul className="mt-5 space-y-2 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600 sm:text-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          {page.keyTakeaways[typedLocale].map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {page.toolType === "options" && <OptionsProfitCalculator locale={typedLocale} />}
      {page.toolType === "dividend" && <DividendFireCalculator locale={typedLocale} />}
      {page.toolType === "greeks" && <BlackScholesCalculator locale={typedLocale} />}
      {page.toolType === "position_avg" && (
        <PositionSizingCalculator locale={typedLocale} initialTab="average" />
      )}
      {page.toolType === "position_sizing" && (
        <PositionSizingCalculator locale={typedLocale} initialTab="sizing" />
      )}
      {page.toolType === "compound" && (
        <CompoundInterestCalculator locale={typedLocale} />
      )}
      {page.toolType === "regression" && (
        <RegressionChannelAnalyzer locale={typedLocale} />
      )}
    </div>
  );
}
