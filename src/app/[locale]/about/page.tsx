import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, ShieldCheck, Zap } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";
  return {
    title: isZh ? `關於我們 | ${siteConfig.name}` : `About ${siteConfig.name}`,
    description: isZh
      ? `${siteConfig.name} 是一個獨立運作、免費免登入的港美股與期權量化計算工具平台，致力於提供透明客觀的金融試算與歷史數據分析。`
      : `${siteConfig.name} is an independent, free, login-free suite of quantitative stock, options, dividend, and regression channel calculators for Hong Kong and global investors.`,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/about/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/about/`,
        en: `${siteConfig.url}/en/about/`,
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const isZh = typedLocale === "zh-hk";

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        <BarChart3 className="h-4 w-4" />
        <span>{isZh ? "關於我們" : "About Us"}</span>
      </div>

      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {isZh ? `關於 ${siteConfig.name}` : `About ${siteConfig.name}`}
      </h1>

      <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
        {isZh ? (
          <>
            <p>
              <strong>{siteConfig.name}</strong> 是一個獨立營運的雙語投資計算機與量化分析工具平台，專為香港及全球個人投資者打造。我們的目標很簡單：將原本分散在複雜試算表或昂貴專業軟體裡的數學模型——包括 Black-Scholes 期權定價、到期盈虧曲線與價內機率、股息預扣稅複利、2% 止蝕倉位管理，以及 10 年對數線性回歸通道——化繁為簡，免費開放給所有人使用。
            </p>
            <h2 className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
              我們的核心原則
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>100% 免費且免註冊登入</strong>：所有計算均在你的瀏覽器本地端即時執行，無須綁定券商帳號，也不收集你的個人持倉資料。
              </li>
              <li>
                <strong>客觀數學與數據透明</strong>：全部工具均依據公開標準金融數學公式（OLS 最小平方法、Black-Scholes-Merton、凱利公式）運算，並每日於交易日收市後自動更新 140+ 隻港美股歷史收市價、USD/HKD 匯率與美國國債基準利率。
              </li>
              <li>
                <strong>嚴守獨立教育定位</strong>：本站並非持牌投資顧問機構，絕不提供個股買賣推薦或喊單，只提供客觀的試算工具與統計視角。
              </li>
            </ul>
          </>
        ) : (
          <>
            <p>
              <strong>{siteConfig.name}</strong> is an independent bilingual financial utility platform built for retail investors in Hong Kong and worldwide. Our mission is to make institutional-grade quantitative models—including Black-Scholes option pricing, expiration payoff diagrams, dividend withholding tax modeling, stop-loss position sizing, and 10-year log-linear regression channels—fast, intuitive, and completely free.
            </p>
            <h2 className="pt-2 text-lg font-bold text-slate-900 dark:text-white">
              Our Core Principles
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>100% Free &amp; Login-Free</strong>: Every calculator runs locally in your browser with zero registration required and zero collection of personal portfolio holdings.
              </li>
              <li>
                <strong>Transparent Quantitative Math</strong>: Built on standard financial formulas (OLS regression, Black-Scholes-Merton, Kelly Criterion) with daily auto-updated 10-year price history across 140+ US and Hong Kong stocks and ETFs.
              </li>
              <li>
                <strong>Strictly Educational &amp; Objective</strong>: We are not a licensed financial advisor and never issue buy or sell recommendations—only objective mathematical tools and statistical context.
              </li>
            </ul>
          </>
        )}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
            {isZh ? "立即體驗工具" : "Explore Our Tools"}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {isZh
              ? "查看每日自動更新的港美股 Z-Score 偏離榜或開啟期權模擬器。"
              : "Check the daily HK & US Z-Score screener or launch our options calculator."}
          </p>
          <Link
            href={`/${typedLocale}/screener/`}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {isZh ? "前往每日偏離榜" : "Open Daily Screener"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
            {isZh ? "聯絡與意見回饋" : "Contact & Feedback"}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {isZh
              ? "有任何功能建議、錯誤回報或想新增的股票代號？歡迎聯絡我們。"
              : "Have a feature idea, bug report, or ticker request? Reach out anytime."}
          </p>
          <Link
            href={`/${typedLocale}/contact/`}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            {isZh ? "前往聯絡頁面" : "Contact Us"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
