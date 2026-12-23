"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Globe } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dict = getDict(locale);
  const targetLocale: Locale = locale === "zh-hk" ? "en" : "zh-hk";

  const switchedPath = pathname
    ? pathname.replace(new RegExp(`^/${locale}`), `/${targetLocale}`)
    : `/${targetLocale}/`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            href={`/${locale}/`}
            className="flex items-center gap-2.5 font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <BarChart3 className="h-4 w-4" />
            </span>
            <span className="text-lg">{siteConfig.name}</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
            <Link
              href={`/${locale}/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.home}
            </Link>
            <Link
              href={`/${locale}/tools/options-profit-calculator/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.optionsTool}
            </Link>
            <Link
              href={`/${locale}/tools/dividend-fire-calculator/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.dividendTool}
            </Link>
            <Link
              href={`/${locale}/tools/black-scholes-greeks/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.greeksTool}
            </Link>
            <Link
              href={`/${locale}/tools/regression-channel/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.regressionTool}
            </Link>
            <Link
              href={`/${locale}/screener/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.screenerTool}
            </Link>
            <Link
              href={`/${locale}/tools/position-sizing-calculator/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.positionTool}
            </Link>
            <Link
              href={`/${locale}/guides/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.guidesTool}
            </Link>
            <Link
              href={`/${locale}/disclaimer/`}
              className="transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              {dict.nav.disclaimer}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={switchedPath}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            {dict.nav.switchLang}
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
