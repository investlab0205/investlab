"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  HelpCircle,
  Info,
  Search,
  Share2,
  Upload,
} from "lucide-react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Locale, siteConfig } from "@/config/site";
import ratesData from "@/data/rates.json";
import { getTickerBySymbol } from "@/data/regressionTickers";
import { getDict } from "@/lib/i18n";
import {
  computeRegressionChannel,
  parsePriceCsv,
  PriceBar,
  RegressionMode,
  StatisticalZone,
} from "@/lib/regressionChannel";

interface TickerManifestItem {
  symbol: string;
  name: string;
  zh?: string;
  en?: string;
  market: "US" | "HK";
  currency: "USD" | "HKD";
  file: string;
  lastDate: string;
  lastClose: number;
  count: number;
}

const LOOKBACK_OPTIONS = [
  { days: 60, labelZh: "60日", labelEn: "60D" },
  { days: 126, labelZh: "半年", labelEn: "6M" },
  { days: 252, labelZh: "1年", labelEn: "1Y" },
  { days: 504, labelZh: "2年", labelEn: "2Y" },
  { days: 756, labelZh: "3年", labelEn: "3Y" },
  { days: 1260, labelZh: "5年", labelEn: "5Y" },
  { days: 2520, labelZh: "10年", labelEn: "10Y" },
];

