import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import ratesData from "@/data/rates.json";
import {
  formatMetricValue,
  formatPrimaryMetricValue,
  getRankingBySlug,
  stockRankings,
} from "@/data/rankings";
import {
  getSpecializedRanking,
  RankingMetricKey,
  ScreenerRow,
} from "@/lib/marketScreener";

const USD_TO_HKD = ratesData.usdToHkd || 7.8;

function formatPrice(value: number, currency: "USD" | "HKD"): string {
  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return currency === "HKD" ? `HK$${formatted}` : `USD $${formatted}`;
}

function formatHkdApprox(value: number): string {
  return `≈ HK$${(value * USD_TO_HKD).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatPriceInline(value: number, currency: "USD" | "HKD"): string {
  const base = formatPrice(value, currency);
  return currency === "USD" ? `${base} (${formatHkdApprox(value)})` : base;
}

function formatSigned(value: number | null, suffix = "", digits = 1): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}${suffix}`;
}

function getPrimaryPillClasses(
  tone: "emerald" | "blue" | "amber" | "indigo" | "rose"
): string {
  switch (tone) {
    case "emerald":
      return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300";
    case "amber":
      return "bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300";
    case "indigo":
      return "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300";
    case "rose":
      return "bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300";
    default:
      return "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300";
  }
}

function formatPrimarySublabel(
  row: ScreenerRow,
  metric: RankingMetricKey,
  isZh: boolean
): string | null {
  if (metric === "ma50VsMa200Pct" && row.ma50 !== null && row.ma200 !== null) {
    return `50D ${row.ma50.toFixed(1)} / 200D ${row.ma200.toFixed(1)}`;
  }
  if (metric === "distFrom52wLowPct") {
    return `${isZh ? "低點" : "Low"} ${row.low52w.toFixed(2)}`;
  }
  if (metric === "drawdown52wPct") {
    return `${isZh ? "高點" : "High"} ${row.high52w.toFixed(2)}`;
  }
  return null;
}

interface SecondaryColumn {
  key: RankingMetricKey;
  label: { "zh-hk": string; en: string };
}

const ALL_SECONDARY_COLUMNS: SecondaryColumn[] = [
  { key: "zScore", label: { "zh-hk": "2年 Z-Score", en: "2Y Z-Score" } },
  { key: "rsi14", label: { "zh-hk": "14日 RSI", en: "14D RSI" } },
  { key: "drawdown52wPct", label: { "zh-hk": "52週回撤", en: "52W DD" } },
  { key: "distFrom52wLowPct", label: { "zh-hk": "距 52週低", en: "vs 52W Low" } },
  { key: "distFromMa200Pct", label: { "zh-hk": "距 200天線", en: "vs 200D MA" } },
  { key: "ma50VsMa200Pct", label: { "zh-hk": "MA50/200", en: "MA50/200" } },
  { key: "return1yPct", label: { "zh-hk": "1年回報", en: "1Y Ret" } },
  { key: "rSquared", label: { "zh-hk": "R²", en: "R²" } },
  { key: "volatility1yPct", label: { "zh-hk": "1年波幅", en: "1Y Vol" } },
];

