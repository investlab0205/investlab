export const siteConfig = {
  // Change this single name/domain when you register your final domain
  name: "InvestLab",
  domain: "myinvestlab.app",
  url: "https://myinvestlab.app",
  contactEmail: "hello@myinvestlab.app",
  defaultLocale: "zh-hk" as const,
  locales: ["zh-hk", "en"] as const,
};

/** Auto-advances every Jan 1 on build; floored at 2027 for New Year's Eve rollout */
export const SEO_YEAR = Math.max(2027, new Date().getFullYear());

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
        "內建全部恒生指數成份股及熱門美股（共 104 隻）10 年真實日線數據，即時計算對數回歸通道（每 10% 機率分位）、Z-Score、R² 與歷史觸軌統計。",
      en: "Analyze 10-year daily history for all Hang Seng Index constituents & major US stocks (104 tickers) with Log/Linear regression channels (10% deciles), Z-Score, and R².",
    },
    monetizationTag: { "zh-hk": "均值回歸 / 量化", en: "Mean Reversion / Quant" },
  },
  {
    id: "position-sizing",
    slug: "position-sizing-calculator",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "股票溝貨攤平與倉位管理計算機",
      en: "Average Down & Position Sizing Calculator",
    },
    description: {
      "zh-hk":
        "三合一風控與加碼工具：計算多批次溝貨平均買入價、反推目標均價所需股數、2% 止蝕倉位上限與凱利公式（Kelly Criterion）最佳注碼。",
      en: "3-in-1 risk & sizing toolkit: multi-tranche stock average down calculator, target cost solver, stop-loss position sizing, and Kelly Criterion.",
    },
    monetizationTag: { "zh-hk": "溝貨 / 倉位風控", en: "Avg Down / Risk" },
  },
  {
    id: "compound-interest",
    slug: "compound-interest-calculator",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "複利定投與通脹購買力計算機",
      en: "Compound Interest & DCA Calculator",
    },
    description: {
      "zh-hk":
        "模擬單筆本金＋定期定額（每月／每週／每年）長線複利雪球，同步計算扣除通脹後的真實購買力（今日幣值），視覺化 10–50 年資產增長。",
      en: "Project long-term lump-sum and DCA compounding across 1–50 years with inflation-adjusted real purchasing power in today's dollars.",
    },
    monetizationTag: { "zh-hk": "複利 / 定投 DCA", en: "Compound / DCA" },
  },
  {
    id: "expected-move",
    slug: "expected-move-calculator",
    status: "live",
    badge: { "zh-hk": "已上線", en: "Live" },
    title: {
      "zh-hk": "期權預期波動區間計算機",
      en: "Options Expected Move & IV Range Calculator",
    },
    description: {
      "zh-hk":
        "根據引伸波幅（IV）與到期日數計算 1σ（68.3%）與 2σ（95.4%）股價區間，支援對比 ATM 跨式期權 0.85× 造市商法則。",
      en: "Calculate 1σ (68.3%) and 2σ (95.4%) implied price ranges from IV & DTE, plus 0.85× ATM Straddle cross-checks.",
    },
    monetizationTag: { "zh-hk": "波幅 / 業績期權", en: "Volatility / Earnings" },
  },
];
