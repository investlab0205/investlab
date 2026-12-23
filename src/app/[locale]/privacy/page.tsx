import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const dict = getDict(typedLocale);
  const isZh = typedLocale === "zh-hk";

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        {dict.legal.privacyTitle}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
        {isZh ? (
          <>
            <p>
              {siteConfig.name} 重視你的隱私。本網站所有投資計算機均在你的瀏覽器本地端執行，你輸入的交易金額、股數或次數不會上傳或儲存至任何伺服器。
            </p>
            <p>
              <strong>本地偏好設定：</strong>
              我們僅使用瀏覽器 <code>localStorage</code> 記住你的淺色／深色模式偏好。
            </p>
            <p>
              <strong>網站流量分析、廣告 Cookie 與第三方連結：</strong>
              本站使用隱私友善的匿名流量統計工具以改善內容品質，並可能使用第三方廣告服務（包括 Google AdSense）於網站內顯示廣告。Google 等第三方供應商可能會使用 Cookie 根據你過往造訪本站或其他網站的紀錄放送廣告；你可隨時前往{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline dark:text-blue-400"
              >
                Google 廣告設定
              </a>{" "}
              選擇停用個人化廣告。當你點擊外部連結離開本站時，請參閱該外部網站之隱私權政策。
            </p>
          </>
        ) : (
          <>
            <p>
              {siteConfig.name} respects your privacy. All calculators run entirely client-side in your browser; we do not collect, transmit, or store the financial figures you enter.
            </p>
            <p>
              <strong>Local Preferences:</strong> We use browser <code>localStorage</code> solely to remember your light/dark theme preference.
            </p>
            <p>
              <strong>Analytics, Advertising Cookies &amp; External Links:</strong> We use privacy-friendly aggregated analytics to improve site performance and may display advertisements served by third-party ad networks, including Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. You may opt out of personalized advertising at any time via{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline dark:text-blue-400"
              >
                Google Ads Settings
              </a>
              . When you leave our site via external links, their respective privacy policies apply.
            </p>
          </>
        )}
      </div>
    </article>
  );
}
