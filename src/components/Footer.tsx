import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  const toolLinks = [
    {
      href: `/${locale}/tools/options-profit-calculator/`,
      label: dict.nav.optionsTool,
    },
    {
      href: `/${locale}/tools/dividend-fire-calculator/`,
      label: dict.nav.dividendTool,
    },
    {
      href: `/${locale}/tools/black-scholes-greeks/`,
      label: dict.nav.greeksTool,
    },
    {
      href: `/${locale}/tools/regression-channel/`,
      label: dict.nav.regressionTool,
    },
    { href: `/${locale}/screener/`, label: dict.nav.screenerTool },
    { href: `/${locale}/rankings/`, label: dict.nav.rankingsTool },
    {
      href: `/${locale}/tools/position-sizing-calculator/`,
      label: dict.nav.positionTool,
    },
    {
      href: `/${locale}/tools/compound-interest-calculator/`,
      label: dict.nav.compoundTool,
    },
    {
      href: `/${locale}/tools/expected-move-calculator/`,
      label: dict.nav.expectedMoveTool,
    },
    { href: `/${locale}/guides/`, label: dict.nav.guidesTool },
    { href: `/${locale}/#roadmap`, label: dict.home.toolsSectionTitle },
  ];

  const legalLinks = [
    { href: `/${locale}/about/`, label: dict.nav.about },
    { href: `/${locale}/contact/`, label: dict.nav.contact },
    { href: `/${locale}/disclaimer/`, label: dict.nav.disclaimer },
    { href: `/${locale}/privacy/`, label: dict.nav.privacy },
  ];

  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white sm:mt-20 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href={`/${locale}/`}
              className="inline-flex items-center gap-2 rounded-lg font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-90 dark:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white shadow-xs">
                <BarChart3 className="h-4 w-4" />
              </span>
              <span className="text-base">{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {dict.footer.tagline}
            </p>
            <p className="mt-4 max-w-md rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              {dict.footer.disclaimerShort}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="sm:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                {dict.footer.links}
              </h3>
              <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-400">
                {toolLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                {dict.footer.legal}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {dict.footer.copyright}
          </p>
          <p className="text-slate-400 dark:text-slate-500">
            myinvestlab.app · {locale === "zh-hk" ? "香港及全球投資計算工具" : "HK & Global Investing Toolkit"}
          </p>
        </div>
      </div>
    </footer>
  );
}
