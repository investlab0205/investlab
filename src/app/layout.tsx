import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

const defaultTitle = `${siteConfig.name} | 港美股與期權量化實戰計算機 · HK & US Investing Calculators`;
const defaultDescription =
  "免費免登入的香港雙語投資量化工具站：104 隻恒指及美股 10 年線性回歸通道與每日 Z-Score 排行榜、期權損益模擬、Black-Scholes 希臘字母、股息 FIRE 預扣稅與倉位複利試算。";
const ogImageAlt = `${siteConfig.name} — HK & US Investing Calculators, Options Payoff & 10-Year Regression Channels`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: defaultTitle,
  description: defaultDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: `${siteConfig.url}/` }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "finance",
  keywords: [
    "InvestLab",
    "港股計算機",
    "美股期權計算機",
    "線性回歸通道",
    "均值回歸 Z-Score",
    "恒生指數成份股",
    "Black-Scholes 希臘字母",
    "股息再投資 FIRE",
    "愛爾蘭 ETF 預扣稅",
    "股票溝貨計算機",
    "HK US Investing Calculators",
    "Options Payoff Calculator",
    "Linear Regression Channel",
    "Hang Seng Index Z-Score Screener",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: `${siteConfig.url}/${siteConfig.defaultLocale}/`,
    languages: {
      "zh-HK": `${siteConfig.url}/zh-hk/`,
      en: `${siteConfig.url}/en/`,
      "x-default": `${siteConfig.url}/${siteConfig.defaultLocale}/`,
    },
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "zh_HK",
    alternateLocale: ["en_US"],
    url: `${siteConfig.url}/${siteConfig.defaultLocale}/`,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: ogImageAlt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: ogImageAlt,
      },
    ],
  },
};

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      email: siteConfig.contactEmail,
      description:
        "Free bilingual (zh-HK / en) Hong Kong & US quantitative investing toolkit featuring 10-year linear regression channels, daily Z-Score screener, options payoff & Black-Scholes Greeks, and dividend FIRE calculators.",
      knowsLanguage: ["zh-HK", "en"],
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/og-image.png`,
        width: 1200,
        height: 630,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: `${siteConfig.url}/`,
      name: siteConfig.name,
      alternateName: ["InvestLab 港美股投資工具站", siteConfig.domain],
      description: defaultDescription,
      inLanguage: ["zh-HK", "en"],
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('investlab-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-HK" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-blue-600/20 selection:text-blue-700 dark:selection:bg-blue-500/30 dark:selection:text-blue-200">
        {children}
      </body>
    </html>
  );
}
