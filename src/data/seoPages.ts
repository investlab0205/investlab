export interface SeoLandingPage {
  slug: string;
  toolType: "options" | "regression" | "dividend" | "greeks" | "position_avg" | "position_sizing" | "compound";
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
      "zh-hk": "S&P 500 月供複利計算機 (2026 免費)｜VOO/SPY 20–30年資產與實質購買力",
      en: "S&P 500 DCA & Compound Interest Calculator (Free) | Real Value",
    },
    description: {
      "zh-hk":
        "每月定投 S&P 500（VOO / SPY）20–30 年有幾多錢？免費免登入模擬複利雪球與扣除通脹後的今日實質購買力，支援每週／每月定投與 USD / HKD。",
      en: "Free S&P 500 (VOO/SPY) DCA calculator: project 10–40 year monthly or weekly compounding wealth and real inflation-adjusted purchasing power—no login required.",
    },
    h1: {
      "zh-hk": "S&P 500 定期定額（DCA）複利與實質購買力計算機",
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
];
