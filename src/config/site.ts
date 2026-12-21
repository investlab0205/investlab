export const siteConfig = {
  // Change this single name/domain when you register your final domain
  name: "InvestLab",
  domain: "myinvestlab.app",
  url: "https://myinvestlab.app",
  contactEmail: "hello@myinvestlab.app",
  defaultLocale: "zh-hk" as const,
  locales: ["zh-hk", "en"] as const,
};

export type Locale = (typeof siteConfig.locales)[number];

export interface ToolItem {
  id: string;
  slug: string;
  status: "live" | "coming-soon";
  badge: { "zh-hk": string; en: string };
  title: { "zh-hk": string; en: string };
  description: { "zh-hk": string; en: string };
  monetizationTag: { "zh-hk": string; en: string };
}

export const toolsRoadmap: ToolItem[] = [
  {
    id: "options-profit",
    slug: "options-profit-calculator",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "美股期權策略損益模擬器",
      en: "Options Profit & Payoff Calculator",
    },
    description: {
      "zh-hk":
        "互動拖拉行使價與權利金，即時畫出 Covered Call、Cash-Secured Put、Vertical Spread 到期盈虧曲線與年化回報。",
      en: "Visualize expiration payoff curves, breakeven points, and annualized yields for Covered Calls, Cash-Secured Puts, and Spreads.",
    },
    monetizationTag: { "zh-hk": "期權策略 / 收租", en: "Options / Wheel" },
  },
  {
    id: "dividend-fire",
    slug: "dividend-fire-calculator",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "股息再投資與被動收入計算機",
      en: "Dividend & FIRE Withholding Calculator",
    },
    description: {
      "zh-hk":
        "模擬月供收息股與 ETF 的 10–30 年複利增長，內建港股、美股及愛爾蘭 ETF 股息預扣稅設定，計算每月實收現金流。",
      en: "Project 10–30 year dividend compounding and monthly passive income after HK, US, and Irish withholding taxes.",
    },
    monetizationTag: { "zh-hk": "收息 / FIRE", en: "Dividends / FIRE" },
  },
  {
    id: "greeks",
    slug: "black-scholes-greeks",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "Black-Scholes 期權希臘字母計算機",
      en: "Black-Scholes & Greeks Calculator",
    },
    description: {
      "zh-hk":
        "精算期權理論價與 Delta、Gamma、Theta、Vega、Rho，附帶白話互動解說，助你掌握時間值損耗與波幅風險。",
      en: "Calculate theoretical option prices and Delta, Gamma, Theta, Vega, and Rho with clear interactive explanations.",
    },
    monetizationTag: { "zh-hk": "希臘字母 / 定價", en: "Greeks / Pricing" },
  },
  {
    id: "regression-channel",
    slug: "regression-channel",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "線性回歸通道與均值回歸分析器",
      en: "Linear Regression Channel & Mean Reversion",
    },
    description: {
      "zh-hk":
        "內建 15 隻港美股 10 年真實歷史數據（支援自訂 CSV），即時計算對數回歸通道（±1σ / ±2σ）、當前 Z-Score、R² 趨勢穩定度與歷史觸軌回歸統計。",
      en: "Analyze 10-year daily history for 15 HK & US tickers (or upload any CSV) with Log/Linear regression channels (±1σ / ±2σ), Z-Score, R², and historical reversion stats.",
    },
    monetizationTag: { "zh-hk": "均值回歸 / 量化", en: "Mean Reversion / Quant" },
  },
];
