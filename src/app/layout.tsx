import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${siteConfig.name} | 港美股與期權實戰計算機 · HK & US Investing Calculators`,
  description:
    "免費免登入的香港雙語投資工具站：港美股與期權券商手續費比較、期權損益模擬、美股與愛爾蘭 UCITS ETF 稅務拖累試算。",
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
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-blue-600/20 selection:text-blue-700 dark:selection:bg-blue-500/30 dark:selection:text-blue-200">
        {children}
      </body>
    </html>
  );
}
