import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, HelpCircle, Trophy } from "lucide-react";
import { BlackScholesCalculator } from "@/components/BlackScholesCalculator";
import { CompoundInterestCalculator } from "@/components/CompoundInterestCalculator";
import { DividendFireCalculator } from "@/components/DividendFireCalculator";
import { ExpectedMoveCalculator } from "@/components/ExpectedMoveCalculator";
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
        name: page.title[typedLocale].split(/\s*[｜|]\s*/)[0],
        item: canonicalUrl,
      },
    ],
  };

  const pageFaqs = page.faqs?.[typedLocale];
  const faqSchema =
    pageFaqs && pageFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: pageFaqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  const sameTypePages = seoLandingPages.filter(
    (p) => p.slug !== page.slug && p.toolType === page.toolType
  );
  const otherPages = seoLandingPages.filter(
    (p) => p.slug !== page.slug && p.toolType !== page.toolType
  );
  const relatedPages = [...sameTypePages, ...otherPages].slice(0, 6);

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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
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
      {page.toolType === "expected_move" && (
        <ExpectedMoveCalculator locale={typedLocale} />
      )}

      {page.quickTable && (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {page.quickTable.caption[typedLocale]}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  {page.quickTable.headers[typedLocale].map((header, idx) => (
                    <th key={idx} className="px-3 py-2.5">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {page.quickTable.rows[typedLocale].map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3 py-2.5 tabular-nums ${
                          cIdx === 0
                            ? "font-semibold text-slate-900 dark:text-white"
                            : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {page.quickTable.note && (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {page.quickTable.note[typedLocale]}
            </p>
          )}
        </section>
      )}

      {pageFaqs && pageFaqs.length > 0 && (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {typedLocale === "zh-hk"
                ? "常見問題 (FAQ)"
                : "Frequently Asked Questions"}
            </h2>
          </div>
          <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
            {pageFaqs.map((faq, idx) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                  {faq.q}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              {typedLocale === "zh-hk"
                ? "相關策略與計算機指南"
                : "Related Strategy & Calculator Guides"}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              {typedLocale === "zh-hk"
                ? "探索更多免費免登入的港美股量化工具與實戰對比試算"
                : "Explore more free, no-login quantitative calculators and strategy comparisons"}
            </p>
          </div>
          <Link
            href={`/${typedLocale}/rankings/`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            <Trophy className="h-3.5 w-3.5" />
            {typedLocale === "zh-hk"
              ? "每日量化股票排行榜"
              : "Daily Stock Rankings"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {relatedPages.map((rel) => (
            <Link
              key={rel.slug}
              href={`/${typedLocale}/compare/${rel.slug}/`}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <h3 className="text-sm font-semibold leading-snug text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                {rel.h1[typedLocale]}
              </h3>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                {typedLocale === "zh-hk" ? "前往試算" : "Open Calculator"}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
