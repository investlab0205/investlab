"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, ChevronDown, Globe, Menu, X } from "lucide-react";
import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  href: string;
  label: string;
  exact?: boolean;
  matchPrefixes?: string[];
}

function normalizePath(path: string): string {
  if (!path) return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function buildSwitchedPath(
  pathname: string | null,
  locale: Locale,
  targetLocale: Locale
): string {
  if (!pathname) return `/${targetLocale}/`;
  const localePrefix = new RegExp(`^/${locale}(?=/|$)`);
  const replaced = localePrefix.test(pathname)
    ? pathname.replace(localePrefix, `/${targetLocale}`)
    : `/${targetLocale}/`;
  return replaced.endsWith("/") ? replaced : `${replaced}/`;
}

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dict = getDict(locale);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsMenuRef = useRef<HTMLDivElement>(null);

  const targetLocale: Locale = locale === "zh-hk" ? "en" : "zh-hk";
  const switchedPath = buildSwitchedPath(pathname, locale, targetLocale);

  const toolItems: NavItem[] = [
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
      matchPrefixes: [`/${locale}/regression`],
    },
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
  ];

  const primaryItems: NavItem[] = [
    { href: `/${locale}/`, label: dict.nav.home, exact: true },
    { href: `/${locale}/screener/`, label: dict.nav.screenerTool },
    { href: `/${locale}/rankings/`, label: dict.nav.rankingsTool },
    { href: `/${locale}/guides/`, label: dict.nav.guidesTool },
    { href: `/${locale}/disclaimer/`, label: dict.nav.disclaimer },
  ];

  const isActive = (item: NavItem): boolean => {
    const current = normalizePath(pathname || "");
    const target = normalizePath(item.href);
    if (item.exact) {
      return current === target;
    }
    if (current === target || current.startsWith(`${target}/`)) {
      return true;
    }
    if (item.matchPrefixes) {
      return item.matchPrefixes.some((prefix) => {
        const normPrefix = normalizePath(prefix);
        return current === normPrefix || current.startsWith(`${normPrefix}/`);
      });
    }
    return false;
  };

  const isToolsActive = toolItems.some(isActive);

  // Close menus on route navigation
  useEffect(() => {
    setMobileOpen(false);
    setToolsOpen(false);
  }, [pathname]);

  // Close menus on Escape key
  useEffect(() => {
    if (!mobileOpen && !toolsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setToolsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, toolsOpen]);

  // Close desktop Tools dropdown on outside click
  useEffect(() => {
    if (!toolsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        toolsMenuRef.current &&
        !toolsMenuRef.current.contains(e.target as Node)
      ) {
        setToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [toolsOpen]);

  const toolsLabel = locale === "zh-hk" ? "計算工具" : "Tools";
  const menuToggleLabel = mobileOpen
    ? locale === "zh-hk"
      ? "關閉導覽選單"
      : "Close navigation menu"
    : locale === "zh-hk"
      ? "開啟導覽選單"
      : "Open navigation menu";

  const desktopLinkClass = (active: boolean) =>
    `whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors ${
      active
        ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6 lg:gap-8">
          <Link
            href={`/${locale}/`}
            className="flex shrink-0 items-center gap-2.5 rounded-lg font-bold tracking-tight text-slate-900 transition-opacity hover:opacity-90 dark:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <BarChart3 className="h-4 w-4" />
            </span>
            <span className="text-lg">{siteConfig.name}</span>
          </Link>

          <nav
            aria-label={locale === "zh-hk" ? "主導覽列" : "Main navigation"}
            className="hidden items-center gap-1 text-sm font-medium md:flex lg:gap-1.5"
          >
            <Link
              href={primaryItems[0].href}
              aria-current={isActive(primaryItems[0]) ? "page" : undefined}
              className={desktopLinkClass(isActive(primaryItems[0]))}
            >
              {primaryItems[0].label}
            </Link>

            {/* Desktop Tools Dropdown */}
            <div ref={toolsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setToolsOpen((prev) => !prev)}
                aria-expanded={toolsOpen}
                aria-haspopup="true"
                aria-controls="desktop-tools-menu"
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 transition-colors ${
                  isToolsActive || toolsOpen
                    ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
                }`}
              >
                <span>{toolsLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    toolsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {toolsOpen && (
                <div
                  id="desktop-tools-menu"
                  role="menu"
                  className="absolute left-0 mt-2 w-64 rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-lg ring-1 ring-slate-950/5 dark:border-slate-800 dark:bg-slate-900 dark:ring-white/5"
                >
                  {toolItems.map((item) => {
                    const active = isActive(item);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setToolsOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                          active
                            ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
                            : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {primaryItems.slice(1).map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={desktopLinkClass(active)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={switchedPath}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:px-3 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700/80"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            {dict.nav.switchLang}
          </Link>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuToggleLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700/80 dark:hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-slate-950/30 backdrop-blur-[2px] md:hidden dark:bg-slate-950/60"
          />
          <nav
            id="mobile-nav-menu"
            aria-label={locale === "zh-hk" ? "行動版導覽選單" : "Mobile navigation"}
            className="relative z-40 border-t border-slate-200/80 bg-white shadow-lg md:hidden dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="mx-auto max-h-[calc(100dvh-4rem)] max-w-6xl space-y-4 overflow-y-auto px-4 py-4 sm:px-6">
              <div>
                <p className="px-3.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {toolsLabel}
                </p>
                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {toolItems.map((item) => {
                    const active = isActive(item);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                            active
                              ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
                              : "font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-white"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {primaryItems.map((item) => {
                    const active = isActive(item);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                            active
                              ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300"
                              : "font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-white"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