function fmtPrice(val: number, currency: "USD" | "HKD") {
  const prefix = currency === "USD" ? "USD $" : "HK$";
  return `${prefix}${val.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtApproxHkd(usd: number) {
  const hkd = usd * ratesData.usdToHkd;
  return `≈ HK$${hkd.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function zoneStyles(zone: StatisticalZone) {
  switch (zone) {
    case "extreme_low":
      return "border-emerald-500/50 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300";
    case "low":
      return "border-teal-400/50 bg-teal-50/80 text-teal-800 dark:border-teal-500/40 dark:bg-teal-950/40 dark:text-teal-300";
    case "high":
      return "border-amber-400/50 bg-amber-50/80 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-300";
    case "extreme_high":
      return "border-rose-500/50 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-300";
    default:
      return "border-blue-300/60 bg-blue-50/60 text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300";
  }
}

export function RegressionChannelAnalyzer({
  locale,
  initialSymbol = "SPY",
}: {
  locale: Locale;
  initialSymbol?: string;
}) {
  const dict = getDict(locale);
  const t = dict.regressionCalc;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [manifest, setManifest] = useState<TickerManifestItem[]>([]);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(initialSymbol);
  const [customTitle, setCustomTitle] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [marketFilter, setMarketFilter] = useState<"ALL" | "US" | "HK">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currency, setCurrency] = useState<"USD" | "HKD">("USD");
  const [bars, setBars] = useState<PriceBar[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [lookbackDays, setLookbackDays] = useState<number>(504);
  const [customStartDate, setCustomStartDate] = useState<string>("");
  const [mode, setMode] = useState<RegressionMode>("log");
  const [thresholdSigma, setThresholdSigma] = useState<number>(1.5);

  // Load ticker manifest once
  useEffect(() => {
    fetch("/data/prices/index.json")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.tickers)) {
          setManifest(data.tickers);
        }
      })
      .catch(() => {
        setErrorMsg("Unable to load market index.");
      });
  }, []);

  // Load selected ticker JSON on demand
  useEffect(() => {
    if (customTitle) return;
    const item = manifest.find((m) => m.symbol === selectedSymbol);
    const fileName = item ? item.file : `${selectedSymbol}.json`;
    setLoading(true);
    setErrorMsg(null);

    fetch(`/data/prices/${fileName}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((payload) => {
        const parsed: PriceBar[] = (payload.series || []).map(
          ([date, close]: [string, number]) => ({ date, close })
        );
        setBars(parsed);
        setCurrency(payload.currency === "HKD" ? "HKD" : "USD");
        setLoading(false);
      })
      .catch(() => {
        setErrorMsg(`Failed to load ${selectedSymbol} data.`);
        setLoading(false);
      });
  }, [selectedSymbol, manifest, customTitle]);

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const parsed = parsePriceCsv(text);
      if (parsed.length < 15) {
        setErrorMsg(
          locale === "zh-hk"
            ? "CSV 有效收市價少於 15 筆，請確認包含 Date 與 Close 欄位。"
            : "CSV needs at least 15 valid Date & Close rows."
        );
        return;
      }
      setErrorMsg(null);
      setCustomTitle(file.name.replace(/\.csv$/i, "").toUpperCase());
      setCurrency("USD");
      setBars(parsed);
      setLoading(false);
    };
    reader.readAsText(file);
  };

  const analysis = useMemo(() => {
    if (bars.length < 10) return null;
    try {
      return computeRegressionChannel(
        bars,
        lookbackDays,
        mode,
        thresholdSigma,
        customStartDate || null
      );
    } catch {
      return null;
    }
  }, [bars, lookbackDays, mode, thresholdSigma, customStartDate]);

  const earliestDate = bars[0]?.date ?? "";
  const latestSelectableDate =
    bars.length > 10 ? bars[bars.length - 10].date : bars[bars.length - 1]?.date ?? "";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const filteredManifest = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return manifest.filter((item) => {
      if (marketFilter !== "ALL" && item.market !== marketFilter) return false;
      if (!q) return true;
      return (
        item.symbol.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        (item.zh && item.zh.toLowerCase().includes(q)) ||
        (item.en && item.en.toLowerCase().includes(q))
      );
    });
  }, [manifest, marketFilter, searchQuery]);

  const activeName =
    customTitle ??
    manifest.find((m) => m.symbol === selectedSymbol)?.name ??
    selectedSymbol;

  const handleCopyShareLink = () => {
    const meta = getTickerBySymbol(selectedSymbol);
    const shareUrl = meta
      ? `${siteConfig.url}/${locale}/regression/${meta.slug}/`
      : `${siteConfig.url}/${locale}/tools/regression-channel/`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Ticker Picker + CSV Upload */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
            {t.tickerLabel}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {locale === "zh-hk" ? "已複製連結" : "Link Copied"}
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  {locale === "zh-hk" ? "複製分享連結" : "Share Link"}
                </>
              )}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleCsvUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Upload className="h-3.5 w-3.5" />
              {t.uploadCsv}
            </button>
          </div>
        </div>

        {/* Market Filter + Search Bar for 100+ Tickers */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            {(
              [
                ["ALL", locale === "zh-hk" ? `全部 (${manifest.length})` : `All (${manifest.length})`],
                ["HK", locale === "zh-hk" ? "恒指 / 港股" : "HSI / HK"],
                ["US", locale === "zh-hk" ? "美股 / ETF" : "US"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMarketFilter(key)}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                  marketFilter === key
                    ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex min-w-[200px] flex-1 items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
            <Search className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                locale === "zh-hk"
                  ? "搜尋代號或名稱（例如 0823、領展、1299、NVDA）..."
                  : "Search ticker or name (e.g. 0700, HSBC, NVDA)..."
              }
              className="w-full bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />
          </div>
        </div>

        <div className="mt-3 flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
          {filteredManifest.map((item) => {
            const active = !customTitle && selectedSymbol === item.symbol;
            return (
              <button
                key={item.symbol}
                type="button"
                onClick={() => {
                  setCustomTitle(null);
                  setSelectedSymbol(item.symbol);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                <span>{item.symbol}</span>
                {item.zh && locale === "zh-hk" && (
                  <span
                    className={`text-[11px] font-normal ${
                      active ? "text-blue-100" : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {item.zh}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Lookback & Model Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.lookbackLabel}:
            </span>
            {LOOKBACK_OPTIONS.map((opt) => {
              const active = !customStartDate && lookbackDays === opt.days;
              const handleCopyShareLink = () => {
    const meta = getTickerBySymbol(selectedSymbol);
    const shareUrl = meta
      ? `${siteConfig.url}/${locale}/regression/${meta.slug}/`
      : `${siteConfig.url}/${locale}/tools/regression-channel/`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
                <button
                  key={opt.days}
                  type="button"
                  onClick={() => {
                    setCustomStartDate("");
                    setLookbackDays(opt.days);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    active
                      ? "bg-slate-900 text-white dark:bg-blue-600"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {locale === "zh-hk" ? opt.labelZh : opt.labelEn}
                </button>
              );
            })}

            {/* Custom Start Date Picker */}
            <div className="ml-1 flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.customStartLabel}:
              </span>
              <input
                type="date"
                min={earliestDate}
                max={latestSelectableDate}
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className={`rounded-lg border px-2 py-1 text-xs font-semibold outline-none tabular-nums transition ${
                  customStartDate
                    ? "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300"
                    : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              />
              {customStartDate && (
                <button
                  type="button"
                  onClick={() => setCustomStartDate("")}
                  className="rounded-md px-1.5 py-1 text-[11px] font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  {t.clearCustomStart}
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.modeLabel}:
            </span>
            <div className="inline-flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode("log")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  mode === "log"
                    ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {t.modeLog}
              </button>
              <button
                type="button"
                onClick={() => setMode("linear")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  mode === "linear"
                    ? "bg-white text-blue-700 shadow-xs dark:bg-slate-950 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {t.modeLinear}
              </button>
            </div>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
          {errorMsg}
        </div>
      )}

      {loading || !analysis ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Loading historical series...
        </div>
      ) : (
        <>
          {/* Objective Statistical Zone Banner */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4 ${zoneStyles(
              analysis.zone
            )}`}
          >
            <div className="flex items-center gap-2.5">
              <Activity className="h-5 w-5 shrink-0" />
              <div>
                <div className="text-sm font-extrabold">
                  {customTitle ?? selectedSymbol} · {activeName}
                </div>
                <div className="text-xs opacity-90">
                  {t.zones[analysis.zone]} · ({analysis.startDate} → {analysis.endDate},{" "}
                  {analysis.totalBarsUsed}{" "}
                  {locale === "zh-hk" ? "個交易日" : "trading days"})
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5 text-right">
              <div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {analysis.currentPercentilePct.toFixed(1)}%
                </div>
                <div className="text-[11px] font-semibold opacity-80">
                  {t.percentileLabel}
                </div>
              </div>
              <div className="border-l border-current/20 pl-5">
                <div className="text-2xl font-extrabold tabular-nums">
                  {analysis.currentZScore > 0 ? "+" : ""}
                  {analysis.currentZScore.toFixed(2)}σ
                </div>
                <div className="text-[11px] font-semibold opacity-80">
                  {t.kpis.zScore}
                </div>
              </div>
            </div>
          </div>

          {/* 5 KPI Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.currentPrice}
              </div>
              <div className="mt-1 text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {fmtPrice(analysis.currentPrice, currency)}
              </div>
              {currency === "USD" && (
                <div className="text-[11px] text-slate-400 tabular-nums">
                  {fmtApproxHkd(analysis.currentPrice)}
                </div>
              )}
              <div className="mt-1 text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                {locale === "zh-hk"
                  ? `${analysis.endDate} 收市`
                  : `Close: ${analysis.endDate}`}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.meanPrice}
              </div>
              <div className="mt-1 text-lg font-extrabold text-blue-700 tabular-nums dark:text-blue-400">
                {fmtPrice(analysis.currentMean, currency)}
              </div>
              {currency === "USD" && (
                <div className="text-[11px] text-slate-400 tabular-nums">
                  {fmtApproxHkd(analysis.currentMean)}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.toMean}
              </div>
              <div
                className={`mt-1 text-lg font-extrabold tabular-nums ${
                  analysis.reversionToMeanPct >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {analysis.reversionToMeanPct > 0 ? "+" : ""}
                {analysis.reversionToMeanPct.toFixed(1)}%
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.rSquared}
              </div>
              <div className="mt-1 text-lg font-extrabold text-slate-900 tabular-nums dark:text-white">
                {analysis.rSquared.toFixed(2)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.kpis.annualSlope}
              </div>
              <div
                className={`mt-1 text-lg font-extrabold tabular-nums ${
                  analysis.annualizedSlopePct >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {analysis.annualizedSlopePct > 0 ? "+" : ""}
                {analysis.annualizedSlopePct.toFixed(1)}% / yr
              </div>
            </div>
          </div>

          {/* Interactive Regression Channel Chart */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.chart.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {t.chart.subtitle}
            </p>

            <div className="mt-6 h-80 w-full sm:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={analysis.points}
                  margin={{ top: 14, right: 20, left: 10, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    minTickGap={40}
                  />
                  <YAxis
                    domain={["auto", "auto"]}
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    width={84}
                    tickFormatter={(v) =>
                      currency === "USD" ? `USD $${v}` : `HK$${v}`
                    }
                  />
                  <Tooltip
                    formatter={(val: number) => fmtPrice(val, currency)}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                  <Line type="monotone" dataKey="p90" name="90%" stroke="#e11d48" strokeDasharray="4 4" strokeWidth={1.5} dot={false} />
                  <Line type="monotone" dataKey="p80" name="80%" stroke="#f97316" strokeDasharray="3 4" strokeWidth={1.2} dot={false} />
                  <Line type="monotone" dataKey="p70" name="70%" stroke="#f59e0b" strokeDasharray="2 4" strokeWidth={1.1} dot={false} />
                  <Line type="monotone" dataKey="p60" name="60%" stroke="#eab308" strokeDasharray="2 4" strokeWidth={1} dot={false} />
                  <Line type="monotone" dataKey="p50" name={t.chart.mean} stroke="#64748b" strokeDasharray="6 4" strokeWidth={1.8} dot={false} />
                  <Line type="monotone" dataKey="p40" name="40%" stroke="#38bdf8" strokeDasharray="2 4" strokeWidth={1} dot={false} />
                  <Line type="monotone" dataKey="p30" name="30%" stroke="#06b6d4" strokeDasharray="2 4" strokeWidth={1.1} dot={false} />
                  <Line type="monotone" dataKey="p20" name="20%" stroke="#14b8a6" strokeDasharray="3 4" strokeWidth={1.2} dot={false} />
                  <Line type="monotone" dataKey="p10" name="10%" stroke="#059669" strokeDasharray="4 4" strokeWidth={1.5} dot={false} />
                  <Line type="monotone" dataKey="close" name={t.chart.close} stroke="#1d4ed8" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Historical Mean-Reversion Stats */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.backtest.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t.backtest.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.backtest.thresholdLabel}
                </span>
                {[1.5, 2.0].map((th) => (
                  <button
                    key={th}
                    type="button"
                    onClick={() => setThresholdSigma(th)}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                      thresholdSigma === th
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    -{th.toFixed(1)}σ
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.backtest.episodes}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums dark:text-white">
                  {analysis.reversionStats.episodesCount}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.backtest.avgDays}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-blue-700 tabular-nums dark:text-blue-400">
                  {analysis.reversionStats.avgDaysToRevert}{" "}
                  <span className="text-xs font-medium text-slate-500">
                    {t.backtest.daysUnit}
                  </span>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.backtest.avgReturn}
                </div>
                <div
                  className={`mt-1 text-2xl font-extrabold tabular-nums ${
                    analysis.reversionStats.episodesCount > 0 &&
                    analysis.reversionStats.avgReturnPct < 0
                      ? "text-rose-600 dark:text-rose-400"
                      : "text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  {analysis.reversionStats.episodesCount > 0
                    ? `${analysis.reversionStats.avgReturnPct > 0 ? "+" : ""}${analysis.reversionStats.avgReturnPct.toFixed(1)}%`
                    : "—"}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 text-xs text-slate-600 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{t.backtest.disclaimer}</span>
            </div>
          </section>
        </>
      )}

      {/* TradingView & Options Funnel */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200/80 bg-gradient-to-r from-blue-50/80 via-white to-emerald-50/50 p-6 dark:border-blue-900/50 dark:from-blue-950/30 dark:via-slate-900 dark:to-emerald-950/20">
        <div className="max-w-xl">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.funnel.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {t.funnel.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href={`/${locale}/tools/options-profit-calculator/`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            {t.funnel.optBtn}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/${locale}/tools/black-scholes-greeks/`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {dict.nav.greeksTool}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {t.faqTitle}
          </h3>
        </div>
        <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
          {t.faqs.map((faq, i) => (
            <div key={i} className="py-4 first:pt-0 last:pb-0">
              <h4 className="font-semibold text-slate-900 dark:text-white">
                {faq.q}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
