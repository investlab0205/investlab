import { SEO_YEAR } from "@/config/site";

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
  quickTable?: {
    caption: { "zh-hk": string; en: string };
    headers: { "zh-hk": string[]; en: string[] };
    rows: { "zh-hk": string[][]; en: string[][] };
    note?: { "zh-hk": string; en: string };
  };
}

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "covered-call-calculator",
    toolType: "options",
    title: {
      "zh-hk": `Covered Call 計算機 (${SEO_YEAR} 免費)｜美股收租年化回報、打和點與被 Call 走機率`,
      en: `Covered Call Calculator (Free, ${SEO_YEAR}) | Yield, Payoff & Prob. ITM`,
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
      en: "Updated daily: interactive 10-year log-linear regression channel for SPY, QQQ, NVDA & 199 HK/US stocks with 10% probability bands, live Z-Score & R². Free, no login.",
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
      "zh-hk": `美股股息預扣稅計算機 (${SEO_YEAR}免費)｜0%/15%/30%試算`,
      en: `US Dividend Withholding Tax Calculator (${SEO_YEAR})`,
    },
    description: {
      "zh-hk":
        "免登入免費試算 0% 港股、10% H股、15% 愛爾蘭 ETF 與 30% 美股股息預扣稅，一鍵開關 DRIP 對比 10–30 年稅後月收息（USD $ / HK$）。",
      en: "Free calculator: compare 0%, 10%, 15% & 30% US dividend withholding tax over 10–30 years with DRIP compounding, tax drag & monthly net income.",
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
    quickTable: {
      caption: {
        "zh-hk": "速查對照表：USD $100,000 滾存 20 年（股息率 4%、年增 5%、股價年升 5%、開啟 DRIP）",
        en: "Quick Comparison: USD $100,000 Over 20 Years (4% Yield, 5% Div Growth, 5% Price Growth, DRIP ON)",
      },
      headers: {
        "zh-hk": ["稅率情境", "20 年後總資產", "第 20 年稅後月收息", "20 年累計被扣稅款"],
        en: ["Withholding Tax Tier", "20Y Final Balance", "Year-20 Monthly Net Div", "20Y Total Tax Paid"],
      },
      rows: {
        "zh-hk": [
          ["0%（香港本地股 / ETF）", "USD $589,717", "USD $1,874 / 月", "USD $0"],
          ["10%（中資 H 股）", "USD $544,515", "USD $1,561 / 月", "USD $20,909"],
          ["15%（愛爾蘭 UCITS ETF）", "USD $523,225", "USD $1,418 / 月", "USD $30,584"],
          ["30%（美國本土股 / ETF）", "USD $464,203", "USD $1,039 / 月", "USD $56,756"],
        ],
        en: [
          ["0% (HK Local Blue Chips)", "USD $589,717", "USD $1,874 / mo", "USD $0"],
          ["10% (China H-Shares)", "USD $544,515", "USD $1,561 / mo", "USD $20,909"],
          ["15% (Irish UCITS ETFs)", "USD $523,225", "USD $1,418 / mo", "USD $30,584"],
          ["30% (US-Domiciled ETFs)", "USD $464,203", "USD $1,039 / mo", "USD $56,756"],
        ],
      },
      note: {
        "zh-hk": "註：以上數值由本頁股息複利計算引擎直接算出，僅作客觀稅務數學示範，不構成任何投資或稅務建議。",
        en: "Note: Exact figures computed by InvestLab's dividend compounding engine for educational illustration only; not financial or tax advice.",
      },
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
      "zh-hk": `期權 Theta 時間值損耗計算機 (${SEO_YEAR})｜每日衰減曲線`,
      en: `Option Theta Decay Calculator (${SEO_YEAR} Free)`,
    },
    description: {
      "zh-hk":
        "免費視覺化美股 Call / Put 期權 Theta 衰減曲線：即時算出每日時間值損耗（USD & HKD）、內在與時間價值佔比，看清最後 30 天加速衰減斜率。",
      en: "Free Option Theta Decay calculator: visualize daily Call & Put time-value erosion to expiry and compute daily Theta in USD $ & HK$.",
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
    quickTable: {
      caption: {
        "zh-hk": "速查表：平價 Call（現價＝行使價 USD $100、IV 30%、無風險利率 4.32%）每日 Theta 衰減",
        en: "Quick Reference: ATM Call Daily Theta Decay (Spot = Strike USD $100, IV 30%, r = 4.32%)",
      },
      headers: {
        "zh-hk": ["剩餘天數 (DTE)", "Call 理論價 (每股)", "每日 Theta (每股)", "每張合約每日衰減 (100股)"],
        en: ["Days to Expiry (DTE)", "Call Fair Value", "Daily Theta / Share", "Daily Theta / Contract"],
      },
      rows: {
        "zh-hk": [
          ["90 天", "USD $6.45", "-USD $0.0385", "-USD $3.85"],
          ["60 天", "USD $5.19", "-USD $0.0460", "-USD $4.60"],
          ["30 天", "USD $3.60", "-USD $0.0629", "-USD $6.29"],
          ["14 天", "USD $2.43", "-USD $0.0895", "-USD $8.95"],
          ["7 天", "USD $1.70", "-USD $0.1242", "-USD $12.42"],
        ],
        en: [
          ["90 DTE", "USD $6.45", "-USD $0.0385", "-USD $3.85"],
          ["60 DTE", "USD $5.19", "-USD $0.0460", "-USD $4.60"],
          ["30 DTE", "USD $3.60", "-USD $0.0629", "-USD $6.29"],
          ["14 DTE", "USD $2.43", "-USD $0.0895", "-USD $8.95"],
          ["7 DTE", "USD $1.70", "-USD $0.1242", "-USD $12.42"],
        ],
      },
      note: {
        "zh-hk": "註：假設正股價格、引伸波幅（IV）及利率維持不變；數值由 Black-Scholes 模型精確算出。",
        en: "Note: Assumes constant spot price, IV, and risk-free rate; exact values generated by Black-Scholes.",
      },
    },
  },
  {
    slug: "leaps-option-pricing-calculator",
    toolType: "greeks",
    title: {
      "zh-hk": `美股 LEAPS 期權定價計算機 (${SEO_YEAR})｜Delta 與利率 Rho`,
      en: `LEAPS Option Pricing Calculator (${SEO_YEAR} Free)`,
    },
    description: {
      "zh-hk":
        "免費長天期美股期權（180–730 天 LEAPS）Black-Scholes 計算機：支援手動股息率與無風險利率，精算合理理論價、Delta、Vega 與 Rho 利率影響。",
      en: "Free LEAPS calculator (180–730 DTE): price long-dated US Calls & Puts with custom dividend yield and risk-free rate to inspect Delta & Rho.",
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
      "zh-hk": `股票溝貨計算機 (${SEO_YEAR}免費)｜反推目標均價需補幾多股`,
      en: `Stock Average Down Calculator (${SEO_YEAR} Free)`,
    },
    description: {
      "zh-hk":
        "免登入免費港美股溝貨計算機：輸入多批買入價即時算新均價與回本升幅 %，內建反推目標均價需補買幾多股與資金（USD $ / HK$）。",
      en: "Free stock average down calculator: compute multi-tranche cost basis, breakeven gain %, and exact extra shares needed for any target average price.",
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
    quickTable: {
      caption: {
        "zh-hk": "溝貨實例速查表（假設現價跌至 USD $70）",
        en: "Average Down Worked Example (Assuming Current Price USD $70)",
      },
      headers: {
        "zh-hk": ["操作階段", "總持股數", "累計總成本", "新平均買入價", "由 USD $70 回本需升"],
        en: ["Tranche Scenario", "Total Shares", "Total Cost", "New Avg Price", "Gain Needed from USD $70"],
      },
      rows: {
        "zh-hk": [
          ["初始買入：100 股 @ USD $100", "100 股", "USD $10,000", "USD $100.00", "+42.86%"],
          ["補買 50 股 @ USD $80", "150 股", "USD $14,000", "USD $93.33", "+33.33%"],
          ["再補 50 股 @ USD $70", "200 股", "USD $17,500", "USD $87.50", "+25.00%"],
          ["目標均價 USD $80（直接補 200 股 @ USD $70）", "300 股", "USD $24,000", "USD $80.00", "+14.29%"],
        ],
        en: [
          ["Initial: 100 sh @ USD $100", "100", "USD $10,000", "USD $100.00", "+42.86%"],
          ["Add 50 sh @ USD $80", "150", "USD $14,000", "USD $93.33", "+33.33%"],
          ["Add 50 sh @ USD $70", "200", "USD $17,500", "USD $87.50", "+25.00%"],
          ["Target USD $80 (add 200 sh @ USD $70)", "300", "USD $24,000", "USD $80.00", "+14.29%"],
        ],
      },
      note: {
        "zh-hk": "註：未計交易費用；純屬平均成本數學試算，不構成補倉或投資建議。",
        en: "Note: Excludes trading commissions; mathematical cost-basis illustration only, not investment advice.",
      },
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
      "zh-hk": `S&P 500 月供複利試算 (${SEO_YEAR})｜VOO/SPY 20年實質回報`,
      en: `S&P 500 (VOO/SPY) DCA Calculator (${SEO_YEAR} Free)`,
    },
    description: {
      "zh-hk":
        "每月定投 S&P 500（VOO / SPY）20–30 年有幾多錢？免費模擬複利終值與扣除通脹後的今日實質購買力（支援 USD $ / HK$）。",
      en: "Free S&P 500 (VOO/SPY) DCA calculator: model 10–30 year monthly compounding wealth and inflation-adjusted real purchasing power—no login.",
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
    quickTable: {
      caption: {
        "zh-hk": "速查表：月供 S&P 500 20 年複利試算（假設年化 8%、每月複利、年通脹 3%）",
        en: "Quick Reference: 20-Year Monthly S&P 500 DCA (8% Nominal Return, 3% Inflation)",
      },
      headers: {
        "zh-hk": ["每月定投金額", "20 年總投入本金", "帳面名義終值", "扣除通脹今日實質購買力"],
        en: ["Monthly DCA", "Total Contributed", "Nominal 20Y Balance", "Today's Real Purchasing Power"],
      },
      rows: {
        "zh-hk": [
          ["USD $500 / 月", "USD $120,000", "USD $294,510", "USD $163,063"],
          ["USD $1,000 / 月", "USD $240,000", "USD $589,020", "USD $326,126"],
          ["USD $2,000 / 月", "USD $480,000", "USD $1,178,041", "USD $652,253"],
          ["USD $3,000 / 月", "USD $720,000", "USD $1,767,061", "USD $978,379"],
        ],
        en: [
          ["USD $500 / mo", "USD $120,000", "USD $294,510", "USD $163,063"],
          ["USD $1,000 / mo", "USD $240,000", "USD $589,020", "USD $326,126"],
          ["USD $2,000 / mo", "USD $480,000", "USD $1,178,041", "USD $652,253"],
          ["USD $3,000 / mo", "USD $720,000", "USD $1,767,061", "USD $978,379"],
        ],
      },
      note: {
        "zh-hk": "註：假設固定回報與通脹率，未扣除股息預扣稅及費用；實際市場回報會波動，僅供複利規劃參考。",
        en: "Note: Illustrative fixed-rate compounding before taxes and fees; actual market returns fluctuate.",
      },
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
      "zh-hk": `愛爾蘭ETF 15% vs 美股 30% 股息稅對比 (${SEO_YEAR}免費)`,
      en: `CSPX/VWRA (15%) vs VOO (30%) Tax Calculator ${SEO_YEAR}`,
    },
    description: {
      "zh-hk":
        "專為香港及非美投資者：對比愛爾蘭 UCITS ETF（CSPX、VWRA 15% 稅）vs 美股 ETF（VOO、SPY 30% 稅）20 年實收股息與累計省稅（USD $ / HK$）。",
      en: "Compare 15% Irish UCITS ETFs (CSPX, VWRA) vs 30% US ETFs (VOO, SPY) over 20 years. Model exact after-tax compounding & tax savings free.",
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
    quickTable: {
      caption: {
        "zh-hk": "愛爾蘭註冊 UCITS ETF vs 美國本土 ETF 核心稅務對照表",
        en: "Irish-Domiciled UCITS ETF vs. US-Domiciled ETF Tax Comparison",
      },
      headers: {
        "zh-hk": ["比較項目", "美股 ETF（VOO / SPY / VT）", "愛爾蘭 UCITS ETF（CSPX / VWRA）"],
        en: ["Feature", "US ETF (VOO / SPY / VT)", "Irish UCITS (CSPX / VWRA)"],
      },
      rows: {
        "zh-hk": [
          ["美股股息預扣稅（香港／非美居民）", "30%", "15%（美愛稅務協定）"],
          ["美國遺產稅風險（逾 USD $60,000）", "可能適用（最高約 40%）", "一般不屬美國遺產"],
          ["S&P 500 代表代號", "VOO / SPY / IVV", "CSPX / VUAA / VUSD"],
          ["全球股市代表代號", "VT", "VWRA / IWDA"],
          ["USD $100k 滾存 20 年累計稅款（2% 息）", "USD $23,666（終值 USD $413,879）", "USD $12,237（終值 USD $437,111）"],
        ],
        en: [
          ["US Dividend Withholding Tax (Non-US)", "30%", "15% (US-Ireland Treaty)"],
          ["US Estate Tax Exposure (> USD $60k)", "Potentially applies (up to ~40%)", "Non-US situs (generally exempt)"],
          ["Popular S&P 500 Tickers", "VOO / SPY / IVV", "CSPX / VUAA / VUSD"],
          ["Popular Global Equity Tickers", "VT", "VWRA / IWDA"],
          ["20Y Tax Drag on USD $100k @ 2% Yield", "USD $23,666 (End: USD $413,879)", "USD $12,237 (End: USD $437,111)"],
        ],
      },
      note: {
        "zh-hk": "註：20 年累計稅款按 2% 起始股息率、5% 股息年增、6% 股價年升及 DRIP 開啟由本頁計算引擎算出；未計個別 ETF 費用率差異，不構成稅務或投資建議。",
        en: "Note: 20Y tax drag modeled at 2% starting yield, 5% div growth, 6% price growth, DRIP ON (excluding ETF TER differences). Educational reference only, not tax advice.",
      },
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
      "zh-hk": `SCHD 美股高息 ETF 30% 股息稅計算機 (${SEO_YEAR} 免費・免登入)｜稅後實收股息試算`,
      en: `SCHD Dividend Tax Calculator (30% Non-US Tax) | Free, ${SEO_YEAR}, No Login`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入 SCHD 與美股高息 ETF 試算器：精算香港及非美國投資者扣除 30% 股息預扣稅後的實際股息率、每月稅後現金流與 20 年 DRIP 複利雪球（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login SCHD dividend tax calculator for HK & non-US investors: compute after-tax yield after 30% US withholding tax, monthly net cashflow & 20-year DRIP growth in USD $ & ≈ HK$.`,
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
      "zh-hk": `恒指高息藍籌 0% 股息稅 FIRE 退休現金流計算機 (${SEO_YEAR} 免費・免登入)`,
      en: `Hang Seng High-Dividend 0% Tax FIRE Calculator (Free, ${SEO_YEAR}, No Login)`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入港股退休收息計算機：模擬恒生指數本地高息藍籌（0% 股息稅）與中資 H 股（10% 稅）月供＋DRIP 複利，精算每月 HK$20,000–HK$50,000 退休被動現金流所需本金與年期。`,
      en: `Free ${SEO_YEAR} no-login Hang Seng high-dividend FIRE calculator: model 0% tax HK blue chips vs 10% tax China H-shares with monthly DCA and DRIP to project retirement cashflow in USD $ & ≈ HK$.`,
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
      "zh-hk": `股票回本升幅計算機 (${SEO_YEAR} 免費・免登入)｜跌幅回本 % 與溝貨拉低均價試算`,
      en: `Stock Loss Recovery & Breakeven Gain Calculator (Free, ${SEO_YEAR}, No Login)`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入股票跌幅回本計算機：即時算出下跌 20%–80% 後需要反彈幾多 % 才回本，並模擬分批溝貨拉低平均成本後的新回本升幅與所需資金（USD $ / HK$）。`,
      en: `Free ${SEO_YEAR} no-login stock loss recovery calculator: see the exact % gain required to break even after a drawdown and model how averaging down lowers your breakeven price in USD $ or HK$.`,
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
    quickTable: {
      caption: {
        "zh-hk": "速查表：股票跌幅 vs 回到原價所需反彈升幅 (%)",
        en: "Quick Reference: Stock Drawdown % vs. Gain Required to Break Even",
      },
      headers: {
        "zh-hk": ["帳面跌幅 (%)", "剩餘市值比例", "回本所需升幅 (%)", "USD $100 例子"],
        en: ["Drawdown (%)", "Remaining Value", "Gain to Break Even", "USD $100 Example"],
      },
      rows: {
        "zh-hk": [
          ["-10%", "90%", "+11.1%", "USD $90 → $100"],
          ["-20%", "80%", "+25.0%", "USD $80 → $100"],
          ["-30%", "70%", "+42.9%", "USD $70 → $100"],
          ["-50%", "50%", "+100.0%", "USD $50 → $100"],
          ["-75%", "25%", "+300.0%", "USD $25 → $100"],
          ["-90%", "10%", "+900.0%", "USD $10 → $100"],
        ],
        en: [
          ["-10%", "90%", "+11.1%", "USD $90 → $100"],
          ["-20%", "80%", "+25.0%", "USD $80 → $100"],
          ["-30%", "70%", "+42.9%", "USD $70 → $100"],
          ["-50%", "50%", "+100.0%", "USD $50 → $100"],
          ["-75%", "25%", "+300.0%", "USD $25 → $100"],
          ["-90%", "10%", "+900.0%", "USD $10 → $100"],
        ],
      },
      note: {
        "zh-hk": "註：公式為 跌幅 ÷ (1 − 跌幅)；未計交易費用與股息，僅作風險數學參考。",
        en: "Note: Formula is Loss ÷ (1 − Loss); excludes dividends and trading fees.",
      },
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
      "zh-hk": `港股溝貨計算機 (${SEO_YEAR} 免費・免登入)｜每手股數、平均成本價與反推補倉手數`,
      en: `HK Stock Average Down Calculator (Lot Size & Cost Basis) | Free, ${SEO_YEAR}, No Login`,
    },
    description: {
      "zh-hk":
        `專為香港股市設計的 ${SEO_YEAR} 免費免登入港股溝貨計算機：支援 HK$ 計價，輸入多批買入股數（如每手 100／500／1,000 股）即時精算新平均價、浮動盈虧與反推目標均價所需補倉股數及資金。`,
      en: `Free ${SEO_YEAR} no-login Hong Kong stock average down calculator in HK$: enter multi-tranche lot quantities (100/500/1,000 shares per lot) to compute blended cost basis, breakeven % & target average price.`,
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
      "zh-hk": `美股業績預期波動計算機 (${SEO_YEAR} 免費・免登入)｜IV 1σ / 2σ 波幅區間`,
      en: `US Earnings Expected Move Calculator (Free, ${SEO_YEAR}, No Login) | IV 1σ & 2σ`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入美股業績期預期波動計算機：輸入現價、引伸波幅（IV）與到期天數，即時算出 NVDA、AAPL、TSLA 業績前後 1σ（68.3%）與 2σ（95.4%）統計價格區間（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login earnings expected move calculator: enter spot price, IV & DTE to compute 1σ (68.3%) and 2σ (95.4%) implied price ranges for US earnings events in USD $ & ≈ HK$.`,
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
      "zh-hk": `ATM 跨式期權預期波幅計算機 (${SEO_YEAR} 免費・免登入)｜0.85× 造市商法則 vs 1.0× 打和點`,
      en: `ATM Straddle Implied Move Calculator (0.85× Rule vs 1.0×) | Free, ${SEO_YEAR}, No Login`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入 ATM Straddle 預期波幅計算機：輸入價平 Call 與 Put 權利金，即時對比造市商 0.85× 預期波幅、1.0× 跨式盈虧平衡區間及 IV 公式差異（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login ATM Straddle implied move calculator: enter ATM Call & Put premiums to compare the 0.85× Market-Maker Rule, 1.0× straddle breakeven & IV formula in USD $ & ≈ HK$.`,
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
      "zh-hk": `每週期權 / 0DTE 預期波動計算機 (${SEO_YEAR} 免費・免登入)｜1天・5天・7天 1σ/2σ 區間`,
      en: `Weekly Options (0DTE / 5DTE / 7DTE) Expected Move Calculator | Free, ${SEO_YEAR}, No Login`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入每週期權與短天期（1DTE / 5DTE / 7DTE）預期波動計算機：即時算出 SPY、QQQ 與熱門美股每週 ±1σ 與 ±2σ 統計價格區間及每日 1D 預期波幅（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login weekly options (1DTE / 5DTE / 7DTE) expected move calculator: compute SPY, QQQ & US stock weekly ±1σ / ±2σ implied ranges and daily 1D expected move in USD $ & ≈ HK$.`,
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
      "zh-hk": `月供儲蓄百萬美元／千萬港元計算機 (${SEO_YEAR} 免費・免登入)｜通脹調整複利試算`,
      en: `Monthly DCA Millionaire Calculator (USD $1M / HK$10M) | Free, ${SEO_YEAR}, No Login`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入月供百萬富翁計算機：試算每月定投 USD $1,000（≈ HK$7,800）或 HK$10,000 需要幾多年達致 USD $1,000,000 或 HK$10,000,000，同步顯示扣除通脹後的今日實質購買力。`,
      en: `Free ${SEO_YEAR} no-login Monthly DCA Millionaire Calculator: see how many years it takes to reach USD $1,000,000 (≈ HK$7.8M) or HK$10M with monthly compounding and inflation-adjusted real value.`,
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
      "zh-hk": `FIRE 4% 安全提款率與股息現金流計算機 (${SEO_YEAR} 免費・免登入)｜財務自由數字試算`,
      en: `4% FIRE Rule & Dividend Cashflow Calculator (Free, ${SEO_YEAR}, No Login)`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入 FIRE 4% 法則與股息現金流計算機：換算退休所需 25 倍年開支目標本金，對比 4% 提款率與稅後股息被動收入（0% / 15% / 30% 稅），支援 USD $ 與 ≈ HK$。`,
      en: `Free ${SEO_YEAR} no-login 4% FIRE Rule & dividend cashflow calculator: estimate your 25× annual expense FIRE number and compare 4% withdrawal cashflow vs. after-tax dividends (0% / 15% / 30%) in USD $ & ≈ HK$.`,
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
  {
    slug: "implied-volatility-calculator",
    toolType: "greeks",
    title: {
      "zh-hk": `期權引伸波幅 (IV) 反推計算機 (${SEO_YEAR} 免費)｜輸入期權價即算 IV`,
      en: `Implied Volatility Calculator (Free, ${SEO_YEAR}) | Black-Scholes IV Solver`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入美股期權引伸波幅（IV）反推計算機：輸入 Call / Put 市場期權價（USD $）、現價、行使價與到期日數，以 Black-Scholes 混合數值法一秒算出年化 IV %、1天／1週預期波幅及完整希臘字母（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login Black-Scholes Implied Volatility (IV) solver: enter Call or Put market price (USD $), spot, strike & DTE to compute annualized IV %, 1-day/1-week expected move & full Greeks in USD $ & ≈ HK$.`,
    },
    h1: {
      "zh-hk": "美股期權引伸波幅（Implied Volatility, IV）反推計算機",
      en: "Black-Scholes Implied Volatility (IV) Reverse Calculator & Greeks Solver",
    },
    intro: {
      "zh-hk":
        "引伸波幅（Implied Volatility, IV）代表期權市場報價中所隱含的未來年化價格波動率預期。透過下方「引伸波幅反推計算機（期權價 → IV %）」，只需輸入 Call 或 Put 的市場報價（USD $）、正股現價、行使價與剩餘天數，系統即採用混合牛頓—拉夫森（Newton-Raphson）與二分法精準求解年化 IV %，並同步換算合約總值（USD $ / ≈ HK$）、1 天及 1 週預期波幅與完整希臘字母。",
      en: "Implied Volatility (IV) measures the market's annualized volatility expectation embedded directly in a live option price. Using the Reverse Implied Volatility Solver (Price → IV %) below, enter any Call or Put quote in USD $, spot price, strike, and days to expiry to solve exact Black-Scholes IV %, contract value (USD $ / ≈ HK$), 1-day and 1-week expected moves, and full option Greeks instantly.",
    },
    keyTakeaways: {
      "zh-hk": [
        "採用混合 Newton-Raphson 與二分法在 0.01% 至 500% IV 區間內高速求解，並自動檢查折現內在價值下限與無套利邊界。",
        "例如輸入 USD $135 現價、USD $135 行使價、30 天到期與 USD $7.60（每張合約 USD $760.00 ≈ HK$5,958）Call 報價，即時反推出年化 IV 及對應 Delta、Gamma、Theta、Vega 與 Rho。",
        "同步由求解後的 IV 自動推算 1 天（1D）與 1 週（7D）±1σ 統計預期波幅，免登入純本地瀏覽器即時運算。",
      ],
      en: [
        "Uses a hybrid Newton-Raphson and bisection solver across 0.01%–500% IV with automatic no-arbitrage and discounted intrinsic-floor validation.",
        "For example, entering a USD $7.60 per-share quote (USD $760.00 ≈ HK$5,958 per 100-share contract) on a 30-day USD $135 ATM Call instantly returns annualized IV alongside Delta, Gamma, Theta, Vega, and Rho.",
        "Automatically derives 1-day and 1-week ±1σ statistical expected moves from the solved IV—100% free and login-free.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "Black-Scholes 模型如何從市場期權價格反推出引伸波幅（IV）？",
          a: "由於 Black-Scholes 定價公式無法以封閉解析式直接解出波動率 σ，數值計算機透過反覆代入不同的 σ 令理論期權價逼近輸入的市場報價；由於期權價格隨波動率嚴格單調遞增，結合牛頓切線法（利用 Vega 導數）與二分法可在極少迭代次數內保證收斂。",
        },
        {
          q: "為何輸入某些價內（ITM）期權報價時會提示「低於理論內在價值下限」？",
          a: "根據無套利定價原理，歐式 Call 的理論價格必不低於折現內在價值 max(0, S·e^(-qT) − K·e^(-rT))，Put 則不低於 max(0, K·e^(-rT) − S·e^(-qT))。若輸入的市場價等於或低於該下限（例如盤口買賣差價過寬或忘記填寫股息率），數學上便不存在任何正數 IV 對應。",
        },
        {
          q: "反推出的年化 IV（%）如何用於觀察 1 天或 1 週的統計預期波幅？",
          a: "年化 IV 代表一年期的 ±1σ 統計波動幅度。按日曆日換算時，1 天預期波幅約為「現價 × IV% × √(1/365)」，1 週預期波幅約為「現價 × IV% × √(7/365)」，本工具會在得出 IV 後自動同步顯示對應的 USD $（與 ≈ HK$）區間。",
        },
      ],
      en: [
        {
          q: "How does a reverse Black-Scholes calculator solve for Implied Volatility from an option price?",
          a: "Because the Black-Scholes equation has no closed-form inverse for volatility (σ), numerical solvers iteratively match the theoretical option price to your market quote. Because option price increases strictly with volatility, pairing Newton-Raphson steps (using Vega) with bisection guarantees rapid convergence.",
        },
        {
          q: "Why does the solver warn when an option price is below its intrinsic floor?",
          a: "Under no-arbitrage bounds, a Call cannot trade below its discounted intrinsic floor max(0, S·e^(-qT) − K·e^(-rT)) and a Put cannot trade below max(0, K·e^(-rT) − S·e^(-qT)). If a stale quote or omitted dividend yield places the entered price at or below that floor, no positive IV can satisfy the equation.",
        },
        {
          q: "How does solved annualized IV translate into 1-day and 1-week expected moves?",
          a: "Annualized IV represents a 1-year ±1σ statistical move. Scaling by the square root of time yields a 1-day expected move of Spot × IV% × √(1/365) and a 1-week expected move of Spot × IV% × √(7/365), both displayed automatically in USD $ and ≈ HK$.",
        },
      ],
    },
  },
  {
    slug: "cspx-vs-voo-dividend-tax",
    toolType: "dividend",
    title: {
      "zh-hk": `CSPX (15% 稅) vs VOO (30% 稅) 標普 500 股息稅計算機 (${SEO_YEAR} 免費・免登入)`,
      en: `CSPX vs VOO Dividend Tax Calculator (15% vs 30%) | Free, ${SEO_YEAR}`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入 CSPX vs VOO 標普 500 ETF 股息預扣稅對比計算機：精算香港及非美國投資者 15% 愛爾蘭 UCITS 與 30% 美股股息稅在 10–30 年 DRIP 複利下的累計稅額與實收資產差距（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login CSPX vs VOO dividend withholding tax calculator: compare 15% Irish UCITS (CSPX) vs 30% US ETF (VOO) S&P 500 tax drag, net yield & 10–30 year DRIP compounding in USD $ & ≈ HK$.`,
    },
    h1: {
      "zh-hk": "CSPX（15% 愛爾蘭 UCITS）vs VOO（30% 美股）標普 500 股息稅對比計算機",
      en: "CSPX (15% Irish UCITS) vs. VOO (30% US ETF) S&P 500 Dividend Tax Calculator",
    },
    intro: {
      "zh-hk":
        "CSPX（愛爾蘭註冊累積型標普 500 UCITS ETF）與 VOO（美國註冊派息型標普 500 ETF）同樣追蹤 S&P 500 指數，但對非美國稅務居民而言存在核心稅務與結構差異：VOO 派息須預扣 30% 美國股息稅，而 CSPX 依據美愛稅務協定在基金層面僅預扣 15% 並自動再投資。使用下方計算機代入標普 500 約 1.3%–1.5% 股息率與不同年期，客觀對比兩者的長期稅務拖累與費用率權衡。",
      en: "CSPX (Irish-domiciled accumulating S&P 500 UCITS ETF) and VOO (US-domiciled distributing S&P 500 ETF) track the same S&P 500 index, yet non-US investors face a 15% fund-level US dividend withholding rate in CSPX versus 30% on VOO distributions. Use the calculator below to compare 15% vs. 30% withholding tax across a 1.3%–1.5% S&P 500 yield over 10 to 30 years.",
    },
    keyTakeaways: {
      "zh-hk": [
        "假設 S&P 500 股息率為 1.4%，30% 預扣稅相當於每年約 0.42% 稅務拖累，而 15% 預扣稅為約 0.21%；扣除年度費用率差（CSPX 約 0.07% vs VOO 約 0.03%）後，淨年化優勢約 0.17%。",
        "以 USD $100,000（≈ HK$780,000）起始本金加上每月供款 USD $1,000（≈ HK$7,800）試算 25 年，15% 與 30% 稅率累計少扣稅款可達數萬美元。",
        "開啟 DRIP 模式並將稅率設為 15%，即可直接模擬累積型 ETF（CSPX / VUAA）內部自動股息再投資的數學效果（USD $ / ≈ HK$）。",
      ],
      en: [
        "At a 1.4% S&P 500 dividend yield, 30% withholding creates ~0.42%/yr tax drag vs. ~0.21%/yr at 15%; even after factoring the ~0.04% expense-ratio spread (0.07% vs. 0.03%), the net annual drag difference is roughly 0.17%.",
        "On a USD $100,000 (≈ HK$780,000) portfolio with USD $1,000/month (≈ HK$7,800) contributions over 25 years, cutting withholding tax from 30% to 15% compounds into tens of thousands of USD $ in cumulative savings.",
        "Enabling DRIP at a 15% tax rate directly models the fund-level internal reinvestment mechanics of accumulating UCITS ETFs like CSPX in USD $ and ≈ HK$.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "VOO 的年度費用率（0.03%）低於 CSPX（0.07%），加上股息稅後兩者年化成本差距如何計算？",
          a: "將「年度費用率（TER）＋（股息率 × 預扣稅率）」相加即可客觀估算總年度拖累。在 1.4% 股息率下，VOO 約為 0.03% + (1.4% × 30%) = 0.45%；CSPX 約為 0.07% + (1.4% × 15%) = 0.28%，兩者相差約 0.17 個百分點。",
        },
        {
          q: "除了 15% 股息稅之外，愛爾蘭註冊 CSPX 與美國註冊 VOO 在美國遺產稅（Estate Tax）規則上有何分別？",
          a: "根據現行美國稅法，非美國居民直接持有的美國註冊資產（如 VOO）若超過 USD $60,000（≈ HK$468,000）免稅額，原則上屬於美國遺產稅徵收範圍；而愛爾蘭註冊 UCITS ETF（如 CSPX）屬非美國註冊證券（Non-US Situs），一般不納入美國聯邦遺產稅範圍。實際稅務處理應諮詢合資格稅務顧問。",
        },
        {
          q: "CSPX 每股單價較高，是否有同樣 15% 預扣稅但單價較低的標普 500 UCITS 對照指標？",
          a: "市場上亦存在追蹤同一 S&P 500 指數、同樣於愛爾蘭註冊且享 15% 預扣稅的較低單價累積型（如 VUAA）或派息型（如 VUSD）UCITS ETF，在純股息稅與複利試算模型上適用相同的 15% 預扣稅參數。",
        },
      ],
      en: [
        {
          q: "VOO has a lower expense ratio (0.03%) than CSPX (0.07%)—how do you compare total annual drag?",
          a: "Add Expense Ratio + (Dividend Yield × Withholding Tax Rate). At a 1.4% S&P 500 yield, VOO's combined annual drag is ~0.03% + 0.42% = 0.45%, whereas CSPX's is ~0.07% + 0.21% = 0.28%—a net difference of roughly 0.17% per year.",
        },
        {
          q: "How do US estate tax situs rules differ between US-domiciled VOO and Irish-domiciled CSPX?",
          a: "Under current US tax rules, US-domiciled ETFs such as VOO are generally considered US-situs assets subject to US estate tax above the USD $60,000 (≈ HK$468,000) non-resident exemption threshold, whereas Irish-domiciled UCITS ETFs like CSPX are non-US-situs securities. Investors should confirm specific obligations with a qualified tax advisor.",
        },
        {
          q: "Does this 15% calculation also apply to other Irish S&P 500 UCITS ETFs like VUAA or VUSD?",
          a: "Yes. Any Irish-domiciled physical S&P 500 UCITS ETF—whether accumulating (CSPX, VUAA) or distributing (VUSD)—faces the same 15% US-Ireland treaty withholding rate at the fund level.",
        },
      ],
    },
  },
  {
    slug: "vwra-vs-vt-dividend-tax",
    toolType: "dividend",
    title: {
      "zh-hk": `VWRA (15% 稅) vs VT (30% 稅) 全球股票 ETF 股息稅計算機 (${SEO_YEAR} 免費)`,
      en: `VWRA vs VT Dividend Tax Calculator (15% UCITS vs 30% US) | Free, ${SEO_YEAR}`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入 VWRA vs VT 全球股市 ETF 股息預扣稅對比試算：量化愛爾蘭 UCITS（VWRA 15% 美股稅）與美股 ETF（VT 30% 全數預扣）20–30 年稅務拖累與複利淨值差距（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login VWRA vs VT global ETF dividend tax calculator: compare Irish UCITS VWRA (15% US treaty rate) vs US-domiciled VT (30% flat withholding) over 10–30 years in USD $ & ≈ HK$.`,
    },
    h1: {
      "zh-hk": "VWRA（愛爾蘭 UCITS）vs VT（美國註冊）全球股市 ETF 股息稅計算機",
      en: "VWRA (Irish UCITS) vs. VT (US ETF) Global Equity Dividend Tax Calculator",
    },
    intro: {
      "zh-hk":
        "全球分散型指數 ETF 中，VT（追蹤 FTSE Global All Cap）於美國註冊，向香港等非美國稅務居民派發的「全部股息」（不論來源是美國還是歐洲、日本企業）均統一預扣 30% 美國股息稅；而愛爾蘭註冊的 VWRA（追蹤 FTSE All-World）除享有美股部分 15% 協定稅率外，非美地區企業股息亦不會被額外徵收美國 30% 二級稅。在下方輸入本金與 1.8%–2.1% 全球股息率，即可量化長線複利差距。",
      en: "Among all-world equity ETFs, US-domiciled VT withholds a flat 30% US tax on the entire distribution paid to non-treaty investors—even on dividends originating from non-US companies—whereas Irish-domiciled VWRA pays 15% on its US equity sleeve and avoids a second US withholding layer on international dividends. Model a 1.8%–2.1% global dividend yield below to compare cumulative tax drag in USD $ and ≈ HK$.",
    },
    keyTakeaways: {
      "zh-hk": [
        "以全球股市約 2.0% 股息率估算，VT 面對約 0.60%/年股息預扣稅拖累，而 VWRA 綜合一層預扣稅率一般落在約 12%–15%（約 0.24%–0.30%/年），兩者稅務差距明顯高於標普 500 ETF。",
        "即使扣除兩者年度開支比率差距（VWRA 約 0.22% vs VT 約 0.07%，相差 0.15%），在 2.0% 股息率下 15% 稅率情景仍具備約 0.15%–0.20%/年淨稅後優勢。",
        "以 USD $200,000（≈ HK$1,560,000）組合進行 20 年複利對比，可即時檢視累計少付稅額及期末資產淨值（USD $ / ≈ HK$）。",
      ],
      en: [
        "At a ~2.0% global dividend yield, VT incurs roughly 0.60%/yr in US withholding drag versus roughly 0.24%–0.30%/yr effective Level-1 drag for VWRA—a wider tax gap than on lower-yielding US-only indices.",
        "Even after subtracting the ~0.15% expense ratio gap (VWRA ~0.22% vs. VT ~0.07%), lower dividend withholding can still leave a net ~0.15%–0.20%/yr mathematical advantage at a 2% yield.",
        "Test a USD $200,000 (≈ HK$1,560,000) portfolio over 20–30 years with DRIP enabled to compare net compounding in USD $ and ≈ HK$.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "為甚麼持有 VT 時，連歐洲或日本公司的股息也要被扣 30% 美國稅？",
          a: "因為 VT 是於美國註冊的投資公司，其向非美國居民派發的基金股息在稅法上整體被視為美國來源股息（US-source dividend），因此除了基金內部已繳付的海外預扣稅（Level 1）外，派給非美國投資者時會再對整筆股息徵收 30% 美國二級預扣稅（Level 2）。",
        },
        {
          q: "在本計算機模擬 VWRA vs VT 時，應分別輸入多少預扣稅率？",
          a: "模擬 VT 時可輸入 30%（代表二級美國預扣稅，實際總拖累尚包含外國成分股的一級稅）；模擬 VWRA 時一般輸入 13%–15% 作為綜合股息稅基準並開啟 DRIP，以對比兩者在長線複利下的淨回報走勢。",
        },
        {
          q: "VWRA 與 VT 在追蹤指數成分股數量上有何統計分別？",
          a: "VT 追蹤 FTSE Global All Cap Index，涵蓋全球大型、中型及小型股（逾 9,000 隻成分股）；VWRA 追蹤 FTSE All-World Index，涵蓋全球大型及中型股（約 3,600 隻成分股），兩者按市值加權的長期相關性極高。",
        },
      ],
      en: [
        {
          q: "Why does VT incur 30% US withholding tax even on dividends from European or Japanese holdings?",
          a: "Because VT is US-domiciled, its distributions to non-US residents are treated as US-source dividends and taxed at 30% (Level 2) on top of any foreign withholding already paid inside the fund (Level 1). Irish-domiciled VWRA avoids that 30% Level 2 tax entirely.",
        },
        {
          q: "What tax rates should I enter in the calculator to compare VWRA and VT?",
          a: "Enter 30% for VT and 13%–15% (with DRIP turned ON to reflect internal accumulation) for VWRA to approximate the effective dividend withholding drag difference over 10–30 years.",
        },
        {
          q: "How do the underlying indices of VWRA and VT differ structurally?",
          a: "VT tracks the FTSE Global All Cap Index (large-, mid-, and small-cap equities worldwide), whereas VWRA tracks the FTSE All-World Index (large- and mid-cap equities worldwide). Because both are market-cap weighted, their long-term price correlation is historically very high.",
        },
      ],
    },
  },
  {
    slug: "qqqm-vs-eqqq-ucits-tax",
    toolType: "dividend",
    title: {
      "zh-hk": `QQQ / QQQM (30%) vs EQQQ / CNDX (15%) 納指 100 稅務與費用率計算機 (${SEO_YEAR} 免費)`,
      en: `QQQ / QQQM vs EQQQ / CNDX Dividend Tax & TER Calculator (Free, ${SEO_YEAR})`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入納斯達克 100 ETF 試算器：對比 QQQ / QQQM（30% 稅、0.15%–0.20% 費用率）與愛爾蘭 UCITS EQQQ / CNDX（15% 稅、0.30%–0.33% 費用率）在低股息率下的真實年度總拖累（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login Nasdaq-100 ETF tax calculator: compare QQQ / QQQM (30% US tax, 0.15%–0.20% TER) vs Irish UCITS EQQQ / CNDX (15% tax, 0.30%–0.33% TER) at low ~0.6% dividend yields in USD $ & ≈ HK$.`,
    },
    h1: {
      "zh-hk": "QQQ / QQQM（30% 稅）vs EQQQ / CNDX（15% UCITS）納指 100 稅務拖累計算機",
      en: "QQQ / QQQM (30%) vs. EQQQ / CNDX (15% Irish UCITS) Nasdaq-100 Tax Calculator",
    },
    intro: {
      "zh-hk":
        "與標普 500 或高息股不同，納斯達克 100 指數（Nasdaq-100）科技權重高、平均股息率往往僅約 0.55%–0.70%。在如此低的股息率下，愛爾蘭註冊 UCITS ETF（如 CNDX / EQQQ，15% 預扣稅但費用率約 0.30%–0.33%）所省下的股息稅，與美國註冊 QQQM（30% 預扣稅但費用率僅 0.15%）之間的淨年化成本差距極為微妙。用下方計算機輸入 0.6% 股息率與投資年期，客觀核對真實稅額差異。",
      en: "Unlike high-dividend funds, the Nasdaq-100 carries a modest dividend yield of roughly 0.55%–0.70%. At such low yields, the 15% dividend tax savings of Irish UCITS ETFs (CNDX / EQQQ, ~0.30%–0.33% TER) must be weighed mathematically against the lower expense ratio of US-domiciled QQQM (0.15% TER, 30% tax). Model a 0.6% yield below to inspect exact dollar tax drag in USD $ and ≈ HK$.",
    },
    keyTakeaways: {
      "zh-hk": [
        "在 0.60% 股息率下，30% 與 15% 預扣稅每年僅相差 0.09%（每 USD $100,000 ≈ HK$780,000 每年相差約 USD $90 ≈ HK$702），低於 QQQM（0.15%）與 CNDX（0.33%）之間 0.18% 的費用率差。",
        "若納指未來股息率上升至 1.2% 以上，15% 預扣稅節省的 0.18%/年便會追平費用率差距；本計算機支援自由調整股息率及股息增長率進行壓力測試。",
        "客觀呈現年度稅額、累計被扣稅款與複利淨值（USD $ / ≈ HK$），免登入即時計算。",
      ],
      en: [
        "At a 0.60% dividend yield, 30% vs. 15% withholding saves just 0.09%/yr—about USD $90 (≈ HK$702) per year on USD $100,000 (≈ HK$780,000)—which is smaller than the 0.18% TER gap between QQQM (0.15%) and CNDX (0.33%).",
        "If Nasdaq-100 dividend yields rise above ~1.2%, the 15% tax saving (0.18%/yr) offsets the higher UCITS expense ratio—adjustable directly in the calculator below.",
        "100% free, login-free projection showing exact annual tax drag and multi-decade DRIP compounding in USD $ and ≈ HK$.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "為甚麼在低股息率（例如 0.6%）的納指 100 ETF 上，愛爾蘭 UCITS 未必在總年度成本上勝出？",
          a: "年度總成本拖累 ≈ 費用率（TER）＋（股息率 × 預扣稅率）。以 0.6% 股息率計算：QQQM 約為 0.15% + 0.18% = 0.33%；QQQ 約為 0.20% + 0.18% = 0.38%；而 CNDX / EQQQ 約為 0.30%–0.33% + 0.09% = 0.39%–0.42%。因此當股息率偏低時，費用率權重高於股息稅差異。",
        },
        {
          q: "除了純股息稅與費用率計算，CNDX / EQQQ 與 QQQ / QQQM 在結構上還有甚麼客觀差異？",
          a: "主要差異包括註冊地（愛爾蘭非美國註冊證券 vs 美國註冊證券涉及的遺產稅規範）、派息方式（CNDX 為累積型自動再投資、EQQQ 及 QQQ/QQQM 為派息型）以及交易所交易時段與流動性差異。",
        },
        {
          q: "若科技巨頭逐年提高派息（例如股息增長率 10%），長期下來 30% 與 15% 稅差會擴大嗎？",
          a: "會。隨着企業步入成熟期及股息率上升，每年被預扣的股息金額會同步放大。你可以在下方計算機將「股息增長率」調高至 8%–10%，觀察 20 年後兩者的累計稅務差額變化。",
        },
      ],
      en: [
        {
          q: "Why does the 15% UCITS tax advantage shrink on low-yielding Nasdaq-100 ETFs?",
          a: "Combined annual drag equals TER + (Dividend Yield × Withholding Rate). At a 0.6% yield, QQQM totals ~0.15% + 0.18% = 0.33%, whereas CNDX/EQQQ totals ~0.30%–0.33% + 0.09% = 0.39%–0.42%. When dividend yield is very low, expense ratio dominates withholding tax.",
        },
        {
          q: "What structural factors separate CNDX / EQQQ from QQQ / QQQM beyond annual fee-plus-tax math?",
          a: "Key structural differences include domicile (Irish non-US-situs vs. US-situs estate tax treatment), distribution policy (CNDX is accumulating while EQQQ, QQQ, and QQQM distribute cash), trading hours, and bid-ask spreads.",
        },
        {
          q: "At what dividend yield does a 15% UCITS ETF break even on a 0.18% higher expense ratio?",
          a: "Mathematically, breakeven yield = TER Difference ÷ Tax Rate Difference = 0.18% ÷ 15% = 1.20%. Below a 1.20% yield, the lower-TER 30%-tax fund has lower combined fee-plus-tax drag; above 1.20%, the 15%-tax fund takes the lead.",
        },
      ],
    },
  },
  {
    slug: "taiwan-singapore-us-dividend-tax",
    toolType: "dividend",
    title: {
      "zh-hk": `香港・台灣・新加坡投資者美股 30% 股息預扣稅 vs 15% UCITS 計算機 (${SEO_YEAR} 免費)`,
      en: `HK, Taiwan & Singapore US 30% Dividend Withholding Tax Calculator (Free, ${SEO_YEAR})`,
    },
    description: {
      "zh-hk":
        `${SEO_YEAR} 免費免登入亞太區（香港、台灣、新加坡）美股股息預扣稅計算機：精算 30% 非美國稅務居民股息預扣稅與 15% 愛爾蘭 UCITS 協定稅率在 10–30 年複利下的實收股息與稅務拖累（USD $ / ≈ HK$）。`,
      en: `Free ${SEO_YEAR} no-login US dividend withholding tax calculator for Hong Kong, Taiwan & Singapore investors: quantify 30% non-treaty US tax vs 15% Irish UCITS ETFs over 10–30 years in USD $ & ≈ HK$.`,
    },
    h1: {
      "zh-hk": "香港、台灣及新加坡投資者：美股 30% 股息預扣稅 vs 15% UCITS 試算器",
      en: "Hong Kong, Taiwan & Singapore Investors: 30% US Dividend Tax vs. 15% UCITS Calculator",
    },
    intro: {
      "zh-hk":
        "香港、台灣及新加坡目前均未與美國簽訂全面所得稅雙邊稅務協定，因此三地稅務居民持有美國註冊股票及 ETF（如 VOO、SPY、VT、SCHD）時，美股股息一律適用法定 30% 非居民預扣稅（NRA Withholding Tax）；相對而言，愛爾蘭註冊 UCITS ETF 則適用美愛協定 15% 預扣稅率。透過下方互動工具，即時試算 30% 與 15% 稅率在長期定期定額與 DRIP 下的真實複利差距。",
      en: "Hong Kong, Taiwan, and Singapore currently have no comprehensive income tax treaty with the United States, meaning investors resident in all three jurisdictions face the statutory 30% US Non-Resident Alien (NRA) dividend withholding tax on US-domiciled equities and ETFs—compared with 15% inside Irish-domiciled UCITS ETFs. Model your portfolio and horizon below to quantify the exact 10–30 year cashflow difference in USD $ and ≈ HK$.",
    },
    keyTakeaways: {
      "zh-hk": [
        "香港、台灣、新加坡三地投資者於美股股息預扣層面面對相同 30% 稅率：每 USD $10,000（≈ HK$78,000）稅前美股股息實際只收 USD $7,000（≈ HK$54,600），而 15% UCITS 則可實收 USD $8,500（≈ HK$66,300）。",
        "一鍵切換 30%（美股 ETF）、15%（愛爾蘭 UCITS）與 0%（本地免稅收息股）三種稅率基準，直觀比較 20 年累計稅務拖累。",
        "純教育及量化試算用途，支援 USD $ 與 ≈ HK$ 雙幣對照，無須登入且不收集任何個人財務數據。",
      ],
      en: [
        "Hong Kong, Taiwan, and Singapore residents face the identical 30% US dividend withholding rate: USD $10,000 (≈ HK$78,000) in gross US dividends nets USD $7,000 (≈ HK$54,600), compared with USD $8,500 (≈ HK$66,300) at a 15% UCITS treaty rate.",
        "Toggle across 30% (US-domiciled), 15% (Irish UCITS), and 0% (local zero-withholding benchmarks) to compare 20-year compounding and cumulative tax paid.",
        "100% browser-local educational tool displaying USD $ and ≈ HK$ equivalents with no login required.",
      ],
    },
    faqs: {
      "zh-hk": [
        {
          q: "為甚麼香港、台灣及新加坡投資者買美股同樣要被預扣 30% 股息稅？",
          a: "根據美國《國內稅收法典》（IRC），凡屬非美國稅務居民（NRA）且其居住司法管轄區未與美國簽署雙邊所得稅協定者，收取美國企業及美國註冊 ETF 派發的股息均須由源頭預扣 30% 稅款；填報 W-8BEN 表格是為確認非美國居民身分及免除美股資本增值預扣，並不會將無協定地區的股息稅由 30% 降至 15%。",
        },
        {
          q: "美股資本增值（買賣價差獲利）是否同樣需要繳付 30% 美國預扣稅？",
          a: "一般而言，已完成有效非美國居民身分申報（W-8BEN）的香港、台灣及新加坡個人投資者，買賣美股產生的資本增值（Capital Gains）在美國聯邦稅層面通常獲豁免預扣稅（0%），30% 預扣稅主要針對現金股息派發。各司法管轄區本地稅務申報規定（如台灣海外所得基本稅額條例）仍須依當地法例處理。",
        },
        {
          q: "對亞太區長線投資者而言，30% 改為 15% 在 25 年複利下會造成多大差異？",
          a: "視乎標的股息率而定：若組合平均股息率為 2.5%、初始投入 USD $100,000（≈ HK$780,000）並開啟 DRIP，30% 與 15% 稅率代表每年 0.375% 的淨複利差；經過 25 年複利滾存，期末資產淨值差距可超過 USD $40,000（≈ HK$312,000）。",
        },
      ],
      en: [
        {
          q: "Why do Hong Kong, Taiwan, and Singapore investors all pay 30% US dividend tax even after filing W-8BEN?",
          a: "Form W-8BEN certifies non-US status so capital gains are generally not withheld and treaty benefits can be claimed where a treaty exists. Because Hong Kong, Taiwan, and Singapore do not have comprehensive income tax treaties with the US, the statutory 30% US dividend withholding rate still applies.",
        },
        {
          q: "Does the 30% US withholding tax apply to capital gains as well as dividends?",
          a: "In general, non-US individuals with valid W-8BEN documentation are exempt from US federal capital gains tax (0%) on US equities, so the 30% withholding applies specifically to US-source dividends. Investors should separately review any local domestic tax rules in their home jurisdiction.",
        },
        {
          q: "How much does cutting dividend withholding from 30% to 15% matter over 25 years?",
          a: "On a 2.5% yielding portfolio, 30% vs. 15% withholding equals a 0.375% annual compounding spread. On an initial USD $100,000 (≈ HK$780,000) portfolio with DRIP enabled, that spread compounds into over USD $40,000 (≈ HK$312,000) of additional ending value across 25 years.",
        },
      ],
    },
  },
];
