import type { MetadataRoute } from "next";
import { siteConfig, toolsRoadmap } from "@/config/site";
import { quantGuides } from "@/data/guides";
import { regressionTickers } from "@/data/regressionTickers";
import { seoLandingPages } from "@/data/seoPages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of siteConfig.locales) {
    // Homepage
    entries.push({
      url: `${siteConfig.url}/${locale}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    });

    // Daily Z-Score Market Screener
    entries.push({
      url: `${siteConfig.url}/${locale}/screener/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    });

    // Live Tools
    for (const tool of toolsRoadmap.filter((t) => t.status === "live")) {
      entries.push({
        url: `${siteConfig.url}/${locale}/tools/${tool.slug}/`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.9,
      });
    }

    // Programmatic SEO Comparison & Strategy Pages
    for (const page of seoLandingPages) {
      entries.push({
        url: `${siteConfig.url}/${locale}/compare/${page.slug}/`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }

    // 15 Dedicated Stock & ETF Regression Channel SEO Pages (30 bilingual URLs)
    for (const ticker of regressionTickers) {
      entries.push({
        url: `${siteConfig.url}/${locale}/regression/${ticker.slug}/`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.85,
      });
    }

    // Guides Hub & Bilingual Topic Cluster Articles
    entries.push({
      url: `${siteConfig.url}/${locale}/guides/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
    for (const guide of quantGuides) {
      entries.push({
        url: `${siteConfig.url}/${locale}/guides/${guide.slug}/`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }

    // Legal & Info pages
    for (const legalSlug of ["about", "contact", "disclaimer", "privacy"]) {
      entries.push({
        url: `${siteConfig.url}/${locale}/${legalSlug}/`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.3,
      });
    }
  }

  return entries;
}
