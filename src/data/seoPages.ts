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
  {
    slug: "us-dividend-withholding-tax-calculator",
    toolType: "dividend",
    title: {
      "zh-hk": "美股股息預扣稅 30% vs 愛爾蘭 ETF 15% 計算機｜香港投資者長線收息試算",
      en: "US Dividend Withholding Tax Calculator (30% vs 15% Irish UCITS)",
    },
    description: {
      "zh-hk":
        "免費試算香港投資者持有美股（30% 股息稅）與愛爾蘭註冊 UCITS ETF（15% 股息稅）在 10–30 年複利滾存下的稅後被動收入與累計稅務差距。",
      en: "Model 10–30 year after-tax dividend compounding for non-US investors comparing 30% US withholding tax vs. 15% Irish UCITS ETFs.",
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
      "zh-hk": "港股收息股與每月被動收入計算機｜0% 股息稅 vs H 股 10% 稅試算",
      en: "Hong Kong Dividend & Monthly Passive Income Calculator (0% vs 10% Tax)",
    },
    description: {
      "zh-hk":
        "專為香港收息族設計：試算港股藍籌（0% 股息稅）與中資銀行 H 股（10% 股息稅）在每月定投與股息再投資下的未來每月現金流。",
      en: "Calculate monthly after-tax passive income from Hong Kong blue-chip dividend stocks (0% tax) and China H-shares (10% tax) with DRIP.",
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
      "zh-hk": "股息再投資 (DRIP) 複利滾雪球計算機｜20 年成本殖利率試算",
      en: "DRIP Dividend Reinvestment Calculator | Snowball & Yield on Cost",
    },
    description: {
      "zh-hk":
        "比較開啟與關閉股息再投資（DRIP）在 10–40 年後的總資產與每月被動股息差距，並計算成本殖利率（Yield on Cost）。",
      en: "Visualize the compounding power of Dividend Reinvestment (DRIP) over 10–40 years and calculate your long-term Yield on Cost.",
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
      "zh-hk": "買入認購 / 認沽期權 (Long Call & Put) 損益與打和點計算機",
      en: "Long Call & Long Put Profit Calculator | Breakeven & Payoff Chart",
    },
    description: {
      "zh-hk":
        "免費計算美股 Long Call 與 Long Put 的到期打和股價、最大虧損、不同到期股價的淨盈虧（USD & HKD）及 Black-Scholes 價內機會率。",
      en: "Calculate breakeven price, max risk, expiration payoff curves, and Black-Scholes ITM probability for US Long Call and Long Put options.",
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
      "zh-hk": "Bull Call Spread 牛市認購價差計算機｜最大盈虧與風險回報比試算",
      en: "Bull Call Spread Calculator | Vertical Debit Spread Payoff & ROC",
    },
    description: {
      "zh-hk":
        "精算美股 Bull Call Spread（牛市認購價差）淨成本、最大利潤、最大虧損、打和股價與到期盈虧曲線，支援 USD 與 HKD 雙幣顯示。",
      en: "Model US Bull Call Spreads: net debit cost, max profit, max loss, breakeven price, return on capital, and interactive payoff diagram.",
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
      "zh-hk": "美股期權價內機會率 (Prob. ITM) 與獲利機率 (PoP) 計算機",
      en: "Options Probability ITM & Probability of Profit (PoP) Calculator",
    },
    description: {
      "zh-hk":
        "以 Black-Scholes 常態分佈模型 N(d2) 精算美股期權到期落入價內（被行權／接貨）的機率與到期獲利機率（PoP），支援手動輸入 IV 與無風險利率。",
      en: "Compute Black-Scholes N(d2) Probability of expiring In-The-Money (ITM) and Probability of Profit (PoP) with custom IV and risk-free rate.",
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
      "zh-hk": "期權時間值損耗 (Theta Decay) 計算機｜每日時間值衰減曲線圖",
      en: "Option Theta Decay Calculator | Daily Time Value Erosion Curve",
    },
    description: {
      "zh-hk":
        "免費視覺化美股 Call 與 Put 期權的時間值衰減曲線（Theta Decay Curve），即時算出每日時間值損耗金額（USD & HKD）與內在／時間價值佔比。",
      en: "Visualize Call & Put time value erosion from DTE down to expiration and compute daily Theta decay in USD and HKD via Black-Scholes.",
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
      "zh-hk": "美股長天期期權 (LEAPS) 定價、Delta 與利率影響 (Rho) 計算機",
      en: "LEAPS Option Pricing, Delta & Interest Rate (Rho) Calculator",
    },
    description: {
      "zh-hk":
        "專為 1 年以上長天期美股期權（LEAPS）設計的 Black-Scholes 計算機，支援手動輸入股息率與無風險利率，精算理論價、Delta 與 Rho 敏感度。",
      en: "Price long-dated US equity LEAPS options (180–730 DTE) with custom dividend yield and risk-free rate to analyze Delta, Vega, and Rho.",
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
      "zh-hk": "股票溝貨計算機｜平均買入價試算與反推目標均價所需股數",
      en: "Stock Average Down Calculator | Cost Basis & Target Price Solver",
    },
    description: {
      "zh-hk":
        "免費港美股溝貨攤平計算機：支援無限新增買入批次、即時計算新平均價與回本所需升幅，並內建反推目標均價需要補買幾多股。",
      en: "Free stock average down calculator: compute multi-tranche average cost basis, breakeven gain %, and exact shares needed to hit a target average price.",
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
      "zh-hk": "止蝕倉位管理計算機（2% 風控法則）與凱利公式 (Kelly Criterion)",
      en: "Stock Position Size Calculator (2% Rule) & Kelly Criterion",
    },
    description: {
      "zh-hk":
        "輸入總資金、單筆最大風險 %（如 2%）、買入價與止蝕價，精算最多可買股數與風險回報比（R:R），另內建凱利公式 Half-Kelly 注碼計算。",
      en: "Calculate exact share count using the 1%–2% stop-loss risk rule, risk-to-reward ratio, and Full/Half/Quarter Kelly Criterion sizing.",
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
      "zh-hk": "S&P 500 定期定額（DCA）複利計算機｜20–30 年資產與實質購買力試算",
      en: "S&P 500 DCA & Compound Interest Calculator | 20–30 Year Growth",
    },
    description: {
      "zh-hk":
        "免費模擬每月或每週定投 S&P 500（VOO / SPY）在 10–40 年後的複利資產總值，並同步換算扣除通脹後的今日實質購買力。",
      en: "Model monthly or weekly S&P 500 (VOO / SPY) Dollar-Cost Averaging over 10–40 years with nominal future value and inflation-adjusted real purchasing power.",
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
      "zh-hk": "通脹調整複利計算機｜計算 20–30 年後退休資產的真實購買力",
      en: "Inflation-Adjusted Compound Interest & Real Purchasing Power Calculator",
    },
    description: {
      "zh-hk":
        "不要被帳面百萬數字誤導！輸入預期回報率與通脹率（如 2.5%–3%），即時對比未來投資資產的帳面價值與今日實質購買力。",
      en: "Don't let nominal balances mislead your retirement plan. Compare future nominal wealth against real inflation-adjusted purchasing power over 1–50 years.",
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
