import type { MetadataRoute } from "next";
import { Locale, siteConfig, toolsRoadmap } from "@/config/site";
import { quantGuides } from "@/data/guides";
import { stockRankings } from "@/data/rankings";
import { regressionTickers } from "@/data/regressionTickers";
import { seoLandingPages } from "@/data/seoPages";

export const dynamic = "force-static";

function buildCanonicalUrl(locale: Locale, routePath = ""): string {
  const cleanSegment = routePath.replace(/^\/+|\/+$/g, "");
  return cleanSegment
    ? `${siteConfig.url}/${locale}/${cleanSegment}/`
    : `${siteConfig.url}/${locale}/`;
}

function buildLanguageAlternates(
  routePath = ""
): NonNullable<MetadataRoute.Sitemap[number]["alternates"]> {
  return {
    languages: {
      "zh-HK": buildCanonicalUrl("zh-hk", routePath),
      en: buildCanonicalUrl("en", routePath),
      "x-default": buildCanonicalUrl(siteConfig.defaultLocale, routePath),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const pushBilingualRoute = (
    routePath: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number
  ) => {
    const alternates = buildLanguageAlternates(routePath);
    for (const locale of siteConfig.locales) {
      entries.push({
        url: buildCanonicalUrl(locale, routePath),
        lastModified: now,
        changeFrequency,
        priority,
        alternates,
      });
    }
  };

  // Homepage
  pushBilingualRoute("", "daily", 1.0);

  // Daily Z-Score Market Screener
  pushBilingualRoute("screener", "daily", 0.95);

  // Daily Quantitative Stock Rankings Hub & 8 Specialized Rankings
  pushBilingualRoute("rankings", "daily", 0.95);
  for (const ranking of stockRankings) {
    pushBilingualRoute(`rankings/${ranking.slug}`, "daily", 0.9);
  }

  // Live Quantitative & Investing Tools
  for (const tool of toolsRoadmap.filter((t) => t.status === "live")) {
    const freq = tool.slug === "regression-channel" ? "daily" : "weekly";
    pushBilingualRoute(`tools/${tool.slug}`, freq, 0.9);
  }

  // Programmatic SEO Comparison & Strategy Pages
  for (const page of seoLandingPages) {
    pushBilingualRoute(`compare/${page.slug}`, "weekly", 0.85);
  }

  // Dedicated Stock & ETF 10-Year Regression Channel SEO Pages (all HSI & US tickers)
  for (const ticker of regressionTickers) {
    pushBilingualRoute(`regression/${ticker.slug}`, "daily", 0.85);
  }

  // Guides Hub & Bilingual Topic Cluster Articles
  pushBilingualRoute("guides", "weekly", 0.85);
  for (const guide of quantGuides) {
    pushBilingualRoute(`guides/${guide.slug}`, "monthly", 0.8);
  }

  // Info & Trust Pages
  pushBilingualRoute("about", "monthly", 0.4);
  pushBilingualRoute("contact", "monthly", 0.4);

  // Legal & Compliance Pages
  pushBilingualRoute("disclaimer", "yearly", 0.2);
  pushBilingualRoute("privacy", "yearly", 0.2);

  return entries;
}
