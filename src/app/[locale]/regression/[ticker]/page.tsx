import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RegressionChannelAnalyzer } from "@/components/RegressionChannelAnalyzer";
import { Locale, SEO_YEAR, siteConfig } from "@/config/site";
import ratesData from "@/data/rates.json";
import {
  getTickerBySlug,
  RegressionTickerMeta,
  regressionTickers,
} from "@/data/regressionTickers";
import { StatisticalZone } from "@/lib/regressionChannel";
import {
  getTickerQuantitativeReport,
  TickerHorizonSummary,
} from "@/lib/tickerReport";

const USD_TO_HKD = ratesData.usdToHkd || 7.8;

function formatPrice(value: number, currency: "USD" | "HKD"): string {
  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return currency === "HKD" ? `HK$${formatted}` : `USD $${formatted}`;
}

function formatPriceWithHkdRef(value: number, currency: "USD" | "HKD"): string {
  const base = formatPrice(value, currency);
  if (currency === "HKD") return base;
  const hkd = (value * USD_TO_HKD).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${base} (≈ HK$${hkd})`;
}

function formatSigned(value: number, suffix = ""): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}${suffix}`;
}

function getZoneLabel(zone: StatisticalZone, isZh: boolean): string {
  switch (zone) {
    case "extreme_low":
      return isZh ? "極端偏低區間 (≤ -2σ)" : "Statistical Extreme Low (≤ -2σ)";
    case "low":
      return isZh ? "偏低區間 (-2σ 至 -1σ)" : "Statistical Low Zone (-2σ to -1σ)";
    case "high":
      return isZh ? "偏高區間 (+1σ 至 +2σ)" : "Statistical High Zone (+1σ to +2σ)";
    case "extreme_high":
      return isZh ? "極端偏高區間 (≥ +2σ)" : "Statistical Extreme High (≥ +2σ)";
    default:
      return isZh ? "常態中性區間 (-1σ 至 +1σ)" : "Statistical Neutral Zone (-1σ to +1σ)";
  }
}

function getZoneBadgeClasses(zone: StatisticalZone): string {
  switch (zone) {
    case "extreme_low":
    case "low":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300";
    case "extreme_high":
    case "high":
      return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300";
    default:
      return "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
  }
}

function getPeerTickers(item: RegressionTickerMeta): RegressionTickerMeta[] {
  const sameMarket = regressionTickers.filter((t) => t.market === item.market);
  const idx = sameMarket.findIndex((t) => t.slug === item.slug);
  if (sameMarket.length <= 24 || idx === -1) return sameMarket;

  const selected = new Map<string, RegressionTickerMeta>();
  // Include top 6 leaders from the same market
  for (let i = 0; i < Math.min(6, sameMarket.length); i++) {
    selected.set(sameMarket[i].slug, sameMarket[i]);
  }
  // Include a deterministic rotating window of neighbors around this ticker
  for (let offset = -9; offset <= 9; offset++) {
    const pos = (idx + offset + sameMarket.length) % sameMarket.length;
    selected.set(sameMarket[pos].slug, sameMarket[pos]);
    if (selected.size >= 24) break;
  }
  return Array.from(selected.values());
}

