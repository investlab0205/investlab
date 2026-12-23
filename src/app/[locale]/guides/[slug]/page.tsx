import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calculator, Clock } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { getGuideBySlug, quantGuides } from "@/data/guides";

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

  const relatedGuides = quantGuides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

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
                <p key={pIdx}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Related Guides */}
      <section className="mt-14 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {isZh ? "延伸閱讀" : "Related Guides"}
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {relatedGuides.map((r) => (
            <Link
              key={r.slug}
              href={`/${typedLocale}/guides/${r.slug}/`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-xs font-bold text-slate-800 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500"
            >
              {r.title[typedLocale]}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
