export interface SeoLandingPage {
  slug: string;
  toolType: "options" | "regression";
  title: { "zh-hk": string; en: string };
  description: { "zh-hk": string; en: string };
  h1: { "zh-hk": string; en: string };
  intro: { "zh-hk": string; en: string };
  keyTakeaways: { "zh-hk": string[]; en: string[] };
}

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "covered-call-calculator",
    toolType: "options",
    title: {
      "zh-hk": "Covered Call 備兌認購計算機｜美股持股收租年化回報與價內機會率試算",
      en: "Covered Call Calculator | Annualized Yield, Payoff & Prob. ITM",
    },
    description: {
      "zh-hk":
        "免費互動 Covered Call（備兌認購）計算機：即時畫出到期盈虧曲線、打和股價、年化收益率與被 Call 走（價內）機會率。",
      en: "Free interactive Covered Call calculator with expiration payoff chart, breakeven price, annualized yield, and Black-Scholes assignment probability.",
    },
    h1: {
      "zh-hk": "Covered Call（備兌認購）美股收租計算機與策略模擬",
      en: "Covered Call Payoff, Yield & Assignment Probability Calculator",
    },
    intro: {
      "zh-hk":
        "持有 100 股美股正股（如 NVDA、AAPL、SPY）同時賣出價外認購期權（Call）賺取期權金，是香港散戶最受歡迎的穩健收租策略。直接在下方輸入你的持股成本、行使價與 IV，立即查看最大收益與被 Call 走的機率。",
      en: "Selling out-of-the-money calls against 100 shares is one of the most popular income strategies for US equity investors. Enter your entry price, strike, premium, and IV below to see exact payoff, annualized yield, and probability of assignment.",
    },
    keyTakeaways: {
      "zh-hk": [
        "打和股價 ＝ 持股成本 − 收取的每股權利金，權利金提供緩衝保護。",
        "配合「價內機會率（Prob. ITM）」可客觀評估到期時正股被行權買走的機率。",
        "可同時檢視香港主流期權券商（Webull / IBKR / 富途）執行單筆期權的實際手續費。",
      ],
      en: [
        "Breakeven = Stock Entry Price minus Option Premium received.",
        "Use Black-Scholes Prob. ITM to quantify the likelihood your shares get called away at expiration.",
        "Check live Hong Kong US-options broker fee estimates right beneath the payoff chart.",
      ],
    },
  },
  {
    slug: "wheel-strategy-calculator",
    toolType: "options",
    title: {
      "zh-hk": "美股期權 Wheel 策略（Cash-Secured Put）年化回報計算機",
      en: "Wheel Strategy & Cash-Secured Put (CSP) Return Calculator",
    },
    description: {
      "zh-hk":
        "精算 Cash-Secured Put（現金擔保認沽）的所需擔保資金、折讓接貨打和價、年化收益率與到期接貨機會率（Prob. ITM）。",
      en: "Calculate Cash-Secured Put (CSP) capital required, discounted assignment breakeven, annualized yield, and ITM probability for the Options Wheel Strategy.",
    },
    h1: {
      "zh-hk": "Wheel 策略（Cash-Secured Put）年化收益與接貨機率模擬器",
      en: "Options Wheel Strategy & Cash-Secured Put Calculator",
    },
    intro: {
      "zh-hk":
        "想用折讓價買入心儀美股，買不到就先賺期權金？點選下方「Cash-Secured Put」或「AAPL Cash-Secured Put (Wheel)」案例，即時算出所需現金擔保、年化回報率與到期需要接貨的機率。",
      en: "Want to get paid option premium while waiting to buy quality US stocks at a discount? Select Cash-Secured Put below to compute required collateral, annualized yield, and assignment probability.",
    },
    keyTakeaways: {
      "zh-hk": [
        "所需擔保資金 ＝ 行使價 × 100 × 合約張數。",
        "若到期股價高於行使價，100% 賺盡期權金；若低於行使價，則以（行使價 − 權利金）的折讓成本接貨並轉做 Covered Call。",
        "支援 USD $ 與參考港幣（HK$）雙幣顯示。",
      ],
      en: [
        "Collateral Required = Strike Price × 100 × Contracts.",
        "Keep 100% of premium if stock stays above strike; otherwise take assignment at a discounted effective basis and sell Covered Calls.",
        "Displays all metrics in both USD $ and approximate HK$ equivalents.",
      ],
    },
  },
  {
    slug: "spy-qqq-regression-channel",
    toolType: "regression",
    title: {
      "zh-hk": "SPY / QQQ 美股大盤線性回歸通道與均值回歸分析（10年日線）",
      en: "SPY & QQQ Linear Regression Channel & Mean Reversion Z-Score (10-Yr)",
    },
    description: {
      "zh-hk":
        "免費查看 SPY、QQQ、NVDA、AAPL 與盈富基金 2800.HK 的 10 年對數線性回歸通道、每 10% 機率分位與歷史均值回歸統計。",
      en: "Analyze 10-year Log-Linear Regression Channels, 10% probability decile bands, Z-Score, and historical mean-reversion stats for SPY, QQQ, and HK/US leaders.",
    },
    h1: {
      "zh-hk": "SPY / QQQ 與熱門港美股：10 年對數回歸通道與均值回歸分析",
      en: "SPY, QQQ & Leading Stocks: 10-Year Regression Channel Analyzer",
    },
    intro: {
      "zh-hk":
        "透過最小平方法（OLS）對數回歸通道與每 10% 常態分佈機率帶，客觀檢視大盤 ETF（SPY、QQQ、2800.HK）及美股科技股目前處於歷史統計的哪一個百分位，並支援自訂起始日錨定分析。",
      en: "Use Ordinary Least Squares (OLS) log-linear regression and 10% probability decile bands to see where SPY, QQQ, and major HK/US equities sit relative to their multi-year trend.",
    },
    keyTakeaways: {
      "zh-hk": [
        "支援 60 日至 10 年回看窗口，並可手動指定任意大底或轉折日作為自訂起始點。",
        "圖表以每 10% 機會率分位（10% 至 90%）呈現，搭配當前 Z-Score 與 R² 趨勢穩定度。",
        "內建客觀歷史觸軌回歸統計，並支援匯入 Yahoo Finance CSV 分析任意全球股票。",
      ],
      en: [
        "Switch from 60D to 10Y lookbacks or anchor the channel to any custom start date.",
        "Visualizes 10% to 90% normal-distribution probability deciles alongside live Z-Score and R².",
        "Upload any Yahoo Finance CSV to run 100% browser-local mean-reversion analysis.",
      ],
    },
  },
];