export function generateStaticParams() {
  return siteConfig.locales.flatMap((locale) =>
    regressionTickers.map((t) => ({
      locale,
      ticker: t.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; ticker: string }>;
}): Promise<Metadata> {
  const { locale, ticker } = await params;
  const typedLocale = locale as Locale;
  const item = getTickerBySlug(ticker);
  if (!item) return {};

  const isZh = typedLocale === "zh-hk";
  const report = getTickerQuantitativeReport(item.symbol);
  const shortCode =
    item.market === "HK" ? item.symbol.replace(/\.HK$/i, "") : item.symbol;
  const cleanZhName = item.name["zh-hk"].replace(/\s*\([^)]+\)\s*$/, "");
  const cleanEnName = item.name.en.replace(/\s*\([^)]+\)\s*$/, "");

  const title = isZh
    ? `${shortCode} ${cleanZhName} 股價走勢與 10年回歸通道分析 (${SEO_YEAR} 每日更新) | ${siteConfig.name}`
    : item.market === "HK"
    ? `${item.symbol} (${cleanEnName}) Stock Price & 10-Year Regression Channel (Daily) | ${siteConfig.name}`
    : `${item.symbol} Stock Price & 10-Year Regression Channel Z-Score (Daily) | ${siteConfig.name}`;

  const description = report
    ? isZh
      ? `${shortCode} ${cleanZhName}（${item.symbol}）最新股價收報 ${formatPrice(report.latestClose, report.currency)}（${report.latestDate}），2年對數回歸 Z-Score 為 ${formatSigned(report.horizon2Y.zScore, "σ")}（常態分位 ${report.horizon2Y.percentilePct.toFixed(1)}%），中軸參考價 ${formatPrice(report.horizon2Y.p50, report.currency)}。免費查看 10 年回歸通道與歷史回歸統計。`
      : `${item.symbol} (${cleanEnName}) latest stock price ${formatPrice(report.latestClose, report.currency)} (${report.latestDate}): 2Y OLS log-regression Z-Score ${formatSigned(report.horizon2Y.zScore, "σ")} (${report.horizon2Y.percentilePct.toFixed(1)}% normal percentile), mean ${formatPrice(report.horizon2Y.p50, report.currency)}. Free 10Y channel & reversion stats.`
    : isZh
    ? `免費查看 ${shortCode} ${cleanZhName}（${item.symbol}）股價走勢、10 年真實日線對數回歸通道、每 10% 機率分位帶、即時 Z-Score、R² 趨勢擬合度與歷史觸軌回歸統計。`
    : `Free 10-year daily OLS log-linear regression channel and stock price trend for ${item.symbol} (${cleanEnName}): 10% probability decile bands, Z-Score, R², and historical reversion stats.`;

  const canonicalUrl = `${siteConfig.url}/${typedLocale}/regression/${item.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/regression/${item.slug}/`,
        en: `${siteConfig.url}/en/regression/${item.slug}/`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: "article",
    },
  };
}

