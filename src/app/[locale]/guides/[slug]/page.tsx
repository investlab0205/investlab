import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BarChart3, Calculator, Clock, HelpCircle, TrendingUp } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { getGuideBySlug, QuantGuide, quantGuides } from "@/data/guides";

function getDeterministicRelatedGuides(current: QuantGuide, count = 4): QuantGuide[] {
  const total = quantGuides.length;
  const idx = quantGuides.findIndex((g) => g.slug === current.slug);
  if (idx === -1 || total <= 1) return [];

  // Build circular neighbor list starting right after current guide
  const circularNeighbors: QuantGuide[] = [];
  for (let offset = 1; offset < total; offset++) {
    circularNeighbors.push(quantGuides[(idx + offset) % total]);
  }

  // Prioritize up to 2 same-category neighbors, then fill with immediate circular neighbors
  const sameCategory = circularNeighbors.filter(
    (g) => g.category.en === current.category.en
  );
  const picked: QuantGuide[] = [];
  const seen = new Set<string>();

  for (const g of sameCategory.slice(0, 2)) {
    picked.push(g);
    seen.add(g.slug);
  }

  for (const g of circularNeighbors) {
    if (picked.length >= count) break;
    if (!seen.has(g.slug)) {
      picked.push(g);
      seen.add(g.slug);
    }
  }

  return picked;
}

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    quantGuides.map((g) => ({
      locale,
      slug: g.slug,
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
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: `${guide.title[typedLocale]} | ${siteConfig.name}`,
    description: guide.description[typedLocale],
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/guides/${slug}/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/guides/${slug}/`,
        en: `${siteConfig.url}/en/guides/${slug}/`,
      },
    },
    openGraph: {
      title: `${guide.title[typedLocale]} | ${siteConfig.name}`,
      description: guide.description[typedLocale],
      url: `${siteConfig.url}/${typedLocale}/guides/${slug}/`,
      siteName: siteConfig.name,
      type: "article",
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const isZh = typedLocale === "zh-hk";
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title[typedLocale],
    description: guide.description[typedLocale],
    inLanguage: isZh ? "zh-HK" : "en",
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/${typedLocale}/guides/${slug}/`,
  };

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
        name: isZh ? "量化指南" : "Guides",
        item: `${siteConfig.url}/${typedLocale}/guides/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title[typedLocale],
        item: `${siteConfig.url}/${typedLocale}/guides/${slug}/`,
      },
    ],
  };

  const localizedFaqs = guide.faqs?.[typedLocale];
  const faqSchema =
    localizedFaqs && localizedFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: localizedFaqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  const relatedGuides = getDeterministicRelatedGuides(guide, 4);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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

      <Link
        href={`/${typedLocale}/guides/`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {isZh ? "返回全部量化指南" : "Back to All Guides"}
      </Link>

      <header className="mt-5">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-md bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            {guide.category[typedLocale]}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {guide.readMinutes} {isZh ? "分鐘閱讀" : "min read"}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl sm:leading-tight dark:text-white">
          {guide.title[typedLocale]}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {guide.description[typedLocale]}
        </p>
      </header>

      {/* Direct Interactive Tool CTA */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-5 dark:border-blue-900/50 dark:bg-blue-950/30">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Calculator className="h-5 w-5" />
          </span>
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            {isZh ? "邊看邊算：立即開啟對應免費計算機" : "Try It Live with Our Free Calculator"}
          </div>
        </div>
        <Link
          href={`/${typedLocale}${guide.relatedToolHref}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
          {guide.relatedToolLabel[typedLocale]}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Article Body */}
      <div className="mt-10 space-y-8">
        {guide.sections.map((sec, idx) => (
          <section key={idx}>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {sec.heading[typedLocale]}
            </h2>
            <div className="mt-3 space-y-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 dark:text-slate-300">
              {sec.paragraphs[typedLocale].map((p, pIdx) => (
                <p key={pIdx} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Visible FAQ Section */}
      {localizedFaqs && localizedFaqs.length > 0 && (
        <section
          aria-labelledby="guide-faq-heading"
          className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800"
        >
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2
              id="guide-faq-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white"
            >
              {isZh ? "常見問題（FAQ）" : "Frequently Asked Questions"}
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            {localizedFaqs.map((item, fIdx) => (
              <div
                key={fIdx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Guides & Live Quant Tools */}
      <section className="mt-14 border-t border-slate-200 pt-8 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {isZh ? "延伸閱讀" : "Related Guides"}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href={`/${typedLocale}/rankings/`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              {isZh ? "每日量化排行榜" : "Quant Rankings"}
            </Link>
            <Link
              href={`/${typedLocale}/screener/`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              {isZh ? "Z-Score 偏離篩選器" : "Z-Score Screener"}
            </Link>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {relatedGuides.map((r) => (
            <Link
              key={r.slug}
              href={`/${typedLocale}/guides/${r.slug}/`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
            >
              <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                {r.category[typedLocale]}
              </span>
              <span className="mt-1 text-xs font-bold leading-5 text-slate-800 dark:text-slate-200">
                {r.title[typedLocale]}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
