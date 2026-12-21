import { Locale, siteConfig } from "@/config/site";
import { getDict } from "@/lib/i18n";

export default async function DisclaimerPage({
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
        {dict.legal.disclaimerTitle}
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
        {isZh ? (
          <>
            <p>
              <strong>僅供教育與試算參考：</strong>
              {siteConfig.name} 所提供之所有計算機、費率比較表、數據與文章內容僅供一般教育及資訊參考用途，絕不構成任何證券、期權、ETF 或其他金融產品之買賣建議、投資意見、招攬或要約。
            </p>
            <p>
              <strong>非持牌機構聲明：</strong>
              本站為獨立運作之工具網站，並非香港證券及期貨事務監察委員會（SFC）或任何其他司法管轄區之持牌法團或註冊投資顧問。投資涉及風險，證券及期權價格可升可跌，期權交易更可能涉及重大虧損風險。作出任何投資決定前，請務必自行核實資料並諮詢持牌專業顧問。
            </p>
            <p>
              <strong>費率準確性：</strong>
              雖然我們會定期核對各券商公開費率與交易所法定徵費，但券商收費方案及推廣優惠可能隨時更改而未另行通知。所有交易成本均以相關券商及交易所官方最新公佈為準。
            </p>
          </>
        ) : (
          <>
            <p>
              <strong>Educational & Informational Use Only:</strong> All calculators, fee comparisons, and content on {siteConfig.name} are provided solely for general educational and informational purposes. Nothing on this website constitutes financial, investment, tax, or legal advice, nor an offer or solicitation to buy or sell any security or option.
            </p>
            <p>
              <strong>Not a Licensed Financial Institution:</strong> {siteConfig.name} is an independent utility website and is not licensed or regulated by the Hong Kong Securities and Futures Commission (SFC) or any other financial regulator. Investing in stocks and options involves substantial risk of loss. Always consult a qualified, licensed financial advisor before making investment decisions.
            </p>
            <p>
              <strong>Fee Accuracy:</strong> While we periodically verify broker fee schedules and statutory levies, brokers may update commissions, platform fees, or promotional waivers at any time. Always confirm current rates on the broker&apos;s official website.
            </p>
          </>
        )}
      </div>
    </article>
  );
}
