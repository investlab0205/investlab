import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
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
    title: isZh ? `聯絡我們 | ${siteConfig.name}` : `Contact Us | ${siteConfig.name}`,
    description: isZh
      ? `聯絡 ${siteConfig.name} 團隊：回報計算機問題、建議新增港美股標的或商務合作查詢。`
      : `Contact ${siteConfig.name} for calculator feedback, ticker requests, bug reports, or general inquiries.`,
    alternates: {
      canonical: `${siteConfig.url}/${typedLocale}/contact/`,
      languages: {
        "zh-HK": `${siteConfig.url}/zh-hk/contact/`,
        en: `${siteConfig.url}/en/contact/`,
      },
    },
  };
}

export default async function ContactPage({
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
        <MessageSquare className="h-4 w-4" />
        <span>{isZh ? "聯絡我們" : "Contact"}</span>
      </div>

      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {isZh ? `聯絡 ${siteConfig.name}` : `Contact ${siteConfig.name}`}
      </h1>

      <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
        {isZh
          ? "我們非常歡迎任何關於計算公式核對、介面改進、新增港美股／ETF 回歸通道代號或一般查詢的來信。"
          : "We welcome feedback on our calculators, requests for additional US or Hong Kong stock tickers, bug reports, and general inquiries."}
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isZh ? "電子郵件" : "Email"}
            </div>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-base font-bold text-blue-600 hover:underline dark:text-blue-400"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
          {isZh
            ? "重要提醒：本站不提供一對一投資意見、個股買賣建議或資產管理諮詢，相關投資問題請諮詢香港證監會（SFC）或當地持牌專業顧問。"
            : "Please note: We do not provide personalized financial, investment, or tax advice. For personal investment decisions, please consult a licensed financial advisor."}
        </div>
      </div>
    </article>
  );
}
