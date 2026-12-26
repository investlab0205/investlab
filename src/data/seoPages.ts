export interface SeoLandingPage {
  slug: string;
  toolType:
    | "options"
    | "regression"
    | "dividend"
    | "greeks"
    | "position_avg"
    | "position_sizing"
    | "compound"
    | "expected_move";
  title: { "zh-hk": string; en: string };
  description: { "zh-hk": string; en: string };
  h1: { "zh-hk": string; en: string };
  intro: { "zh-hk": string; en: string };
  keyTakeaways: { "zh-hk": string[]; en: string[] };
  faqs?: {
    "zh-hk": { q: string; a: string }[];
    en: { q: string; a: string }[];
  };
}

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "covered-call-calculator",
    toolType: "options",
    title: {
      "zh-hk": "Covered Call 計算機 (2026 免費)｜美股收租年化回報、打和點與被 Call 走機率",
      en: "Covered Call Calculator (Free, 2026) | Yield, Payoff & Prob. ITM",
    },
    description: {
      "zh-hk":
        "免登入免費 Covered Call 計算機：輸入持股成本、行使價與 IV，即時畫出到期盈虧圖、打和價、年化收益率及 Black-Scholes 價內被行權機率（支援 USD & HKD）。",
      en: "Free Covered Call calculator (no login): plot instant expiration payoff, breakeven price, annualized return, and Black-Scholes assignment probability in USD & HKD.",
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
        "支援 USD $ 與參考港幣（≈ HK$）雙幣顯示，所有運算於本地瀏覽器即時完成，免登入。",
      ],
      en: [
        "Breakeven = Stock Entry Price minus Option Premium received.",
        "Use Black-Scholes Prob. ITM to quantify the likelihood your shares get called away at expiration.",
        "Displays exact profit/loss in both USD $ and approximate HK$ equivalents—100% free and login-free.",
      ],
    },
  },
  {
    slug: "wheel-strategy-calculator",
    toolType: "options",
    title: {
      "zh-hk": "Wheel 策略 / Cash-Secured Put 計算機 (免費)｜折讓接貨價與年化回報",
      en: "Wheel Strategy & Cash-Secured Put Calculator (Free) | CSP Yield",
    },
    description: {
      "zh-hk":
        "免費免登入 Cash-Secured Put（現金擔保認沽）計算機：一鍵算出所需擔保資金、折讓接貨打和價、年化收益率與到期接貨機率（Prob. ITM）。",
      en: "Free Cash-Secured Put (CSP) & Wheel Strategy calculator: compute exact collateral, discounted breakeven, annualized yield, and ITM assignment odds instantly.",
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
      "zh-hk": "SPY / QQQ 10年線性回歸通道 (每日更新)｜即時 Z-Score 與機率分位",
      en: "SPY & QQQ 10-Year Regression Channel (Daily) | Live Z-Score",
    },
    description: {
      "zh-hk":
        "每日自動更新 SPY、QQQ、NVDA、AAPL 與 2800.HK 10 年真實日線對數回歸通道：查看每 10% 常態分位、Z-Score、R² 及歷史觸軌回歸統計，免費免登入。",
      en: "Updated daily: interactive 10-year log-linear regression channel for SPY, QQQ, NVDA & 144 HK/US stocks with 10% probability bands, live Z-Score & R². Free, no login.",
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
  {
    slug: "us-dividend-withholding-tax-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "美股 30% 股息預扣稅 vs 愛爾蘭 ETF 15% 計算機 (2026 免費)｜實收股息對比",
      en: "US Dividend Withholding Tax Calculator (30% vs 15% UCITS) | Free",
    },
    description: {
      "zh-hk":
        "香港人買美股扣 30% 稅好蝕？免費試算美股 ETF（30% 稅）vs 愛爾蘭 UCITS ETF（15% 稅）10–30 年實收股息與累計少交稅款，支援 DRIP 複利與 HKD 換算。",
      en: "Compare 30% US dividend withholding tax vs 15% Irish UCITS ETFs (CSPX/VWRA) over 10–30 years. Free calculator with DRIP compounding, net income & tax drag.",
    },
    h1: {
      "zh-hk": "美股股息預扣稅（30% vs 15%）長線收息與複利計算機",
      en: "US Dividend Withholding Tax Calculator (30% vs. 15% UCITS)",
    },
    intro: {
      "zh-hk":
        "香港與美國沒有全面稅務協定，買美股收息會被預扣 30% 股息稅，而改買愛爾蘭註冊的 UCITS ETF 則可降至 15%。點選下方預設情景或直接輸入預扣稅率，即時對比 20 年累計被扣稅金與每月實收股息。",
      en: "Non-US residents in Hong Kong face a 30% US dividend withholding tax on US-domiciled equities and ETFs, compared with 15% on Irish-domiciled UCITS ETFs. Compare cumulative tax drag and monthly after-tax income below.",
    },
    keyTakeaways: {
      "zh-hk": [
        "一鍵切換「美股高息 ETF (30% 稅)」與「愛爾蘭 UCITS ETF (15% 稅)」即時對照累計稅額。",
        "開啟 DRIP（股息再投資）可清楚看出少交一半股息稅如何放大 20 年複利雪球。",
        "全部金額同步顯示 USD $ 與參考港幣（≈ HK$）。",
      ],
      en: [
        "Switch between 30% US and 15% Irish UCITS tax presets in one click.",
        "Toggle DRIP (Dividend Reinvestment) ON/OFF to see how lower tax drag accelerates compounding.",
        "Displays both USD $ and approximate HK$ equivalents automatically.",
      ],
    },
  },
  {
    slug: "hk-dividend-passive-income-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "港股收息股每月被動收入計算機 (免費)｜0% 股息稅 vs H股 10% 試算",
      en: "HK Dividend & Passive Income Calculator (0% vs 10% Tax) | Free",
    },
    description: {
      "zh-hk":
        "專為香港收息族設計：免費試算港股藍籌（0% 稅）與內銀 H 股（10% 稅）月供＋股息再投資（DRIP）需要幾多年達致每月收息目標，免登入即用。",
      en: "Free Hong Kong dividend FIRE calculator: compare 0% tax HK blue chips vs 10% tax China H-shares with monthly DCA, DRIP reinvestment & Yield on Cost.",
    },
    h1: {
      "zh-hk": "港股收息股與每月被動收入（FIRE）計算機",
      en: "Hong Kong Dividend Stock & Monthly Passive Income Calculator",
    },
    intro: {
      "zh-hk":
        "香港本地藍籌股與本地 ETF 享有 0% 股息稅優勢，而中資 H 股一般預扣 10% 企業所得稅。用下方計算機輸入本金、每月供款與股息率，立即算出多少年後可達致理想的每月收息目標。",
      en: "Hong Kong local blue chips carry 0% dividend withholding tax, while mainland H-shares typically withhold 10%. Model your monthly passive cash flow and long-term Yield on Cost below.",
    },
    keyTakeaways: {
      "zh-hk": [
        "內建「港股收息股 (0% 稅)」與「中資銀行 H 股 (10% 稅)」一鍵情景。",
        "即時計算期末每月實收現金流、總資產淨值與成本殖利率（Yield on Cost）。",
        "可自由調整每年股息增長率與股價升幅，模擬不同市況。",
      ],
      en: [
        "Includes one-click presets for 0% tax HK blue chips and 10% tax China bank H-shares.",
        "Projects final monthly passive income, portfolio value, and Yield on Cost (YoC).",
        "Fully customizable dividend growth, price appreciation, and DRIP toggle.",
      ],
    },
  },
  {
    slug: "drip-dividend-compounding-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "DRIP 股息再投資複利計算機 (免費)｜一鍵對比滾雪球與成本殖利率",
      en: "DRIP Dividend Reinvestment Calculator (Free) | Snowball & YoC",
    },
    description: {
      "zh-hk":
        "一鍵開關 DRIP（股息再投資），即時對比 10–40 年總資產與每月被動股息差距，同步計出成本殖利率（Yield on Cost）與預扣稅影響，免登入。",
      en: "Free DRIP calculator (no login): toggle Dividend Reinvestment ON/OFF to compare 10–40 year dividend snowball, monthly passive income, tax drag & Yield on Cost.",
    },
    h1: {
      "zh-hk": "股息再投資（DRIP）複利滾雪球與 Yield on Cost 計算機",
      en: "DRIP Dividend Reinvestment & Snowball Calculator",
    },
    intro: {
      "zh-hk":
        "將每年收到的稅後股息自動買回更多股份（DRIP），是建立長期被動收入雪球的核心引擎。切換下方 DRIP 開關，一眼對比 20 年後每月被動股息可多出幾成。",
      en: "Automatically reinvesting net dividends (DRIP) accelerates share accumulation and future cash flow. Toggle the DRIP switch below to compare compounding vs. taking cash.",
    },
    keyTakeaways: {
      "zh-hk": [
        "單鍵切換 DRIP 開／關，直觀對比期末總資產與每月現金流差距。",
        "圖表同時呈現「每年稅後股息柱狀雪球」與「總資產 vs 投入本金曲線」。",
        "自動計算成本殖利率（Yield on Cost），量化長線持有的真實回報率。",
      ],
      en: [
        "Flip DRIP ON/OFF to instantly quantify the compounding gap.",
        "Includes both an Annual Dividend Snowball bar chart and Portfolio vs. Principal area chart.",
        "Tracks cumulative withholding tax paid and final Yield on Cost.",
      ],
    },
  },
  {
    slug: "long-call-put-profit-calculator",
    toolType: "options",
    title: {
      "zh-hk": "Long Call / Put 期權損益計算機 (免費)｜即時打和點、盈虧圖與勝率",
      en: "Long Call & Put Profit Calculator (Free) | Breakeven & Payoff",
    },
    description: {
      "zh-hk":
        "免費免登入美股 Long Call / Long Put 損益計算機：輸入行使價與期權金，即時標示到期打和股價、最大虧損、盈虧曲線（USD & HKD）及價內機率。",
      en: "Free Long Call & Long Put calculator: get exact breakeven price, max risk, interactive expiration payoff chart, and Black-Scholes ITM probability—no login.",
    },
    h1: {
      "zh-hk": "Long Call & Long Put 美股期權買方損益與打和點計算機",
      en: "Long Call & Long Put Option Profit Calculator",
    },
    intro: {
      "zh-hk":
        "買入美股認購（Long Call）或認沽（Long Put）期權前，務必先算清到期需要升／跌幾多才打和。在下方選擇 Long Call 或 Long Put，拖動模擬結算股價即可精算美元與港元淨盈虧。",
      en: "Before buying a US Call or Put, verify your exact expiration breakeven and risk/reward curve. Select Long Call or Long Put below and slide the simulated expiry price to see net P/L.",
    },
    keyTakeaways: {
      "zh-hk": [
        "Long Call 打和點 ＝ 行使價 ＋ 權利金；Long Put 打和點 ＝ 行使價 − 權利金。",
        "圖表自動於 0 軸交界標示藍色打和點，並以紅綠分色顯示盈虧區間。",
        "同步輸入 IV（%）與無風險利率即可查看到期落入價內與獲利機率。",
      ],
      en: [
        "Long Call Breakeven = Strike + Premium; Long Put Breakeven = Strike − Premium.",
        "Payoff chart highlights the exact breakeven dot on the zero line with green/red shading.",
        "Enter option IV (%) to see Black-Scholes Prob. ITM and Probability of Profit.",
      ],
    },
  },
  {
    slug: "bull-call-spread-calculator",
    toolType: "options",
    title: {
      "zh-hk": "Bull Call Spread 計算機 (免費)｜牛市認購價差最大盈虧、打和點與 ROC",
      en: "Bull Call Spread Calculator (Free) | Payoff, Breakeven & ROC",
    },
    description: {
      "zh-hk":
        "免費美股 Bull Call Spread（牛市認購價差）計算機：即時算出淨成本、最大利潤、最大虧損、打和股價與資金回報率（ROC），附互動到期曲線。",
      en: "Free Bull Call Spread calculator: instantly compute net debit, max profit, max loss, breakeven price, return on capital (ROC), and expiration payoff chart.",
    },
    h1: {
      "zh-hk": "Bull Call Spread（牛市認購價差）美股期權損益計算機",
      en: "Bull Call Spread (Vertical Debit Spread) Calculator",
    },
    intro: {
      "zh-hk":
        "想看升美股但覺得單買 Call 期權金太貴、時間值損耗太大？點選下方「QQQ Bull Call Spread」案例或切換至 Bull Call Spread，即時算出買低賣高價差組合的淨成本與風險回報區間。",
      en: "A Bull Call Spread lowers upfront premium cost and reduces Theta drag by pairing a long lower-strike Call with a short higher-strike Call. Model your exact spread below.",
    },
    keyTakeaways: {
      "zh-hk": [
        "最大虧損鎖定於淨支付權利金（買入權利金 − 賣出權利金）× 100。",
        "最大利潤 ＝（兩個行使價寬度 − 淨支付權利金）× 100，自動計算資金回報率（ROC）。",
        "支援拖動到期結算股價滑桿，觀察價差區間內每一美元的盈虧變化。",
      ],
      en: [
        "Max Loss is strictly capped at Net Debit × 100 × Contracts.",
        "Max Profit = (Strike Width − Net Debit) × 100 × Contracts, with live ROC and annualized yield.",
        "Use the expiry price slider to inspect P/L anywhere between the two strikes.",
      ],
    },
  },
  {
    slug: "options-probability-itm-calculator",
    toolType: "options",
    title: {
      "zh-hk": "期權價內機會率 (Prob. ITM) 與獲利機率計算機 (免費)｜Black-Scholes N(d2)",
      en: "Options Probability ITM & PoP Calculator (Free) | N(d2) Model",
    },
    description: {
      "zh-hk":
        "輸入正股現價、行使價、到期天數與 IV，免費以 Black-Scholes N(d2) 即時算出 Call／Put 到期落入價內（被行權／接貨）機率與打和獲利機率（PoP）。",
      en: "Free Black-Scholes N(d2) calculator: enter spot, strike, DTE & IV to instantly compute Call/Put Probability ITM (assignment odds) and Probability of Profit (PoP).",
    },
    h1: {
      "zh-hk": "美股期權價內機會率（Prob. ITM）與獲利機率計算機",
      en: "Options Probability ITM & Probability of Profit Calculator",
    },
    intro: {
      "zh-hk":
        "賣 Covered Call 想知道正股有多大機會被 Call 走？做 Cash-Secured Put 想知道接貨機率有幾高？在下方手動輸入券商期權鏈上的 IV（%）與剩餘天數，立即以 N(d₂) 算出精確價內機會率。",
      en: "Whether selling Covered Calls or Cash-Secured Puts, knowing your statistical probability of assignment is essential. Enter spot, strike, DTE, and option IV below to compute live Prob. ITM and PoP.",
    },
    keyTakeaways: {
      "zh-hk": [
        "採用 Black-Scholes 風險中性分佈 N(d₂) 計算 Call／Put 到期價內機率。",
        "同時以打和股價（Breakeven）計算策略到期獲利機率（Probability of Profit）。",
        "預設帶入最新美國短期國債無風險利率，亦支援隨時手動修改。",
      ],
      en: [
        "Uses Black-Scholes risk-neutral N(d₂) to compute Call and Put ITM probability.",
        "Separately computes Probability of Profit (PoP) anchored at your exact breakeven price.",
        "Pre-loaded with live US T-Bill risk-free rate and fully editable.",
      ],
    },
  },
  {
    slug: "option-theta-decay-calculator",
    toolType: "greeks",
    title: {
      "zh-hk": "期權 Theta 時間值損耗計算機 (免費)｜每日時間值衰減曲線圖",
      en: "Option Theta Decay Calculator (Free, 2026) | Daily Erosion Curve",
    },
    description: {
      "zh-hk":
        "免費視覺化美股 Call / Put 期權 Theta 衰減曲線：即時算出每日時間值損耗（USD & HKD）、內在與時間價值佔比，看清最後 30 天加速衰減斜率。",
      en: "Free Option Theta Decay calculator (no login): visualize daily Call & Put time value erosion down to expiry and compute exact daily Theta in USD & HKD.",
    },
    h1: {
      "zh-hk": "期權時間值損耗（Theta Decay）與每日衰減曲線計算機",
      en: "Option Theta Decay & Time Value Erosion Calculator",
    },
    intro: {
      "zh-hk":
        "時間值（Theta）是期權買方最大的隱形成本，也是期權賣方每天賺取的租金。輸入正股現價、行使價、到期天數與 IV，即可在下方曲線圖直觀看到最後 30–45 天時間值加速衰減的斜率。",
      en: "Time decay (Theta) works against option buyers and rewards option sellers—accelerating sharply in the final 30–45 days. Inspect daily Theta decay and the full erosion curve below.",
    },
    keyTakeaways: {
      "zh-hk": [
        "同步拆解 Call 與 Put 的「內在價值」與「純時間值（Extrinsic Value）」。",
        "列出每日日曆天 Theta 損耗金額（USD $），一目了然每日時間成本／收益。",
        "時間值衰減曲線清楚呈現到期日逼近時的非線性加速下跌。",
      ],
      en: [
        "Splits theoretical option value into Intrinsic Value vs. pure Time Value.",
        "Reports daily calendar-day Theta decay alongside Delta, Gamma, Vega, and Rho.",
        "Plots the complete non-linear decay curve from current DTE to expiration day.",
      ],
    },
  },
  {
    slug: "leaps-option-pricing-calculator",
    toolType: "greeks",
    title: {
      "zh-hk": "美股 LEAPS 長天期期權定價計算機 (免費)｜Delta、Vega 與利率 Rho",
      en: "LEAPS Option Pricing Calculator (Free) | Delta, Vega & Rho",
    },
    description: {
      "zh-hk":
        "免費長天期美股期權（180–730 天 LEAPS）Black-Scholes 計算機：支援手動股息率與無風險利率，精算合理理論價、Delta、Vega 與 Rho 利率影響。",
      en: "Free LEAPS option calculator (180–730 DTE): price long-dated US Calls & Puts with custom dividend yield and risk-free rate to inspect Delta, Vega & Rho.",
    },
    h1: {
      "zh-hk": "美股長天期期權（LEAPS）理論定價與希臘字母計算機",
      en: "LEAPS Option Pricing, Delta & Rho Calculator",
    },
    intro: {
      "zh-hk":
        "操作 1 年至 2 年期美股 LEAPS（如替換正股的深價內 Call）時，無風險利率（Rho）與股息率對定價的影響遠大於短天期期權。點選下方「AAPL 1年期 LEAPS」預設或輸入你的參數，即時精算合理理論價。",
      en: "For long-dated LEAPS options (180–730+ DTE), risk-free interest rates (Rho), dividend yield, and Vega play a major role in pricing. Click the 1-Yr LEAPS preset or enter your own contract below.",
    },
    keyTakeaways: {
      "zh-hk": [
        "內建無風險利率（預設最新美債利率）與年度股息率手動欄位，長天期定價更準確。",
        "清楚對照 Delta（對正股敏感度）與 N(d₂) 價內機會率在長天期下的差異。",
        "支援計算每股與 1 張合約（100 股）總值，並自動換算參考港幣金額。",
      ],
      en: [
        "Includes editable risk-free rate and dividend yield inputs critical for 1–2 year LEAPS pricing.",
        "Displays both Delta and risk-neutral Prob. ITM side by side.",
        "Shows per-share and 100-share contract theoretical values in USD $ and HK$.",
      ],
    },
  },
  {
    slug: "stock-average-down-calculator",
    toolType: "position_avg",
    title: {
      "zh-hk": "股票溝貨計算機 (2026 免費)｜拉低平均價試算＋反推目標均價需補幾多股",
      en: "Stock Average Down Calculator (Free, 2026) | Target Price Solver",
    },
    description: {
      "zh-hk":
        "港美股免登入免費溝貨計算機：輸入多批買入價即時算出新平均成本與回本升幅 %，內建「反推目標均價」一秒計出要補買幾多股與資金（USD / HKD）。",
      en: "Free stock average down calculator (no login): compute multi-tranche cost basis, breakeven %, and exact additional shares needed to hit any target average price.",
    },
    h1: {
      "zh-hk": "股票溝貨與平均買入價計算機（支援反推目標均價）",
      en: "Stock Average Down & Target Cost Basis Calculator",
    },
    intro: {
      "zh-hk":
        "買入港股或美股後股價回調，想分批溝貨拉低平均成本？在下方輸入每批買入股數與價位，系統即時算出新均價、回本所需升幅，還可以直接反推拉低至目標均價需要補買幾多股與資金。",
      en: "Planning to average down on a pullback? Enter your existing tranches below to calculate your blended cost basis, breakeven %, and the exact shares needed to reach any target average price.",
    },
    keyTakeaways: {
      "zh-hk": [
        "支援 USD（自動換算 ≈ HK$）與 HKD 雙幣切換，港股美股同樣適用。",
        "內建「反推目標均價」功能，輸入想達到的平均價即自動算出應補買股數。",
        "純瀏覽器即時運算，免登入、不收集任何持倉資料。",
      ],
      en: [
        "Supports both USD (with live HKD equivalent) and HKD.",
        "Built-in Reverse Solver tells you the exact additional shares and capital required.",
        "100% browser-local and login-free.",
      ],
    },
  },
  {
    slug: "position-size-kelly-calculator",
    toolType: "position_sizing",
    title: {
      "zh-hk": "止蝕倉位計算機 (2% 法則) & 凱利公式 (免費)｜精算最多可買股數",
      en: "Position Size Calculator (2% Rule) & Kelly Criterion | Free",
    },
    description: {
      "zh-hk":
        "免費股票倉位與風險管理計算機：輸入總資金、2% 最大止蝕風險、買入及止蝕價，一秒算出最多可買股數、風險回報比（R:R）及 Half-Kelly 注碼。",
      en: "Free stock position sizing calculator: enter account equity, 1%–2% risk limit, entry & stop-loss to get exact max shares, R:R ratio & Half-Kelly sizing.",
    },
    h1: {
      "zh-hk": "股票止蝕倉位管理（Position Sizing）與凱利公式計算機",
      en: "Position Sizing (2% Risk Rule) & Kelly Criterion Calculator",
    },
    intro: {
      "zh-hk":
        "穩定獲利的關鍵不只看買什麼，更在於「每一單買幾大」。輸入你的總資金、單筆願意承擔的風險百分比與止蝕價，立即算出最精準的買入股數上限與風險回報比。",
      en: "Consistent risk management starts with sizing every trade objectively. Enter your account equity, max risk %, entry, and stop-loss below to compute exact max shares and R:R.",
    },
    keyTakeaways: {
      "zh-hk": [
        "以「單筆最大虧損金額 ÷ 每股止蝕距離」精算建議股數，杜絕情緒重倉。",
        "同步算出目標止賺價的潛在利潤與風險回報比（Risk-to-Reward Ratio）。",
        "切換至凱利公式分頁可依歷史勝率與盈虧比計算 Half-Kelly 實戰倉位。",
      ],
      en: [
        "Computes exact max shares from your account risk budget and stop-loss distance.",
        "Shows portfolio allocation %, max dollar loss, and Risk-to-Reward ratio.",
        "Includes a dedicated Kelly Criterion tab with Full, Half, and Quarter Kelly outputs.",
      ],
    },
  },
  {
    slug: "sp500-dca-compound-calculator",
    toolType: "compound",
    title: {
      "zh-hk": "DCA 複利計算機｜S&P 500 (VOO/SPY) 月供 20–30年資產與實質購買力 (2026 免費)",
      en: "S&P 500 DCA & Compound Interest Calculator (Free) | Real Value",
    },
    description: {
      "zh-hk":
        "每月定投 S&P 500（VOO / SPY）20–30 年有幾多錢？免費免登入模擬複利雪球與扣除通脹後的今日實質購買力，支援每週／每月定投與 USD / HKD。",
      en: "Free S&P 500 (VOO/SPY) DCA calculator: project 10–40 year monthly or weekly compounding wealth and real inflation-adjusted purchasing power—no login required.",
    },
    h1: {
      "zh-hk": "DCA 複利計算機：S&P 500 定期定額與實質購買力試算",
      en: "S&P 500 Dollar-Cost Averaging (DCA) & Compound Calculator",
    },
    intro: {
      "zh-hk":
        "每月堅持定投 S&P 500 指數 ETF（如 VOO、SPY、CSPX）20 年，複利收益往往會遠超你實際掏出的本金。點選下方 S&P 500 預設或輸入你的月供金額，即時查看名義終值與扣除通脹後的真實購買力。",
      en: "Consistent monthly Dollar-Cost Averaging into S&P 500 ETFs lets compounding do the heavy lifting over 20–30 years. Enter your starting principal and deposit schedule below to model both nominal and real wealth.",
    },
    keyTakeaways: {
      "zh-hk": [
        "支援每月、每週、每年供款頻率，以及每日、每月、每年複利計算。",
        "同步顯示「期末名義總資產」與「扣除通脹今日實質購買力」，規劃更貼地。",
        "支援 USD（自動換算 ≈ HK$）與 HKD 雙幣切換。",
      ],
      en: [
        "Supports weekly, monthly, and annual DCA schedules with daily, monthly, or annual compounding.",
        "Displays both nominal future value and inflation-adjusted purchasing power in today's dollars.",
        "Instant dual-currency display in USD $ and HK$.",
      ],
    },
  },
  {
    slug: "inflation-adjusted-investment-calculator",
    toolType: "compound",
    title: {
      "zh-hk": "通脹調整複利計算機 (免費)｜還原 20–30 年後退休資產的今日購買力",
      en: "Inflation-Adjusted Compound Interest Calculator (Free) | Real Wealth",
    },
    description: {
      "zh-hk":
        "未來 1,000 萬值今日幾多錢？免費輸入預期回報與通脹率（2.5%–3%），雙曲線對比名義終值與扣除通脹後的真實購買力，退休／FIRE 規劃必用。",
      en: "See what your future portfolio is really worth in today's money. Free inflation-adjusted compound interest calculator comparing nominal vs. real purchasing power.",
    },
    h1: {
      "zh-hk": "通脹調整複利與真實購買力計算機（今日幣值還原）",
      en: "Inflation-Adjusted Compound Interest & Purchasing Power Calculator",
    },
    intro: {
      "zh-hk":
        "在 2.5%–3% 年通脹下，25–30 年後的物價會大約翻倍。利用下方計算機同時檢視名義曲線與扣除通脹後的實質購買力曲線，幫你精準設定退休與 FIRE 儲蓄目標。",
      en: "At 2.5%–3% annual inflation, purchasing power roughly halves over 25–30 years. Use our dual-curve calculator below to plan retirement and FIRE milestones in real today's dollars.",
    },
    keyTakeaways: {
      "zh-hk": [
        "綠色實線直接還原成「今天的購買力」，一眼看懂未來這筆錢在今天值多少。",
        "自由調整年均通脹率（0% 至 15%），測試高通脹情境下的抗通脹能力。",
        "自動計算「複利收益佔最終資產比例」，清楚呈現時間複利的威力。",
      ],
      en: [
        "Green curve converts future balances back into today's real purchasing power.",
        "Customize annual inflation (0%–15%) to stress-test long-term plans.",
        "Highlights the exact percentage of final wealth generated by compounding vs. principal.",
      ],
    },
  },
  {
    slug: "ireland-ucits-etf-vs-us-etf-tax",
    toolType: "dividend",
    title: {
      "zh-hk": "愛爾蘭 UCITS ETF (15%) vs 美股 ETF (30%) 股息稅計算機 (2026 免費・免登入)",
      en: "Irish UCITS ETF (15%) vs US ETF (30%) Tax Calculator (Free, 2026, No Login)",
    },
    description: {
      "zh-hk":
        "2026 免費免登入股息稅對比計算機：精算愛爾蘭註冊 UCITS ETF（如 CSPX、VWRA 15% 預扣稅）與美股 ETF（VOO、SPY 30% 稅）20 年累計稅務拖累與實收複利差距（USD $ / ≈ HK$）。",
      en: "Free 2026 no-login dividend tax calculator: compare 15% Irish-domiciled UCITS ETFs (CSPX, VWRA) vs 30% US-domiciled ETFs (VOO, SPY) over 10–30 years with DRIP compounding in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "愛爾蘭 UCITS ETF（15% 稅）vs 美股 ETF（30% 稅）長線稅務拖累計算機",
      en: "Irish UCITS ETF (15%) vs. US ETF (30%) Dividend Withholding Tax Calculator",
    },
    intro: {
      "zh-hk":
        "對於香港及非美國稅務居民而言，追蹤同一指數（例如標普 500 或全球股市）的愛爾蘭註冊 UCITS ETF（如 CSPX、VUAA、VWRA）在美愛稅務協定下股息預扣稅為 15%，而美國本土 ETF（如 VOO、SPY、VT）則為 30%。透過下方互動計算機輸入本金、月供與股息率，客觀量化 10 至 30 年間的累計稅款差額與複利雪球影響。",
      en: "For Hong Kong and non-US tax residents, Irish-domiciled UCITS ETFs (such as CSPX, VUAA, and VWRA) benefit from the US-Ireland tax treaty rate of 15% on US-source dividends, compared with the standard 30% withholding rate on US-domiciled ETFs (such as VOO, SPY, and VT). Model your principal, monthly contributions, and DRIP compounding below to quantify the multi-decade tax drag objectively.",
    },
    keyTakeaways: {
      "zh-hk": [
        "以 USD $100,000（≈ HK$780,000）本金與 2% 股息率計，30% 與 15% 稅率單計首年已相差 USD $300（≈ HK$2,340），在 25 年 DRIP 複利下差距會顯著擴大。",
        "一鍵切換 30% 與 15% 稅率預設情境，同時檢視累計被預扣稅款、期末資產淨值與每月實收現金流。",
        "純瀏覽器端教育及統計試算工具，免登入、支援 USD $ 與參考港幣（≈ HK$）雙幣顯示。",
      ],
      en: [
        "On a USD $100,000 (≈ HK$780,000) balance at a 2% yield, a 15% vs. 30% withholding rate saves USD $300 (≈ HK$2,340) in year one alone and compounds meaningfully over 20–30 years.",
        "Switch between 15% Irish UCITS and 30% US ETF tax presets in one click to compare cumulative withholding tax and net portfolio value.",
        "100% browser-local educational calculator with no login required and dual USD $ / ≈ HK$ output.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "為何愛爾蘭註冊 UCITS ETF 的美股股息預扣稅是 15% 而非 30%？",
          a: "根據美國與愛爾蘭的雙邊稅務協定，在愛爾蘭註冊的 UCITS ETF 收取美國企業派發的股息時，基金層面只需預扣 15% 美國股息稅；且愛爾蘭對非愛爾蘭稅務居民一般不額外徵收第二層股息預扣稅。",
        },
        {
          q: "累積型（Accumulating）UCITS ETF 是否完全免付 15% 股息稅？",
          a: "不是。即使累積型 ETF（如 CSPX、VWRA）不向投資者派發現金而將股息自動再投資，美國企業派息進入愛爾蘭基金時仍會在基金內部預扣 15% 稅款，此效果等同於在本計算機中將稅率設為 15% 並開啟 DRIP。",
        },
        {
          q: "除了 15% 預扣稅差異，比較 UCITS 與美股 ETF 時還需留意甚麼統計指標？",
          a: "進行客觀長期回測時，通常亦會一併比較年度總開支比率（TER / 費用率）、買賣價差及股息收益率高低。當標的股息率越低（例如 1% 以下），費用率差異對長期淨回報的影響比重會相對提高。",
        },
      ],
      en: [
        {
          q: "Why do Irish-domiciled UCITS ETFs face 15% US dividend withholding tax instead of 30%?",
          a: "Under the US-Ireland double taxation treaty, Irish-domiciled UCITS funds pay a reduced 15% Level 1 withholding tax on US equity dividends, and Ireland generally imposes 0% additional Level 2 withholding tax on distributions to non-Irish residents.",
        },
        {
          q: "Do Accumulating UCITS ETFs like CSPX or VWRA avoid the 15% withholding tax?",
          a: "No. Even when an accumulating ETF automatically reinvests dividends inside the fund, the 15% US withholding tax is still deducted at the fund level before reinvestment. In the calculator above, this is modeled by setting the tax rate to 15% with DRIP enabled.",
        },
        {
          q: "What other quantitative factors matter alongside the 15% vs. 30% tax gap?",
          a: "In long-term total return comparisons, expense ratio (TER) and dividend yield both matter. Higher dividend yields amplify the 15% tax-drag savings, whereas for very low-yielding indices a slightly higher fund expense ratio can partially offset the tax advantage.",
        },
      ],
    },
  },
  {
    slug: "schd-dividend-tax-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "SCHD 美股高息 ETF 30% 股息稅計算機 (2026 免費・免登入)｜稅後實收股息試算",
      en: "SCHD Dividend Tax Calculator (30% Non-US Tax) | Free, 2026, No Login",
    },
    description: {
      "zh-hk":
        "2026 免費免登入 SCHD 與美股高息 ETF 試算器：精算香港及非美國投資者扣除 30% 股息預扣稅後的實際股息率、每月稅後現金流與 20 年 DRIP 複利雪球（USD $ / ≈ HK$）。",
      en: "Free 2026 no-login SCHD dividend tax calculator for HK & non-US investors: compute after-tax yield after 30% US withholding tax, monthly net cashflow & 20-year DRIP growth in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "SCHD 及美股高息 ETF 30% 股息稅後實收現金流計算機",
      en: "SCHD & US High-Dividend ETF 30% Withholding Tax Calculator",
    },
    intro: {
      "zh-hk":
        "美股股息成長 ETF（如 SCHD、VYM、DGRO）以穩健派息及歷史股息增長見稱，但非美國稅務居民（包括香港投資者）收取的每筆股息均須預扣 30% 美國稅款，令名義 3.5%–4.0% 的股息率實際降至約 2.45%–2.80%。使用下方計算機輸入投入金額、預期股息增長率與年期，即時核算 30% 稅後的真實每月被動收入。",
      en: "US dividend-growth ETFs such as SCHD, VYM, and DGRO are widely studied for dividend consistency, yet non-US investors face a 30% US withholding tax that reduces a 3.5%–4.0% gross yield to roughly 2.45%–2.80% net. Enter your capital, annual dividend growth rate, and horizon below to project net after-tax monthly income and cumulative tax paid.",
    },
    keyTakeaways: {
      "zh-hk": [
        "30% 預扣稅會將 3.6% 名義股息率直接壓低至 2.52% 實收股息率；每 USD $100,000（≈ HK$780,000）組合每年約預扣 USD $1,080（≈ HK$8,424）。",
        "可同時調整「每年股息增長率（例如 6%–8%）」與 DRIP 開關，檢視股息增長能否在長線抵消稅務拖累。",
        "免登入即時試算，自動列出逐年稅前、稅後股息及成本殖利率（Yield on Cost）。",
      ],
      en: [
        "A 30% withholding tax reduces a 3.6% gross yield to 2.52% net—representing USD $1,080 (≈ HK$8,424) in annual tax withheld per USD $100,000 (≈ HK$780,000) invested.",
        "Model annual dividend growth rates (e.g., 6%–8%) alongside DRIP reinvestment to measure long-term net Yield on Cost.",
        "Free, no-login browser calculation displaying cumulative tax drag and net monthly income in USD $ and ≈ HK$.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "香港投資者持有 SCHD 等美股 ETF 為何會被預扣 30% 股息稅？",
          a: "由於香港與美國並無簽訂全面所得稅雙邊協定，美國註冊的股票及 ETF（如 SCHD）向非美國居民派發股息時，會依據美國稅法自動預扣 30% 非居民預扣稅（NRA Withholding Tax）。",
        },
        {
          q: "在 30% 預扣稅下，如何快速心算美股高息 ETF 的實收股息率？",
          a: "將名義股息率乘以 0.70 即可得出稅後實收股息率。例如名義股息率為 4.0% 時，稅後實收約 2.80%；若為 3.5%，稅後實收約 2.45%。",
        },
        {
          q: "計算機中的 Yield on Cost（成本殖利率）是否已扣除 30% 股息稅？",
          a: "是的。本工具按你設定的預扣稅率（預設 30%）計算每年實收淨股息，並以實收淨股息除以累計投入本金，客觀反映扣除稅務拖累後的長期成本殖利率。",
        },
      ],
      en: [
        {
          q: "Why do Hong Kong and non-treaty investors pay 30% withholding tax on SCHD dividends?",
          a: "Because Hong Kong has no comprehensive income tax treaty with the United States, US-domiciled ETFs like SCHD are subject to the statutory 30% US Non-Resident Alien (NRA) dividend withholding tax.",
        },
        {
          q: "How do you estimate net after-tax yield on a US dividend ETF?",
          a: "Multiply the gross dividend yield by 0.70. For instance, a 3.8% gross yield produces a 2.66% net yield after 30% withholding tax, or USD $2,660 (≈ HK$20,748) net per year on USD $100,000.",
        },
        {
          q: "Does the calculator account for 30% withholding tax when DRIP is turned on?",
          a: "Yes. With DRIP enabled, the tool reinvests only the net after-tax dividend (70% of gross) each year, giving a realistic projection of compounding share count and future monthly cashflow.",
        },
      ],
    },
  },
  {
    slug: "hsi-high-dividend-fire-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "恒指高息藍籌 0% 股息稅 FIRE 退休現金流計算機 (2026 免費・免登入)",
      en: "Hang Seng High-Dividend 0% Tax FIRE Calculator (Free, 2026, No Login)",
    },
    description: {
      "zh-hk":
        "2026 免費免登入港股退休收息計算機：模擬恒生指數本地高息藍籌（0% 股息稅）與中資 H 股（10% 稅）月供＋DRIP 複利，精算每月 HK$20,000–HK$50,000 退休被動現金流所需本金與年期。",
      en: "Free 2026 no-login Hang Seng high-dividend FIRE calculator: model 0% tax HK blue chips vs 10% tax China H-shares with monthly DCA and DRIP to project retirement cashflow in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "恒指高息藍籌（0% 稅）退休現金流與 FIRE 財務自由計算機",
      en: "Hang Seng High-Dividend Blue-Chip (0% Tax) FIRE Cashflow Calculator",
    },
    intro: {
      "zh-hk":
        "香港本地註冊藍籌股及本地收息 ETF 享有 0% 股息預扣稅與 0% 資本增值稅，與美股 30% 預扣稅形成鮮明對比；而 H 股（中國內地註冊企業）一般則預扣 10% 企業所得稅。透過下方計算機比較 0% 與 10% 稅率情景，客觀測算建立目標退休月薪所需的本金規模、供款年期與股息再投資進度。",
      en: "Hong Kong locally domiciled blue-chip equities carry 0% dividend withholding tax and 0% capital gains tax, whereas Mainland-incorporated H-shares typically withhold 10% dividend tax. Use the calculator below to compare 0% vs. 10% tax scenarios and estimate the capital, time horizon, and DRIP compounding required to reach your monthly retirement cashflow target.",
    },
    keyTakeaways: {
      "zh-hk": [
        "以 6% 股息率與 0% 稅率為例，每 USD $100,000（≈ HK$780,000）組合每年可產生 USD $6,000（≈ HK$46,800），即約每月 HK$3,900 實收股息。",
        "內建 0%（香港本地藍籌）與 10%（H 股）稅率對照，清楚量化 10% 稅差在 20 年複利下的累計影響。",
        "支援自訂月供金額、股息增長率與 DRIP 開關，免登入即時生成逐年現金流曲線。",
      ],
      en: [
        "At a 6% yield and 0% tax, every USD $100,000 (≈ HK$780,000) generates USD $6,000 (≈ HK$46,800) annually—roughly HK$3,900 per month net.",
        "Compare 0% HK local blue chips against 10% China H-shares directly to measure multi-decade tax drag.",
        "100% free and login-free with customizable monthly contributions, dividend growth, and DRIP toggling.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "所有在香港聯交所上市的恒指成分股都是 0% 股息稅嗎？",
          a: "並非全部。香港本地註冊公司及部分非內地紅籌股一般免徵股息稅（0%），但於中國內地註冊的 H 股及部分被認定為內地居民企業的紅籌股，派息時通常會預扣 10% 企業所得稅。",
        },
        {
          q: "要達致每月約 HK$30,000（≈ USD $3,846）的免稅股息現金流，理論上需要多少本金？",
          a: "按年度股息總額除以股息率計算：若組合平均淨股息率為 6%，所需本金約為 HK$6,000,000（≈ USD $769,231）；若淨股息率為 5%，則約需 HK$7,200,000（≈ USD $923,077）。",
        },
        {
          q: "高息組合模擬時為何需要同時考量股價波動與股息削減風險？",
          a: "高股息率有時反映市場對盈利放緩的預期。在進行長線退休現金流規劃時，於計算機中測試較保守的股息增長率（例如 0%–2%）或較低股價升幅，有助於建立更具韌性的壓力測試基準。",
        },
      ],
      en: [
        {
          q: "Are all Hang Seng Index constituents subject to 0% dividend withholding tax?",
          a: "No. Locally domiciled Hong Kong companies generally pay 0% dividend withholding tax, whereas Mainland-incorporated H-shares and certain tax-resident red chips typically withhold 10% corporate income tax on dividends.",
        },
        {
          q: "How much capital is mathematically needed for HK$30,000 (≈ USD $3,846) per month in 0%-tax dividends?",
          a: "Divide annual target income (HK$360,000) by net dividend yield: at a 6% net yield, the required portfolio is HK$6,000,000 (≈ USD $769,231); at a 5% net yield, it is HK$7,200,000 (≈ USD $923,077).",
        },
        {
          q: "Why should retirement cashflow projections stress-test lower dividend growth?",
          a: "High starting yields can fluctuate across economic cycles. Testing conservative 0%–2% dividend growth and modest price appreciation in the calculator provides a more objective statistical margin of safety.",
        },
      ],
    },
  },
  {
    slug: "stock-loss-recovery-calculator",
    toolType: "position_avg",
    title: {
      "zh-hk": "股票回本升幅計算機 (2026 免費・免登入)｜跌幅回本 % 與溝貨拉低均價試算",
      en: "Stock Loss Recovery & Breakeven Gain Calculator (Free, 2026, No Login)",
    },
    description: {
      "zh-hk":
        "2026 免費免登入股票跌幅回本計算機：即時算出下跌 20%–80% 後需要反彈幾多 % 才回本，並模擬分批溝貨拉低平均成本後的新回本升幅與所需資金（USD $ / HK$）。",
      en: "Free 2026 no-login stock loss recovery calculator: see the exact % gain required to break even after a drawdown and model how averaging down lowers your breakeven price in USD $ or HK$.",
    },
    h1: {
      "zh-hk": "股票跌幅回本升幅（%）與溝貨拉低成本計算機",
      en: "Stock Loss Recovery (% Gain to Breakeven) & Average Down Calculator",
    },
    intro: {
      "zh-hk":
        "股市虧損與回本升幅並非線性對稱：股價下跌 20% 需要反彈 25% 才回到原點，下跌 50% 則需要大升 100%，而下跌 75% 更需反彈 300%。使用下方工具輸入現有持倉與模擬補倉批次，即時量化回本所需升幅變化，並以「反推目標均價」評估所需追加資金規模。",
      en: "Drawdowns and recoveries are mathematically asymmetric: a 20% drop requires a 25% rebound to break even, a 50% drop requires a 100% gain, and a 75% drop requires a 300% gain. Enter your existing tranches below to calculate your exact breakeven % and model how additional tranches affect capital exposure and average cost.",
    },
    keyTakeaways: {
      "zh-hk": [
        "回本升幅公式 ＝ 跌幅 % ÷ (1 − 跌幅 %)：例如由 USD $100 跌至 USD $60（-40%），需由 USD $60 上升 66.67% 才重返 USD $100。",
        "內建多批次平均成本計算與「反推目標均價」功能，清楚顯示拉低回本線所需的額外股數與資金。",
        "支援 USD $（附 ≈ HK$ 換算）及 HK$ 切換，免登入純本地運算。",
      ],
      en: [
        "Breakeven Gain Formula = Drawdown % ÷ (1 − Drawdown %): a drop from USD $100 to USD $60 (-40%) requires a +66.67% rally to recover.",
        "Compare your current breakeven % against simulated averaging-down scenarios and check exact capital required with the Reverse Target Solver.",
        "Supports USD $ (with ≈ HK$ equivalent) and HK$ with zero login required.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "為甚麼股票跌 50% 後要升 100% 才能回本？",
          a: "因為下跌百分比是以較高的原價為分母，而回升百分比是以較低的現價為分母。例如由 USD $100 跌 50% 至 USD $50，從 USD $50 回升 USD $50 回到 USD $100，升幅即為 50 ÷ 50 = 100%。",
        },
        {
          q: "分批拉低均價（Averaging Down）在數學上如何縮短回本升幅？",
          a: "在較低價位增加股數會令加權平均成本向現價靠攏，因此回到新平均價所需的反彈百分比會下降；但與此同時，單一標的的總投入本金與倉位集中度亦會相應上升。",
        },
        {
          q: "使用反推目標均價計算時，為何不能將目標均價設為等於或低於現價？",
          a: "因為新加入的批次是以現價計算，現有持倉的加權平均價只能無限趨近現價而無法等於或低於現價。目標均價越接近現價，數學上所需的補倉股數會呈指數級增加。",
        },
      ],
      en: [
        {
          q: "Why does a 50% stock loss require a 100% gain to break even?",
          a: "Losses are measured from the higher starting price, while recoveries are measured from the lower depressed base. Falling 50% from USD $100 to USD $50 requires gaining USD $50 on a USD $50 base, which is +100%.",
        },
        {
          q: "How does averaging down mathematically reduce the required recovery %?",
          a: "Adding shares at a lower price pulls your weighted-average cost basis closer to the current market price, lowering the percentage rebound needed to reach breakeven—while proportionally increasing total capital exposed to that single asset.",
        },
        {
          q: "Why does the Target Average Price solver require a target strictly above the current price?",
          a: "A weighted average of a higher existing cost basis and new shares priced at the current market price can approach—but mathematically never equal or drop below—the current price. The closer your target is to current price, the larger the required share count.",
        },
      ],
    },
  },
  {
    slug: "hk-stock-average-down-calculator",
    toolType: "position_avg",
    title: {
      "zh-hk": "港股溝貨計算機 (2026 免費・免登入)｜每手股數、平均成本價與反推補倉手數",
      en: "HK Stock Average Down Calculator (Lot Size & Cost Basis) | Free, 2026, No Login",
    },
    description: {
      "zh-hk":
        "專為香港股市設計的 2026 免費免登入港股溝貨計算機：支援 HK$ 計價，輸入多批買入股數（如每手 100／500／1,000 股）即時精算新平均價、浮動盈虧與反推目標均價所需補倉股數及資金。",
      en: "Free 2026 no-login Hong Kong stock average down calculator in HK$: enter multi-tranche lot quantities (100/500/1,000 shares per lot) to compute blended cost basis, breakeven % & target average price.",
    },
    h1: {
      "zh-hk": "港股溝貨與每手平均成本計算機（支援 HK$ 與反推目標均價）",
      en: "Hong Kong Stock Average Down & Board Lot Cost Basis Calculator",
    },
    intro: {
      "zh-hk":
        "香港股市採用「每手（Board Lot）」交易制度（例如每手 100 股、400 股、500 股或 1,000 股），在分批建倉或溝貨拉低平均成本時，需要按每手倍數精算總股數與所需港幣資金。直接在下方將貨幣切換至 HKD，輸入各批次股數與價格，即可一秒算出最新平均成本與目標均價所需補倉規模。",
      en: "Hong Kong equities trade in fixed board lots (such as 100, 400, 500, or 1,000 shares per lot), making exact share and HK$ capital planning essential when averaging down. Switch the currency selector below to HKD and enter your tranches to calculate your updated average price, unrealized P/L, and exact shares required for any target cost basis.",
    },
    keyTakeaways: {
      "zh-hk": [
        "一鍵切換 HKD（HK$）計價模式，直接對應騰訊（0700.HK）、匯控（0005.HK）、盈富基金（2800.HK）等港股股價與手數。",
        "「反推目標均價」功能自動計算所需補倉股數；將結果除以該股每手股數並向上取整，即可得出實際所需手數。",
        "免登入、無廣告干擾，所有港股持倉數據僅在你的瀏覽器本地運算。",
      ],
      en: [
        "Switch directly to HKD (HK$) mode to model Hong Kong equities and ETFs such as 0700.HK, 0005.HK, or 2800.HK.",
        "Use the Reverse Target Average Price solver to compute required shares, then divide by the stock's board lot size to find whole lots needed.",
        "100% free, no-login browser calculation keeping all position inputs private.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "如何用本計算機換算港股「需要補買幾多手」？",
          a: "在「反推目標均價」輸入你的目標平均價與現價後，系統會顯示所需補倉總股數。只需將該股數除以目標港股的每手股數（例如 2800.HK 每手 500 股、0700.HK 每手 100 股）並向上取整，即為所需手數。",
        },
        {
          q: "港股平均成本是否需要另外計入印花稅及交易徵費？",
          a: "本計算機計算純粹的股份加權平均成本價。在實際港股交易中，每邊交易另涉及香港股票印花稅（目前為 0.1%）、證監會及聯交所徵費等雜費，實際打和價一般會較純股價平均成本高出約 0.2%–0.3%。",
        },
        {
          q: "支援同時記錄超過兩批的港股分批買入紀錄嗎？",
          a: "支援。你可以點擊「新增批次」自由加入多筆不同時間、不同股數與價格的紀錄，系統會即時重新計算加權平均價、總持股數與整體盈虧百分比。",
        },
      ],
      en: [
        {
          q: "How do I convert the Reverse Solver output into Hong Kong board lots?",
          a: "Take the additional share count produced by the Target Average Price solver and divide it by the stock's board lot size (e.g., 100 shares for 0700.HK or 500 shares for 2800.HK), then round up to the nearest whole lot.",
        },
        {
          q: "Does the blended average cost include Hong Kong stamp duty and exchange levies?",
          a: "The calculator computes pure share-weighted cost basis. In live HKEX transactions, statutory stamp duty (0.1% per side) and exchange/regulatory levies typically add roughly 0.2%–0.3% to the round-trip breakeven price.",
        },
        {
          q: "Can I model more than two purchase tranches?",
          a: "Yes. You can add multiple tranches with different share counts and prices, and the calculator instantaneously updates total shares, total HK$ capital, blended average price, and breakeven %.",
        },
      ],
    },
  },
  {
    slug: "earnings-expected-move-calculator",
    toolType: "expected_move",
    title: {
      "zh-hk": "美股業績預期波動計算機 (2026 免費・免登入)｜IV 1σ / 2σ 波幅區間",
      en: "US Earnings Expected Move Calculator (Free, 2026, No Login) | IV 1σ & 2σ",
    },
    description: {
      "zh-hk":
        "2026 免費免登入美股業績期預期波動計算機：輸入現價、引伸波幅（IV）與到期天數，即時算出 NVDA、AAPL、TSLA 業績前後 1σ（68.3%）與 2σ（95.4%）統計價格區間（USD $ / ≈ HK$）。",
      en: "Free 2026 no-login earnings expected move calculator: enter spot price, IV & DTE to compute 1σ (68.3%) and 2σ (95.4%) implied price ranges for US earnings events in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "美股業績期預期波動（Earnings Expected Move）1σ / 2σ 計算機",
      en: "US Earnings Expected Move & Implied Volatility (1σ / 2σ) Calculator",
    },
    intro: {
      "zh-hk":
        "美股企業公布季度業績前，期權市場的引伸波幅（Implied Volatility, IV）往往顯著抽升，反映市場對業績後單日跳空波幅的定價預期。透過下方計算機輸入標的現價、業績當週期權 IV 及距離到期日數（DTE），即可即時繪出 ±1σ（約 68.3%）與 ±2σ（約 95.4%）預期價格區間，並同步與 ATM 跨式期權定價作交叉驗證。",
      en: "Ahead of quarterly earnings announcements, implied volatility (IV) typically rises to price in post-earnings gap risk. Enter spot price, option IV, and days to expiry (DTE) below to visualize the market-implied ±1σ (68.3%) and ±2σ (95.4%) price ranges and cross-check them against ATM straddle pricing.",
    },
    keyTakeaways: {
      "zh-hk": [
        "採用標準統計公式 Expected Move (1σ) = 現價 × IV% × √(DTE / 365)，一秒換算出 USD $（及 ≈ HK$）預期波幅與上下限價位。",
        "內建 NVDA 業績前高 IV（82%、5 天）一鍵示範情境，直觀呈現高波幅下的價格分佈寬度。",
        "同時支援輸入業績當週 ATM Call + Put 價格，對比 IV 公式與 0.85× 造市商法則的定價差異。",
      ],
      en: [
        "Computes 1σ Expected Move = Spot × IV% × √(DTE / 365) with both USD $ and ≈ HK$ equivalents.",
        "Includes a one-click pre-earnings high-IV preset (e.g., 82% IV, 5 DTE) to visualize wide event-risk distributions.",
        "Cross-checks theoretical IV ranges against live ATM Call + Put straddle pricing using the 0.85× market-maker rule.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "業績前計算預期波動時，應該選用哪一個到期日的 IV？",
          a: "應選用「業績公布後最近一個到期日」的期權鏈引伸波幅（通常是當週五到期的週期權），因為該合約的定價最純粹地集中反映了該次業績事件的預期跳空波幅。",
        },
        {
          q: "甚麼是業績後的 IV Crush（引伸波幅驟降）？",
          a: "業績公布前，不確定性推高期權 IV 與時間值；一旦業績結果明朗，事件不確定性消失，期權的 IV 通常會於翌日大幅回落至常態水平，導致未達預期波幅的期權時間值快速收縮。",
        },
        {
          q: "股價在業績後有多大統計機率會超出 ±1σ 預期區間？",
          a: "在常態分佈假設下，約 68.3% 的結果落在 ±1σ 之內，意味著仍有約 31.7% 的統計機率會突破 ±1σ（單邊各約 15.8%）；而超出 ±2σ 的極端事件理論機率約為 4.6%。",
        },
      ],
      en: [
        {
          q: "Which option expiration's IV should be used for an earnings expected move?",
          a: "Use the implied volatility from the nearest expiration immediately following the earnings release (typically that week's Friday expiration), as it isolates the market's pricing of the specific earnings event.",
        },
        {
          q: "What is post-earnings IV Crush?",
          a: "Before earnings, uncertainty inflates implied volatility and extrinsic option value. Immediately after results are released, that uncertainty resolves and IV typically drops sharply toward its normal baseline.",
        },
        {
          q: "How often do stocks move outside their 1σ implied earnings range?",
          a: "Under a standard normal distribution, roughly 68.3% of outcomes finish inside ±1σ and about 31.7% exceed ±1σ (~15.8% per tail), while roughly 4.6% of outcomes exceed ±2σ.",
        },
      ],
    },
  },
  {
    slug: "atm-straddle-implied-move-calculator",
    toolType: "expected_move",
    title: {
      "zh-hk": "ATM 跨式期權預期波幅計算機 (2026 免費・免登入)｜0.85× 造市商法則 vs 1.0× 打和點",
      en: "ATM Straddle Implied Move Calculator (0.85× Rule vs 1.0×) | Free, 2026, No Login",
    },
    description: {
      "zh-hk":
        "2026 免費免登入 ATM Straddle 預期波幅計算機：輸入價平 Call 與 Put 權利金，即時對比造市商 0.85× 預期波幅、1.0× 跨式盈虧平衡區間及 IV 公式差異（USD $ / ≈ HK$）。",
      en: "Free 2026 no-login ATM Straddle implied move calculator: enter ATM Call & Put premiums to compare the 0.85× Market-Maker Rule, 1.0× straddle breakeven & IV formula in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "ATM 跨式期權（Straddle）0.85× 造市商法則 vs 1.0× 打和點計算機",
      en: "ATM Straddle Implied Move (0.85× Market-Maker Rule vs. 1.0× Breakeven) Calculator",
    },
    intro: {
      "zh-hk":
        "在期權定價實務中，直接將最接近現價的價平（ATM）Call 與 Put 權利金相加，能比單看年化 IV 更直接反映期權鏈的真實供需與偏斜（Skew）。本工具同時計算 0.85× 造市商 1σ 經驗波幅與 1.0× 完整跨式打和寬度，並與理論 IV 公式並列對照。",
      en: "Summing the at-the-money (ATM) Call and Put premiums directly captures real option-chain pricing and volatility skew without relying solely on annualized IV approximations. Enter ATM Call and Put quotes below to compare the 0.85× market-maker expected move, the 1.0× full straddle breakeven range, and the standard IV formula side by side.",
    },
    keyTakeaways: {
      "zh-hk": [
        "0.85× 造市商法則 ＝ (ATM Call + ATM Put) × 0.85，是量化分析師估算單一事件 1σ 預期波動的常用快捷模型。",
        "1.0× 完整跨式寬度 ＝ ATM Call + ATM Put，代表跨式組合到期時上下雙邊的理論盈虧平衡距離。",
        "自動標示跨式定價較 IV 公式高出或低出的 USD $（及 ≈ HK$）差額，免登入即用。",
      ],
      en: [
        "0.85× Market-Maker Rule = (ATM Call + ATM Put) × 0.85, widely used to estimate 1σ event-implied moves.",
        "1.0× Full Straddle Width = ATM Call + ATM Put, representing the exact expiration breakeven distance on both sides.",
        "Automatically highlights the USD $ (and ≈ HK$) spread between straddle pricing and the theoretical IV formula—free with no login.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "為甚麼造市商經驗法則會將 ATM 跨式總價乘以 0.85？",
          a: "從統計學上，ATM 跨式期權的理論價值近似於平均絕對偏差（MAD ≈ 0.798σ）。實務上因包含尾部風險定價與微幅偏斜，市場普遍以約 0.85（即 85%）作為由跨式總成本換算至 1σ 預期波幅的基準係數。",
        },
        {
          q: "當 ATM 跨式 0.85× 波幅與 IV 公式結果不一致時，原因何在？",
          a: "差異通常源於期權鏈的波動率微笑（Volatility Smile / Skew）、行權價未能完全等於現價、或交易平台採用的日曆日／交易日年化基準不同。一般而言，ATM 跨式報價更貼近當下盤口真實定價。",
        },
        {
          q: "1.0× 完整跨式寬度在分析上有何參考價值？",
          a: "1.0× 寬度（現價 ± 跨式總權利金）代表買入跨式組合到期時不虧損的邊界，亦是賣出跨式組合開始產生虧損的臨界點，能直觀衡量市場定價的總波幅成本。",
        },
      ],
      en: [
        {
          q: "Why does the Market-Maker Rule multiply the ATM straddle cost by 0.85?",
          a: "Statistically, an ATM straddle's theoretical value closely tracks Mean Absolute Deviation (≈ 0.798σ). Adjusting for fat tails and event skew, practitioners commonly apply an 85% (0.85×) multiplier to approximate the 1σ expected move.",
        },
        {
          q: "Why can the 0.85× straddle estimate differ from the IV formula?",
          a: "Differences typically arise from volatility skew, the nearest strike sitting slightly off the exact spot price, or differences between calendar-day (365) and trading-day (252) annualization conventions.",
        },
        {
          q: "What does the 1.0× full straddle range represent?",
          a: "Spot ± (ATM Call + ATM Put) marks the exact expiration breakeven boundaries of an ATM straddle, showing the full dollar move priced into the combined option premiums.",
        },
      ],
    },
  },
  {
    slug: "weekly-options-expected-move",
    toolType: "expected_move",
    title: {
      "zh-hk": "每週期權 / 0DTE 預期波動計算機 (2026 免費・免登入)｜1天・5天・7天 1σ/2σ 區間",
      en: "Weekly Options (0DTE / 5DTE / 7DTE) Expected Move Calculator | Free, 2026, No Login",
    },
    description: {
      "zh-hk":
        "2026 免費免登入每週期權與短天期（1DTE / 5DTE / 7DTE）預期波動計算機：即時算出 SPY、QQQ 與熱門美股每週 ±1σ 與 ±2σ 統計價格區間及每日 1D 預期波幅（USD $ / ≈ HK$）。",
      en: "Free 2026 no-login weekly options (1DTE / 5DTE / 7DTE) expected move calculator: compute SPY, QQQ & US stock weekly ±1σ / ±2σ implied ranges and daily 1D expected move in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "每週期權（0DTE / 5DTE / 7DTE）預期波動與 1σ / 2σ 統計區間計算機",
      en: "Weekly Options (0DTE / 5DTE / 7DTE) Expected Move & 1σ / 2σ Calculator",
    },
    intro: {
      "zh-hk":
        "指數 ETF（如 SPY、QQQ、IWM）及大型美股提供每週甚至每日到期（0DTE / 1DTE）的短天期期權。由於預期波幅與剩餘時間的平方根（√DTE）成正比，利用下方計算機即可快速換算 1 天、5 天及 7 天期的 ±1σ（68.3%）與 ±2σ（95.4%）統計價格帶，輔助客觀評估行使價分佈。",
      en: "Major index ETFs (SPY, QQQ, IWM) and liquid US equities list weekly and short-dated options (1DTE, 5DTE, 7DTE). Because implied moves scale with the square root of time (√DTE), use the calculator below to convert any option IV into exact 1-day, 5-day, or 7-day ±1σ (68.3%) and ±2σ (95.4%) price bands.",
    },
    keyTakeaways: {
      "zh-hk": [
        "內建 SPY 每週期權（7 天 · IV 14.5%）一鍵示範，並自動同步換算「每日預期波動（1D 1σ）」。",
        "清楚呈現 -2σ、-1σ、現價、+1σ、+2σ 五個統計價位節點，支援 USD $ 與 ≈ HK$ 雙幣對照。",
        "100% 免費免登入，純客觀統計模型運算，適合每週檢視大盤及個股隱含波幅寬度。",
      ],
      en: [
        "Includes a one-click SPY weekly preset (7 DTE · 14.5% IV) plus automatic Daily Expected Move (1D 1σ) conversion.",
        "Displays all five statistical price markers (-2σ, -1σ, Spot, +1σ, +2σ) in USD $ and ≈ HK$.",
        "100% free, login-free statistical tool for evaluating weekly index and single-stock implied ranges.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "如何用年化 IV 換算「單日（1D）」的預期波幅？",
          a: "若按日曆日基準（365 日），單日 1σ 波幅約為 IV ÷ √365（約 IV ÷ 19.1）；若按美股年度交易日基準（252 日），則約為 IV ÷ √252（即市場俗稱的「16 法則」，IV ÷ 15.87）。",
        },
        {
          q: "為甚麼 7 天期（7DTE）的預期波幅並不是 1 天期的 7 倍？",
          a: "在隨機漫步與幾何布朗運動模型下，價格變異數隨時間線性增加，但標準差（波幅）隨時間平方根（√T）擴張。因此 7 天期的預期波幅約為 1 天期的 √7 ≈ 2.65 倍，而非 7 倍。",
        },
        {
          q: "輸入 0DTE（當日到期）期權參數時應如何設定 DTE？",
          a: "對於盤初開市時的當日到期期權，可輸入 DTE = 1（或使用當日 ATM Call + Put 權利金直接以跨式區間對照），以反映完整一個交易日內市場定價的預期波幅。",
        },
      ],
      en: [
        {
          q: "How do you convert annualized IV into a 1-day expected move?",
          a: "On a 365-calendar-day basis, a 1-day 1σ move equals IV ÷ √365 (≈ IV ÷ 19.1). On a 252-trading-day basis, traders often use the 'Rule of 16' (IV ÷ √252 ≈ IV ÷ 15.87).",
        },
        {
          q: "Why is a 7-day expected move not 7 times larger than a 1-day move?",
          a: "Under geometric Brownian motion, variance scales linearly with time, so standard deviation (expected move) scales with √T. A 7-day implied move is therefore √7 ≈ 2.65× a 1-day move, not 7×.",
        },
        {
          q: "How should DTE be entered for 0DTE (same-day expiration) analysis?",
          a: "At the start of the trading session, entering 1 DTE—or entering live same-day ATM Call and Put quotes in the straddle fields—gives a practical benchmark for the full intraday implied range.",
        },
      ],
    },
  },
  {
    slug: "monthly-dca-millionaire-calculator",
    toolType: "compound",
    title: {
      "zh-hk": "月供儲蓄百萬美元／千萬港元計算機 (2026 免費・免登入)｜通脹調整複利試算",
      en: "Monthly DCA Millionaire Calculator (USD $1M / HK$10M) | Free, 2026, No Login",
    },
    description: {
      "zh-hk":
        "2026 免費免登入月供百萬富翁計算機：試算每月定投 USD $1,000（≈ HK$7,800）或 HK$10,000 需要幾多年達致 USD $1,000,000 或 HK$10,000,000，同步顯示扣除通脹後的今日實質購買力。",
      en: "Free 2026 no-login Monthly DCA Millionaire Calculator: see how many years it takes to reach USD $1,000,000 (≈ HK$7.8M) or HK$10M with monthly compounding and inflation-adjusted real value.",
    },
    h1: {
      "zh-hk": "月供定期定額（DCA）達致 USD $1,000,000 / HK$10,000,000 複利計算機",
      en: "Monthly DCA Millionaire Calculator (USD $1M / HK$10M with Inflation)",
    },
    intro: {
      "zh-hk":
        "透過紀律性的每月定期定額供款（Dollar-Cost Averaging, DCA）配合長期複利，時間往往比起步本金更具決定性。在下方輸入起始本金、每月供款額、預期年化回報率與通脹率，即時對比達致 USD $1,000,000（≈ HK$7,800,000）或 HK$10,000,000 所需的年期及扣除通脹後的真實購買力。",
      en: "With disciplined monthly Dollar-Cost Averaging (DCA), time in the market often contributes far more to final wealth than starting principal. Enter your starting capital, monthly deposit, expected annual return, and inflation rate below to project your path to USD $1,000,000 (≈ HK$7.8M) or HK$10,000,000 in both nominal and real purchasing power.",
    },
    keyTakeaways: {
      "zh-hk": [
        "以年化 8% 回報、每月供款 USD $1,000（≈ HK$7,800）為例，約 27 年名義資產可突破 USD $1,000,000（≈ HK$7,800,000），當中超過 65% 來自複利收益。",
        "雙曲線同步呈現「名義終值」與「扣除通脹今日實質購買力」，避免高估數十年後的實際生活水平。",
        "支援 USD $ 與 HK$ 自由切換，以及每週、每月、每年定投頻率，100% 免費免登入。",
      ],
      en: [
        "At an 8% annual return, investing USD $1,000 (≈ HK$7,800) monthly crosses USD $1,000,000 (≈ HK$7.8M) in roughly 27 years, with over 65% coming from compounding.",
        "Dual-curve visualization separates nominal future value from real inflation-adjusted purchasing power in today's money.",
        "Free and login-free with USD $ / HK$ toggle and weekly, monthly, or annual contribution schedules.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "每月定投 USD $1,000（≈ HK$7,800），在不同回報率下大約需要幾多年達致 USD $1,000,000？",
          a: "假設由 USD $0 起步並按月複利：在 7% 年化回報下約需 29 年；在 8% 回報下約需 27 年；在 10% 回報下約需 23 年。若起步已有 USD $50,000（≈ HK$390,000）本金，達標時間可進一步縮短約 3 至 4 年。",
        },
        {
          q: "為甚麼規劃 20–30 年儲蓄目標時必須檢視「扣除通脹後的今日購買力」？",
          a: "在年均 3% 通脹率下，24 年後的物價水平會大約翻倍。屆時帳面上的 USD $1,000,000（≈ HK$7,800,000），在購買力上僅相當於今天的約 USD $492,000（≈ HK$3,837,600），因此同時參考實質購買力曲線更為務實。",
        },
        {
          q: "按月複利與按年複利對最終百萬目標的差距大嗎？",
          a: "在 8% 名義年利率下，按月複利的實際年利率（EAR）約為 8.30%，較按年複利高出約 0.30%。在 25–30 年長週期下，該微幅差異仍可累積出數萬美元的終值分別。",
        },
      ],
      en: [
        {
          q: "How long does USD $1,000 (≈ HK$7,800) per month take to reach USD $1,000,000?",
          a: "Starting from USD $0 with monthly compounding, USD $1,000/month reaches USD $1,000,000 (≈ HK$7.8M) in roughly 29 years at 7% annual return, 27 years at 8%, or 23 years at 10%.",
        },
        {
          q: "Why does inflation adjustment matter for a 25-year USD $1M goal?",
          a: "At 3% annual inflation, purchasing power roughly halves every 24 years—meaning a nominal USD $1,000,000 balance in 24 years equals roughly USD $492,000 (≈ HK$3.84M) in today's real purchasing power.",
        },
        {
          q: "Does increasing monthly DCA early or late make a bigger difference?",
          a: "Increasing contributions in the first 5–10 years has a far greater mathematical impact because early dollars have the longest runway to compound.",
        },
      ],
    },
  },
  {
    slug: "fire-4-percent-rule-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "FIRE 4% 安全提款率與股息現金流計算機 (2026 免費・免登入)｜財務自由數字試算",
      en: "4% FIRE Rule & Dividend Cashflow Calculator (Free, 2026, No Login)",
    },
    description: {
      "zh-hk":
        "2026 免費免登入 FIRE 4% 法則與股息現金流計算機：換算退休所需 25 倍年開支目標本金，對比 4% 提款率與稅後股息被動收入（0% / 15% / 30% 稅），支援 USD $ 與 ≈ HK$。",
      en: "Free 2026 no-login 4% FIRE Rule & dividend cashflow calculator: estimate your 25× annual expense FIRE number and compare 4% withdrawal cashflow vs. after-tax dividends (0% / 15% / 30%) in USD $ & ≈ HK$.",
    },
    h1: {
      "zh-hk": "4% FIRE 安全提款法則與退休股息現金流計算機",
      en: "4% FIRE Safe Withdrawal Rule & Dividend Cashflow Calculator",
    },
    intro: {
      "zh-hk":
        "源於三一研究（Trinity Study）的「4% 法則」指出，若退休投資組合規模達致年度生活開支的 25 倍（即每年提取 4% 並隨通脹調整），在歷史統計回測中具備較高的 30 年存續率。透過下方計算機將股息率設為 4%（或你的目標稅後收益率），即可直觀測算在不同預扣稅率與月供進度下，何時能讓投資現金流覆蓋每月生活開支。",
      en: "The 4% Rule from the Trinity Study estimates that a portfolio equal to 25× annual living expenses can historically sustain inflation-adjusted 4% annual withdrawals over a 30-year horizon. Use the calculator below to model a 4% target cashflow rate—and compare 0%, 15%, and 30% dividend tax drag—to see when your portfolio can cover monthly living costs.",
    },
    keyTakeaways: {
      "zh-hk": [
        "FIRE 目標數字 ＝ 年度開支 × 25：例如每月開支 USD $3,000（≈ HK$23,400，即年開支 USD $36,000），4% 法則對應目標本金為 USD $900,000（≈ HK$7,020,000）。",
        "將計算機股息率設為 4% 並分別測試 0%、15%、30% 稅率，可直觀看出稅務拖累如何影響實際可支配退休月薪。",
        "100% 免費免登入，同步呈現累積期 DRIP 雪球與期末每月實收現金流（USD $ / ≈ HK$）。",
      ],
      en: [
        "FIRE Number = Annual Expenses × 25: e.g., USD $3,000/month (≈ HK$23,400) equals USD $36,000/year, corresponding to a USD $900,000 (≈ HK$7,020,000) target portfolio at 4%.",
        "Test 0%, 15%, and 30% withholding tax presets at a 4% yield to quantify how tax drag impacts net retirement cashflow.",
        "Free, login-free interactive projection displaying both accumulation-phase DRIP growth and projected monthly net income.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "FIRE 4% 法則與純股息收息（Dividend FIRE）在數學上有何分別？",
          a: "傳統 4% 法則屬於「總回報提款」（股息加上部分變現資本增值以湊足 4%），而純股息 FIRE 則希望僅靠稅後股息覆蓋開支而不動用本金股數。兩者在資產總額的 4% 年度現金流起點上一致，但後者受股息稅率影響更為直接。",
        },
        {
          q: "對於 40–50 年的超長退休期，部分研究為何採用 3.5%（約 28.6 倍年開支）？",
          a: "三一研究主要針對 30 年退休週期進行歷史回測。若計劃提早於 35–45 歲退休，投資組合需應對更長期的通脹與早期熊市（Sequence of Returns Risk），因此較保守的統計模型常將初始提款率下調至 3.25%–3.5%。",
        },
        {
          q: "香港投資者計算 FIRE 數字時，應如何計入股息預扣稅影響？",
          a: "若退休現金流主要來自美股 ETF 股息（預扣 30%），實收現金流會比稅前少三成；可於下方計算機直接輸入 0%（香港本地股）、15%（愛爾蘭 UCITS）或 30%（美股）稅率，以稅後實收每月現金流作為達標基準。",
        },
      ],
      en: [
        {
          q: "How does the 4% Safe Withdrawal Rule differ from Dividend FIRE?",
          a: "The classic 4% Rule draws from total return (dividends plus periodic share sales), whereas Dividend FIRE aims to cover living expenses purely from after-tax dividend distributions without reducing share count—making dividend withholding tax a critical variable.",
        },
        {
          q: "Why do early retirees sometimes model 3.5% (28.6× expenses) instead of 4%?",
          a: "The original Trinity Study tested 30-year retirement horizons. For 40–50 year early retirements, a lower 3.25%–3.5% initial rate provides a wider statistical buffer against inflation and sequence-of-returns risk.",
        },
        {
          q: "How should non-US investors factor withholding tax into their FIRE number?",
          a: "Always measure your monthly target against net after-tax cashflow. Testing 0% (HK local equities), 15% (Irish UCITS), or 30% (US-domiciled ETFs) in the calculator shows the exact portfolio size needed after tax drag.",
        },
      ],
    },
  },
];