function renderSecondaryCell(row: ScreenerRow, key: RankingMetricKey) {
  switch (key) {
    case "zScore":
      return (
        <span
          className={`text-xs font-semibold ${
            row.zScore <= -1
              ? "text-emerald-600 dark:text-emerald-400"
              : row.zScore >= 1
              ? "text-rose-600 dark:text-rose-400"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          {formatSigned(row.zScore, "σ", 2)}
        </span>
      );
    case "rsi14":
      return (
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {row.rsi14 !== null ? row.rsi14.toFixed(1) : "—"}
        </span>
      );
    case "drawdown52wPct":
      return (
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {row.drawdown52wPct.toFixed(1)}%
        </span>
      );
    case "distFrom52wLowPct":
      return (
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {formatMetricValue(row.distFrom52wLowPct, "distFrom52wLowPct")}
        </span>
      );
    case "distFromMa200Pct":
      return (
        <span
          className={`text-xs font-medium ${
            row.distFromMa200Pct !== null && row.distFromMa200Pct < 0
              ? "text-rose-600 dark:text-rose-400"
              : "text-emerald-600 dark:text-emerald-400"
          }`}
        >
          {formatSigned(row.distFromMa200Pct, "%", 1)}
        </span>
      );
    case "ma50VsMa200Pct":
      return (
        <span
          className={`text-xs font-medium ${
            row.ma50VsMa200Pct === null
              ? "text-slate-400"
              : row.ma50VsMa200Pct < 0
              ? "text-rose-600 dark:text-rose-400"
              : "text-emerald-600 dark:text-emerald-400"
          }`}
        >
          {formatSigned(row.ma50VsMa200Pct, "%", 1)}
        </span>
      );
    case "return1yPct":
      return (
        <span
          className={`text-xs font-medium ${
            row.return1yPct === null
              ? "text-slate-400"
              : row.return1yPct < 0
              ? "text-rose-600 dark:text-rose-400"
              : "text-emerald-600 dark:text-emerald-400"
          }`}
        >
          {formatSigned(row.return1yPct, "%", 1)}
        </span>
      );
    case "rSquared":
      return (
        <span className="text-xs text-slate-700 dark:text-slate-300">
          {row.rSquared.toFixed(2)}
        </span>
      );
    case "volatility1yPct":
      return (
        <span className="text-xs text-slate-700 dark:text-slate-300">
          {row.volatility1yPct !== null ? `${row.volatility1yPct.toFixed(1)}%` : "—"}
        </span>
      );
    default:
      return (
        <span className="text-xs text-slate-700 dark:text-slate-300">
          {formatPrimaryMetricValue(row, key)}
        </span>
      );
  }
}

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    stockRankings.map((r) => ({
      locale,
      slug: r.slug,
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
  const ranking = getRankingBySlug(slug);
  if (!ranking) return {};

  const isZh = typedLocale === "zh-hk";
  const { latestDate, rows } = getSpecializedRanking(ranking.query);
  const top1 = rows[0];
  const top1Metric = top1
    ? formatPrimaryMetricValue(top1, ranking.primaryMetric)
    : "";

  const title = isZh
    ? `${ranking.seoTitlePrefix["zh-hk"]}（${latestDate} 更新）| ${siteConfig.name}`
    : `${ranking.seoTitlePrefix.en} (${latestDate}) | ${siteConfig.name}`;

  const description = top1
    ? isZh
      ? `截至 ${latestDate} 收市：共掃描 ${rows.length} 隻標的，排名首位為 ${top1.name["zh-hk"]}（${ranking.metricLabel["zh-hk"]} ${top1Metric}，收市 ${formatPrice(top1.currentPrice, top1.currency)}）。${ranking.summary["zh-hk"]}`
      : `As of ${latestDate}: ${rows.length} tickers ranked. #1 is ${top1.name.en} (${ranking.metricLabel.en}: ${top1Metric}, close ${formatPrice(top1.currentPrice, top1.currency)}). ${ranking.summary.en}`
    : ranking.summary[typedLocale];

  const canonicalUrl = `${siteConfig.url}/${typedLocale}/rankings/${ranking.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/rankings/${ranking.slug}/`,
        en: `${siteConfig.url}/en/rankings/${ranking.slug}/`,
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

export default async function SpecializedRankingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = locale as Locale;
  const ranking = getRankingBySlug(slug);

  if (!ranking) {
    notFound();
  }

  const isZh = typedLocale === "zh-hk";
  const { latestDate, rows } = getSpecializedRanking(ranking.query);
  const top1 = rows[0];
  const top3 = rows.slice(0, 3);
  const siblings = stockRankings.filter((r) => r.slug !== ranking.slug);

  // Compute Top-10 average of the primary metric for quick statistical context
  const top10Vals = rows
    .slice(0, 10)
    .map((r) => r[ranking.primaryMetric])
    .filter((v): v is number => typeof v === "number" && Number.isFinite(v));
  const top10Avg =
    top10Vals.length > 0
      ? top10Vals.reduce((acc, v) => acc + v, 0) / top10Vals.length
      : null;

  const secondaryColumns = ALL_SECONDARY_COLUMNS.filter(
    (col) => col.key !== ranking.primaryMetric
  );
  const primaryPillClass = getPrimaryPillClasses(ranking.tone);

  const formatMetricNumber = (val: number | null) =>
    formatMetricValue(val, ranking.primaryMetric);

  // Build dynamic lead FAQ referencing real latest date & top-ranked tickers
  const liveFaq = top1
    ? isZh
      ? {
          q: `截至 ${latestDate}，${ranking.shortTitle["zh-hk"]}排名前三的是哪些股票？`,
          a: `截至 ${latestDate} 收市，在全部 ${rows.length} 隻符合條件的標的中，按「${ranking.metricLabel["zh-hk"]}」排名前三分別為：${top3
            .map(
              (r, idx) =>
                `第 ${idx + 1} 名 ${r.name["zh-hk"]}（${formatPrimaryMetricValue(r, ranking.primaryMetric)}，收市 ${formatPriceInline(r.currentPrice, r.currency)}）`
            )
            .join("、")}。以上數據每日收市後自動更新，純屬客觀統計參考，不構成任何投資建議。`,
        }
      : {
          q: `As of ${latestDate}, which stocks lead the ${ranking.shortTitle.en}?`,
          a: `As of ${latestDate} market close across ${rows.length} qualifying tickers, the top 3 by ${ranking.metricLabel.en} are: ${top3
            .map(
              (r, idx) =>
                `#${idx + 1} ${r.name.en} (${formatPrimaryMetricValue(r, ranking.primaryMetric)}, close ${formatPriceInline(r.currentPrice, r.currency)})`
            )
            .join("; ")}. Rankings update automatically each trading day and are strictly objective statistics, not financial advice.`,
        }
    : null;

  const faqItems = liveFaq
    ? [liveFaq, ...ranking.staticFaqs[typedLocale]]
    : ranking.staticFaqs[typedLocale];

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
        name: isZh ? "每日量化排行榜" : "Daily Quantitative Rankings",
        item: `${siteConfig.url}/${typedLocale}/rankings/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: ranking.shortTitle[typedLocale],
        item: `${siteConfig.url}/${typedLocale}/rankings/${ranking.slug}/`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: ranking.h1[typedLocale],
    description: ranking.summary[typedLocale],
    numberOfItems: rows.length,
    itemListElement: rows.slice(0, 20).map((row, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${row.symbol} - ${row.name[typedLocale]} (${ranking.metricLabel[typedLocale]}: ${formatPrimaryMetricValue(row, ranking.primaryMetric)})`,
      url: `${siteConfig.url}/${typedLocale}/regression/${row.slug}/`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb nav */}
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <Link
          href={`/${typedLocale}/rankings/`}
          className="inline-flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {isZh ? "返回全部每日排行榜" : "All Daily Rankings"}
        </Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">
          {ranking.shortTitle[typedLocale]}
        </span>
      </div>

      {/* Hero */}
      <div className="mb-8 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {isZh
            ? `${ranking.badge["zh-hk"]} · 數據截至 ${latestDate}`
            : `${ranking.badge.en} · Data as of ${latestDate}`}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {ranking.h1[typedLocale]}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {ranking.summary[typedLocale]}
        </p>
      </div>

      {/* Summary KPI Strip */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isZh ? "最新數據日期" : "Latest Close Date"}
          </div>
          <div className="mt-1 text-lg font-extrabold tabular-nums text-slate-900 dark:text-white">
            {latestDate}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {isZh ? "每個交易日收市更新" : "Auto-updated daily"}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isZh ? "納入統計標的數" : "Tickers Ranked"}
          </div>
          <div className="mt-1 text-lg font-extrabold tabular-nums text-slate-900 dark:text-white">
            {rows.length}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {isZh ? "恒指成份股及核心美股" : "HSI & Major US Universe"}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isZh ? `排名 #1（${ranking.metricLabel["zh-hk"]}）` : `#1 Ticker (${ranking.metricLabel.en})`}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              {top1 ? top1.symbol : "—"}
            </span>
            <span className="text-sm font-bold tabular-nums text-blue-600 dark:text-blue-400">
              {top1 ? formatPrimaryMetricValue(top1, ranking.primaryMetric) : "—"}
            </span>
          </div>
          <div className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
            {top1 ? top1.name[typedLocale].replace(` (${top1.symbol})`, "") : ""}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {isZh ? "前 10 名平均數值" : "Top 10 Average"}
          </div>
          <div className="mt-1 text-lg font-extrabold tabular-nums text-slate-900 dark:text-white">
            {formatMetricNumber(top10Avg)}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {isZh
              ? `匯率參考 1 USD ≈ ${USD_TO_HKD} HKD`
              : `Ref FX: 1 USD ≈ ${USD_TO_HKD} HKD`}
          </div>
        </div>
      </div>

      {/* Server-Rendered Full HTML Ranking Table (Directly Indexed by Googlebot) */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {isZh
              ? `完整排行榜（共 ${rows.length} 隻 · 按 ${ranking.metricLabel["zh-hk"]} 排序）`
              : `Complete Ranking Table (${rows.length} Tickers · Sorted by ${ranking.metricLabel.en})`}
          </h2>
          <Link
            href={`/${typedLocale}/screener/`}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {isZh ? "自訂多欄位排序篩選 →" : "Custom Multi-Column Screener →"}
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1060px] text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-3 py-3.5 text-center">#</th>
                <th className="px-3 py-3.5">{isZh ? "標的" : "Ticker"}</th>
                <th className="px-2.5 py-3.5 text-right">{isZh ? "最新收市" : "Close"}</th>
                <th className="px-2.5 py-3.5 text-right text-blue-700 dark:text-blue-300">
                  {ranking.metricLabel[typedLocale]}
                </th>
                {secondaryColumns.map((col) => (
                  <th key={col.key} className="px-2.5 py-3.5 text-right">
                    {col.label[typedLocale]}
                  </th>
                ))}
                <th className="px-3 py-3.5 text-right">{isZh ? "通道分析" : "Chart"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((r, index) => {
                const sublabel = formatPrimarySublabel(
                  r,
                  ranking.primaryMetric,
                  isZh
                );
                return (
                  <tr
                    key={r.symbol}
                    className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-3 py-3 text-center text-xs font-bold tabular-nums text-slate-400">
                      {index + 1}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/${typedLocale}/regression/${r.slug}/`}
                          className="font-bold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                        >
                          {r.symbol}
                        </Link>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            r.market === "HK"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {r.market}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {r.name[typedLocale].replace(` (${r.symbol})`, "")}
                      </div>
                    </td>
                    <td className="px-2.5 py-3 text-right font-semibold tabular-nums text-slate-900 dark:text-white">
                      <div>{formatPrice(r.currentPrice, r.currency)}</div>
                      {r.currency === "USD" && (
                        <div className="text-[10px] font-normal text-slate-400">
                          {formatHkdApprox(r.currentPrice)}
                        </div>
                      )}
                    </td>
                    <td className="px-2.5 py-3 text-right tabular-nums">
                      <span
                        className={`inline-block rounded-md px-2 py-0.5 text-xs font-extrabold ${primaryPillClass}`}
                      >
                        {formatPrimaryMetricValue(r, ranking.primaryMetric)}
                      </span>
                      {sublabel && (
                        <div className="mt-0.5 text-[10px] text-slate-400">
                          {sublabel}
                        </div>
                      )}
                    </td>
                    {secondaryColumns.map((col) => (
                      <td
                        key={col.key}
                        className="px-2.5 py-3 text-right tabular-nums"
                      >
                        {renderSecondaryCell(r, col.key)}
                      </td>
                    ))}
                    <td className="px-3 py-3 text-right">
                      <Link
                        href={`/${typedLocale}/regression/${r.slug}/`}
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        {isZh ? "詳情" : "Analyze"}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Methodology & SFC Disclaimer */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          {ranking.methodologyTitle[typedLocale]}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {ranking.methodologyBody[typedLocale]}
        </p>

        {/* FAQs */}
        <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {isZh ? "常見定量分析問題 (FAQ)" : "Frequently Asked Questions"}
          </h2>
          <div className="mt-4 space-y-3">
            {faqItems.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {faq.q}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Concise SFC Compliance Disclaimer */}
        <p className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
          {isZh
            ? "免責聲明：本榜單所有數據均按歷史收市價透過客觀數學公式每日自動計算，僅供統計分析及教育研究用途，絕不構成任何買入、賣出或持有證券之建議。過往統計特徵不代表未來表現。InvestLab 並非香港證監會（SFC）持牌機構。"
            : "Disclaimer: All figures on this page are computed automatically from historical closing prices using objective mathematical formulas for educational and quantitative research only. Nothing here constitutes a recommendation to buy, sell, or hold any security. InvestLab is not licensed by the Hong Kong SFC."}
        </p>
      </section>

      {/* Cross-Links to Sibling Rankings + Screener */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {isZh ? "瀏覽其他每日量化排行榜" : "Explore Other Daily Quantitative Rankings"}
          </h2>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              href={`/${typedLocale}/rankings/`}
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              {isZh ? "排行榜總覽" : "All Rankings"}
            </Link>
            <Link
              href={`/${typedLocale}/screener/`}
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              {isZh ? "互動全市場篩選器 →" : "Interactive Screener →"}
            </Link>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {siblings.map((s) => (
            <Link
              key={s.slug}
              href={`/${typedLocale}/rankings/${s.slug}/`}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs font-bold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50/60 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-300"
            >
              <span className="line-clamp-1">{s.shortTitle[typedLocale]}</span>
              <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