export default async function TickerRegressionPage({
  params,
}: {
  params: Promise<{ locale: string; ticker: string }>;
}) {
  const { locale, ticker } = await params;
  const typedLocale = locale as Locale;
  const item = getTickerBySlug(ticker);

  if (!item) {
    notFound();
  }

  const isZh = typedLocale === "zh-hk";
  const shortCode =
    item.market === "HK" ? item.symbol.replace(/\.HK$/i, "") : item.symbol;
  const cleanZhName = item.name["zh-hk"].replace(/\s*\([^)]+\)\s*$/, "");
  const cleanEnName = item.name.en.replace(/\s*\([^)]+\)\s*$/, "");
  const report = getTickerQuantitativeReport(item.symbol);
  const peers = getPeerTickers(item);

  const h2 = report?.horizon2Y;
  const h5 = report?.horizon5Y;

  const formatHorizonLabel = (h: TickerHorizonSummary, targetYears: number) => {
    if (isZh) {
      return h.barsUsed < targetYears * 240
        ? `約 ${h.yearsApprox.toFixed(1)} 年（${h.barsUsed.toLocaleString()} 個交易日）`
        : `${targetYears} 年（${h.barsUsed.toLocaleString()} 個交易日）`;
    }
    return h.barsUsed < targetYears * 240
      ? `~${h.yearsApprox.toFixed(1)}Y (${h.barsUsed.toLocaleString()} bars)`
      : `${targetYears}Y (${h.barsUsed.toLocaleString()} bars)`;
  };

  const faqItems =
    report && h2 && h5
      ? isZh
        ? [
            {
              q: `${item.name["zh-hk"]} 目前在 2 年線性回歸通道中處於什麼統計位置？`,
              a: `截至 ${report.latestDate}，${item.name["zh-hk"]} 最新收市價為 ${formatPriceWithHkdRef(report.latestClose, report.currency)}。在 2 年（${h2.barsUsed} 個交易日）對數線性回歸模型中，其 Z-Score 為 ${formatSigned(h2.zScore, "σ")}，對應常態機率分位約 ${h2.percentilePct.toFixed(1)}%，屬於「${getZoneLabel(h2.zone, true)}」。當前回歸中軸（50% 分位）參考價為 ${formatPriceWithHkdRef(h2.p50, report.currency)}，收市價距離中軸的統計差距為 ${formatSigned(h2.reversionToMeanPct, "%")}。`,
            },
            {
              q: `${item.name["zh-hk"]} 的 10% 與 90% 常態機率分位通道參考價是多少？`,
              a: `按最新 2 年對數回歸通道計算，${item.symbol} 的 10% 較低分位線（-1.28σ）參考價為 ${formatPriceWithHkdRef(h2.p10, report.currency)}，50% 中軸為 ${formatPriceWithHkdRef(h2.p50, report.currency)}，90% 較高分位線（+1.28σ）參考價為 ${formatPriceWithHkdRef(h2.p90, report.currency)}。若拉長至 ${h5.yearsApprox.toFixed(1)} 年（${h5.barsUsed} 個交易日）視角，中軸為 ${formatPriceWithHkdRef(h5.p50, report.currency)}，Z-Score 為 ${formatSigned(h5.zScore, "σ")}。`,
            },
            {
              q: `${item.name["zh-hk"]} 過去跌破 -1.5σ 後回到回歸中軸的歷史統計如何？`,
              a:
                h5.reversionStats.episodesCount > 0
                  ? `在過去 ${h5.barsUsed} 個交易日（${h5.startDate} 至 ${h5.endDate}）的對數回歸通道中，${item.symbol} 共有 ${h5.reversionStats.episodesCount} 次收市價觸及或低於 -1.5σ 後成功重返回歸中軸（0σ）的完整歷史樣本，平均需時約 ${h5.reversionStats.avgDaysToRevert} 個交易日，期間由觸軌日收市至重返中軸的平均帳面變幅為 ${formatSigned(h5.reversionStats.avgReturnPct, "%")}。以上數據純屬歷史統計觀察，不代表未來表現，亦不構成任何投資建議。`
                  : `在過去 ${h5.barsUsed} 個交易日（${h5.startDate} 至 ${h5.endDate}）的對數回歸通道中，${item.symbol} 暫未錄得跌破 -1.5σ 後再完整重返中軸（0σ）的閉環樣本，反映其價格波動多維持於較窄區間或處於單邊趨勢中。此結果純屬歷史統計，不構成任何投資建議。`,
            },
          ]
        : [
            {
              q: `Where does ${item.name.en} currently sit inside its 2-year linear regression channel?`,
              a: `As of ${report.latestDate}, ${item.name.en} closed at ${formatPriceWithHkdRef(report.latestClose, report.currency)}. Inside its 2-year (${h2.barsUsed} trading days) OLS log-linear regression channel, its Z-Score is ${formatSigned(h2.zScore, "σ")} (${h2.percentilePct.toFixed(1)}% normal distribution percentile), placing it in the ${getZoneLabel(h2.zone, false)}. The current 50% regression median is ${formatPriceWithHkdRef(h2.p50, report.currency)} (${formatSigned(h2.reversionToMeanPct, "%")} distance to mean).`,
            },
            {
              q: `What are the 10% and 90% probability channel levels for ${item.symbol}?`,
              a: `Based on the 2-year log-linear regression model, the 10% lower decile band (-1.28σ) is ${formatPriceWithHkdRef(h2.p10, report.currency)}, the 50% median is ${formatPriceWithHkdRef(h2.p50, report.currency)}, and the 90% upper decile band (+1.28σ) is ${formatPriceWithHkdRef(h2.p90, report.currency)}. Over the longer ${h5.yearsApprox.toFixed(1)}-year window (${h5.barsUsed} bars), the median is ${formatPriceWithHkdRef(h5.p50, report.currency)} with a Z-Score of ${formatSigned(h5.zScore, "σ")}.`,
            },
            {
              q: `How often has ${item.symbol} historically reverted to the mean after dipping below -1.5σ?`,
              a:
                h5.reversionStats.episodesCount > 0
                  ? `Across the ${h5.barsUsed}-bar window (${h5.startDate} to ${h5.endDate}), ${item.symbol} recorded ${h5.reversionStats.episodesCount} completed historical episode(s) where price closed at or below -1.5σ and later returned to the regression mean (0σ), taking an average of ${h5.reversionStats.avgDaysToRevert} trading days with an average move of ${formatSigned(h5.reversionStats.avgReturnPct, "%")}. These figures are strictly historical statistics and do not constitute investment advice.`
                  : `Across the ${h5.barsUsed}-bar window (${h5.startDate} to ${h5.endDate}), ${item.symbol} recorded 0 completed historical episodes of dipping below -1.5σ and reverting to 0σ. This is strictly a historical statistical observation and not investment advice.`,
            },
          ]
      : [];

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
        name: isZh ? "每日偏離排行榜" : "Daily Deviation Screener",
        item: `${siteConfig.url}/${typedLocale}/screener/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name[typedLocale],
        item: `${siteConfig.url}/${typedLocale}/regression/${item.slug}/`,
      },
    ],
  };

  const faqSchema =
    faqItems.length > 0
      ? {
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
        }
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
          {isZh
            ? `${item.market === "HK" ? "港股" : "美股"} 10 年真實日線 · 均值回歸定量分析`
            : `${item.market} 10-Year Daily Data · Mean Reversion Channel`}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {isZh
            ? `${shortCode} ${cleanZhName} 股價走勢：10年線性回歸通道與 Z-Score 分析`
            : `${item.symbol} (${cleanEnName}) Stock Price & 10-Year Regression Channel`}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {item.blurb[typedLocale]}
        </p>
      </div>

      <RegressionChannelAnalyzer
        locale={typedLocale}
        initialSymbol={item.symbol}
      />

      {/* Server-Rendered Daily Quantitative Report (Unique Static HTML per Ticker) */}
      {report && h2 && h5 && (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {isZh
                  ? `每日自動更新定量摘要 · 數據截至 ${report.latestDate}`
                  : `Daily Quantitative Summary · Data as of ${report.latestDate}`}
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                {isZh
                  ? `${item.name["zh-hk"]}：2 年與 5 年對數線性回歸通道數據報告`
                  : `${item.name.en}: 2-Year & 5-Year Log-Linear Regression Report`}
              </h2>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {isZh
                  ? `收錄歷史日線範圍：${report.earliestDate} 至 ${report.latestDate}（共 ${report.totalBarsAvailable.toLocaleString()} 個交易日）`
                  : `Historical daily coverage: ${report.earliestDate} to ${report.latestDate} (${report.totalBarsAvailable.toLocaleString()} trading days)`}
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isZh ? "最新收市價" : "Latest Close"} ({report.latestDate})
              </div>
              <div className="mt-0.5 text-xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                {formatPrice(report.latestClose, report.currency)}
              </div>
              {report.currency === "USD" && (
                <div className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                  ≈ HK$
                  {(report.latestClose * USD_TO_HKD).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  (1 USD ≈ {USD_TO_HKD} HKD)
                </div>
              )}
              <span
                className={`mt-2 inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getZoneBadgeClasses(h2.zone)}`}
              >
                {getZoneLabel(h2.zone, isZh)}
              </span>
            </div>
          </div>

          {/* 2Y vs 5Y Comparison Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-semibold">
                    {isZh ? "定量統計指標（對數 OLS）" : "Quantitative Metric (Log OLS)"}
                  </th>
                  <th className="py-2.5 px-4 font-semibold">
                    {formatHorizonLabel(h2, 2)}
                  </th>
                  <th className="py-2.5 pl-4 font-semibold">
                    {formatHorizonLabel(h5, 5)}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "當前偏離值 (Z-Score)" : "Current Z-Score"}
                  </td>
                  <td className="py-2.5 px-4 font-bold tabular-nums">
                    {formatSigned(h2.zScore, "σ")}
                  </td>
                  <td className="py-2.5 pl-4 font-bold tabular-nums">
                    {formatSigned(h5.zScore, "σ")}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "常態分佈機率分位" : "Normal Distribution Percentile"}
                  </td>
                  <td className="py-2.5 px-4 tabular-nums">
                    {h2.percentilePct.toFixed(1)}%
                  </td>
                  <td className="py-2.5 pl-4 tabular-nums">
                    {h5.percentilePct.toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "10% 較低分位參考價 (-1.28σ)" : "10% Lower Decile Band (-1.28σ)"}
                  </td>
                  <td className="py-2.5 px-4 tabular-nums">
                    {formatPriceWithHkdRef(h2.p10, report.currency)}
                  </td>
                  <td className="py-2.5 pl-4 tabular-nums">
                    {formatPriceWithHkdRef(h5.p10, report.currency)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "50% 回歸中軸參考價 (0σ)" : "50% Regression Median (0σ)"}
                  </td>
                  <td className="py-2.5 px-4 font-semibold tabular-nums">
                    {formatPriceWithHkdRef(h2.p50, report.currency)}
                  </td>
                  <td className="py-2.5 pl-4 font-semibold tabular-nums">
                    {formatPriceWithHkdRef(h5.p50, report.currency)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "90% 較高分位參考價 (+1.28σ)" : "90% Upper Decile Band (+1.28σ)"}
                  </td>
                  <td className="py-2.5 px-4 tabular-nums">
                    {formatPriceWithHkdRef(h2.p90, report.currency)}
                  </td>
                  <td className="py-2.5 pl-4 tabular-nums">
                    {formatPriceWithHkdRef(h5.p90, report.currency)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "距離回歸中軸差距" : "Distance to Regression Mean"}
                  </td>
                  <td className="py-2.5 px-4 tabular-nums">
                    {formatSigned(h2.reversionToMeanPct, "%")}
                  </td>
                  <td className="py-2.5 pl-4 tabular-nums">
                    {formatSigned(h5.reversionToMeanPct, "%")}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "趨勢擬合度 (R²)" : "Trend Fit (R²)"}
                  </td>
                  <td className="py-2.5 px-4 tabular-nums">
                    {h2.rSquared.toFixed(3)}
                  </td>
                  <td className="py-2.5 pl-4 tabular-nums">
                    {h5.rSquared.toFixed(3)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {isZh ? "年化對數趨勢斜率" : "Annualized Trend Slope"}
                  </td>
                  <td className="py-2.5 px-4 tabular-nums">
                    {formatSigned(h2.annualizedSlopePct, "%")} /{" "}
                    {isZh ? "年" : "yr"}
                  </td>
                  <td className="py-2.5 pl-4 tabular-nums">
                    {formatSigned(h5.annualizedSlopePct, "%")} /{" "}
                    {isZh ? "年" : "yr"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Historical Mean Reversion Summary Box */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
            <h3 className="font-bold text-slate-900 dark:text-white">
              {isZh
                ? `歷史觸軌均值回歸統計（-1.5σ 閾值）`
                : `Historical Mean-Reversion Statistics (-1.5σ Threshold)`}
            </h3>
            <p className="mt-1.5">
              {isZh
                ? `在 2 年窗口（${h2.startDate} 至 ${h2.endDate}）內，${item.symbol} 共錄得 ${h2.reversionStats.episodesCount} 次跌破 -1.5σ 後重返中軸的歷史樣本${
                    h2.reversionStats.episodesCount > 0
                      ? `（平均需時 ${h2.reversionStats.avgDaysToRevert} 個交易日，平均變幅 ${formatSigned(h2.reversionStats.avgReturnPct, "%")}）`
                      : ""
                  }；在 ${h5.yearsApprox.toFixed(1)} 年窗口（${h5.startDate} 至 ${h5.endDate}）內，則共錄得 ${h5.reversionStats.episodesCount} 次完整回歸樣本${
                    h5.reversionStats.episodesCount > 0
                      ? `（平均需時 ${h5.reversionStats.avgDaysToRevert} 個交易日，平均變幅 ${formatSigned(h5.reversionStats.avgReturnPct, "%")}）`
                      : ""
                  }。`
                : `Over the 2-year window (${h2.startDate} to ${h2.endDate}), ${item.symbol} recorded ${h2.reversionStats.episodesCount} completed mean-reversion episode(s) from -1.5σ back to 0σ${
                    h2.reversionStats.episodesCount > 0
                      ? ` (avg ${h2.reversionStats.avgDaysToRevert} trading days, avg move ${formatSigned(h2.reversionStats.avgReturnPct, "%")})`
                      : ""
                  }; over the ${h5.yearsApprox.toFixed(1)}-year window (${h5.startDate} to ${h5.endDate}), it recorded ${h5.reversionStats.episodesCount} episode(s)${
                    h5.reversionStats.episodesCount > 0
                      ? ` (avg ${h5.reversionStats.avgDaysToRevert} trading days, avg move ${formatSigned(h5.reversionStats.avgReturnPct, "%")})`
                      : ""
                  }.`}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {isZh
                ? "免責聲明：以上通道價格、Z-Score、分位數及歷史回歸次數均由歷史收市價透過最小二乘法（OLS）自動運算，純屬客觀統計及教學研究用途，不構成任何買賣建議、招攬或未來回報保證。"
                : "Disclaimer: All channel levels, Z-Scores, percentiles, and historical reversion counts are computed strictly from historical closing prices via OLS regression for educational and quantitative research purposes only, and do not constitute investment advice."}
            </p>
          </div>

          {/* Dynamic Ticker-Specific FAQs */}
          {faqItems.length > 0 && (
            <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh
                  ? `${item.name["zh-hk"]} 常見定量分析問題`
                  : `Frequently Asked Quantitative Questions for ${item.symbol}`}
              </h3>
              <div className="mt-4 space-y-3">
                {faqItems.map((faq, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {faq.q}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Internal links to peer ticker pages + full HSI/US screener */}
      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {isZh
              ? "瀏覽其他恒指成份股與美股 10 年回歸通道"
              : "Explore Other HSI & US 10-Year Regression Channels"}
          </h2>
          <Link
            href={`/${typedLocale}/screener/`}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {isZh ? "查看全部每日偏離排行榜 →" : "View Full Daily Screener →"}
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {peers.map((t) => {
            const active = t.slug === item.slug;
            return (
              <Link
                key={t.slug}
                href={`/${typedLocale}/regression/${t.slug}/`}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {t.symbol} · {t.name[typedLocale].replace(` (${t.symbol})`, "")}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
