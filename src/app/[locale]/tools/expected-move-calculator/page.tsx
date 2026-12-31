import type { Metadata } from "next";
import { ExpectedMoveCalculator } from "@/components/ExpectedMoveCalculator";
import { RelatedResources } from "@/components/RelatedResources";
import { WebAppSchema } from "@/components/WebAppSchema";
import { Locale, SEO_YEAR, siteConfig } from "@/config/site";

const pageCopy = {
  "zh-hk": {
    eyebrow: "美股期權波幅工具",
    title: "期權預期波動區間計算機",
    subtitle:
      "根據引伸波幅 (IV) 與到期日數即時計算 1σ (68.3%) 與 2σ (95.4%) 預期股價區間，支援對比 ATM 跨式期權 0.85× 造市商法則與 1.0× 盈虧平衡點，業績前與每週期權部署必備。",
  },
  en: {
    eyebrow: "Options Volatility Tool",
    title: "Expected Move Calculator (Options IV 1σ/2σ & Straddle)",
    subtitle:
      "Calculate 1σ (68.3%) and 2σ (95.4%) implied price ranges from Implied Volatility and DTE, and cross-check against the 0.85× ATM Straddle market-maker rule before earnings or weekly expirations.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  const title = isZh
    ? `美股期權預期波幅計算機 (${SEO_YEAR} 免費)｜業績前 IV 1σ/2σ 與 ATM 跨式對比 | ${siteConfig.name}`
    : `Expected Move Calculator (Free, ${SEO_YEAR}) | Options IV 1σ/2σ & Straddle | ${siteConfig.name}`;
  const description = isZh
    ? "免登入免費期權預期波幅計算機：輸入 IV 與到期日數即時算出 1σ (68.3%) 與 2σ (95.4%) 股價區間，對比 0.85× ATM 跨式期權法則與打和價，業績前部署必備。"
    : "Free options expected move calculator (no login): compute 1σ (68.3%) and 2σ (95.4%) implied price ranges and cross-check the 0.85× ATM Straddle rule for earnings & weeklys.";
  const canonicalUrl = `${siteConfig.url}/${typedLocale}/tools/expected-move-calculator/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/tools/expected-move-calculator/`,
        en: `${siteConfig.url}/en/tools/expected-move-calculator/`,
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

export default async function ExpectedMoveCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const t = pageCopy[typedLocale] ?? pageCopy["zh-hk"];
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
        name: t.title,
        item: `${siteConfig.url}/${typedLocale}/tools/expected-move-calculator/`,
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
        name={t.title}
        description={t.subtitle}
        url={`${siteConfig.url}/${typedLocale}/tools/expected-move-calculator/`}
        inLanguage={typedLocale === "zh-hk" ? "zh-HK" : "en"}
      />
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {t.eyebrow}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {t.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {t.subtitle}
        </p>
      </div>

      <ExpectedMoveCalculator locale={typedLocale} />
      <RelatedResources locale={typedLocale} toolKey="expected-move-calculator" />
    </div>
  );
}
