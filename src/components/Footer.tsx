import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-white">
                <BarChart3 className="h-4 w-4" />
              </span>
              <span>{siteConfig.name}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {dict.footer.tagline}
            </p>
            <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {dict.footer.disclaimerShort}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {dict.footer.links}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  href={`/${locale}/tools/options-profit-calculator/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.optionsTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tools/dividend-fire-calculator/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.dividendTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tools/black-scholes-greeks/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.greeksTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tools/regression-channel/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.regressionTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/screener/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.screenerTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tools/position-sizing-calculator/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.positionTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/tools/compound-interest-calculator/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.compoundTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/guides/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.guidesTool}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/#roadmap`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.home.toolsSectionTitle}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {dict.footer.legal}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  href={`/${locale}/about/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/contact/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/disclaimer/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.disclaimer}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/privacy/`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {dict.nav.privacy}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. {dict.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
