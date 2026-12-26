export interface GuideSection {
  heading: { "zh-hk": string; en: string };
  paragraphs: { "zh-hk": string[]; en: string[] };
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface QuantGuide {
  slug: string;
  category: { "zh-hk": string; en: string };
  readMinutes: number;
  title: { "zh-hk": string; en: string };
  description: { "zh-hk": string; en: string };
  relatedToolHref: string;
  relatedToolLabel: { "zh-hk": string; en: string };
  sections: GuideSection[];
  faqs?: { "zh-hk": GuideFaq[]; en: GuideFaq[] };
}

export const quantGuides: QuantGuide[] = [
  {
    slug: "linear-regression-channel-mean-reversion",
    category: { "zh-hk": "均值回歸 / 量化", en: "Mean Reversion / Quant" },
    readMinutes: 5,
    title: {
      "zh-hk": "什麼是線性回歸通道與 Z-Score？均值回歸投資完全指南",
      en: "What Is a Linear Regression Channel & Z-Score? Mean Reversion Guide",
    },
    description: {
      "zh-hk":
        "深入淺出講解最小平方法（OLS）對數線性回歸通道、每 10% 常態分佈機率帶、Z-Score 標準差偏離與 R² 趨勢穩定度在均值回歸投資的應用。",
      en: "Learn how OLS log-linear regression channels, 10% probability deciles, Z-Score deviations, and R² trend fit work in mean-reversion investing.",
    },
    relatedToolHref: "/tools/regression-channel/",
    relatedToolLabel: {
      "zh-hk": "開啟 104 隻港美股 10 年回歸通道分析器",
      en: "Launch 104-Ticker 10-Year Regression Channel Analyzer",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 線性回歸通道的核心原理（OLS）",
          en: "1. How an OLS Linear Regression Channel Works",
        },
        paragraphs: {
          "zh-hk": [
            "線性回歸通道（Linear Regression Channel）以最小平方法（Ordinary Least Squares）穿過一段時期的收市價，找出一條誤差平方和最小的「趨勢中軸線（50% 中位）」，再依殘差標準差（σ）向上下延伸出對稱的機率通道。",
            "當分析 1 年以上（特別是 2–10 年）的股票或大盤 ETF 時，股價是按百分比複利增長而非固定金額增長，因此使用「對數回歸（Log-Linear）」能避免早期價格波動被壓扁，呈現更真實的長線通道。",
          ],
          en: [
            "A Linear Regression Channel fits an Ordinary Least Squares (OLS) best-fit trend line through historical closing prices to represent the 50% median trend, then projects parallel probability bands above and below using the residual standard deviation (σ).",
            "For multi-year horizons (2Y–10Y), equities compound by percentages rather than fixed dollar increments—making Log-Linear regression far more accurate than raw linear regression.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 如何解讀 Z-Score、每 10% 機率分位與 R²",
          en: "2. Interpreting Z-Score, 10% Probability Deciles & R²",
        },
        paragraphs: {
          "zh-hk": [
            "Z-Score 代表最新收市價距離趨勢中軸有多少個標準差：Z = 0 代表剛好在趨勢中軸（50% 百分位）；Z = -1.28 對應最低 10% 機率區間；Z ≤ -2.0 則落入常態分佈中僅佔約 2.3% 的統計極端偏低區。",
            "單看 Z-Score 並不夠，還必須同時檢查「擬合優度 R²」與「通道年化斜率」：只有當 R² 較高（趨勢紀律強）且年化斜率為正時，股價觸及下軌後重回趨勢中軸的統計意義才較強；若基本面惡化導致斜率轉負，則存在持續破底風險。",
          ],
          en: [
            "Z-Score measures how many standard deviations today's close sits from the trend line: Z = 0 is the 50% median, Z = -1.28 corresponds to the bottom 10% decile, and Z ≤ -2.0 marks the extreme bottom 2.3% tail.",
            "Always pair Z-Score with R² (trend reliability) and Annualized Slope. A high R² with a positive slope signals a disciplined long-term upward channel, whereas a low R² or negative slope warns of choppy or deteriorating price action.",
          ],
        },
      },
    ],
  },
  {
    slug: "covered-call-and-wheel-strategy",
    category: { "zh-hk": "美股期權策略", en: "US Options Strategies" },
    readMinutes: 5,
    title: {
      "zh-hk": "Covered Call 與 Wheel 策略（Cash-Secured Put）年化回報實戰指南",
      en: "Covered Call & Options Wheel Strategy (CSP) Yield Guide",
    },
    description: {
      "zh-hk":
        "詳解美股期權收租兩大核心策略 Covered Call（備兌認購）與 Cash-Secured Put（現金擔保認沽）的打和點、所需擔保資金與年化收益率計算公式。",
      en: "Master Covered Calls and Cash-Secured Puts (the Wheel Strategy): exact breakeven formulas, collateral requirements, and annualized yield math.",
    },
    relatedToolHref: "/tools/options-profit-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟美股期權策略損益與價內機率模擬器",
      en: "Launch US Options Profit & Prob. ITM Simulator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 什麼是 Wheel Strategy（車輪策略）？",
          en: "1. What Is the Options Wheel Strategy?",
        },
        paragraphs: {
          "zh-hk": [
            "Wheel 策略由兩個步驟循環組成：第一步先預留足夠現金賣出價外 Cash-Secured Put（現金擔保認沽），若到期股價高於行使價則 100% 賺取期權金；若跌穿行使價則以「行使價 − 權利金」的折讓成本接貨 100 股正股。",
            "接貨後進入第二步：對手上持有的 100 股正股賣出價外 Covered Call（備兌認購）持續收取期權金，直到正股上漲被行權賣出，再次回到現金狀態重新開始循環。",
          ],
          en: [
            "The Wheel Strategy cycles between two income-generating option trades. First, sell an out-of-the-money Cash-Secured Put backed by cash—keeping 100% of the premium if shares stay above strike, or taking assignment of 100 shares at a discounted effective cost.",
            "Once assigned, transition to selling out-of-the-money Covered Calls against your 100 shares to collect recurring premium until the shares are called away for a profit.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 年化收益率公式與行使價挑選要點",
          en: "2. Annualized Yield Formula & Strike Selection",
        },
        paragraphs: {
          "zh-hk": [
            "期權賣方常用「年化收益率」比較不同到期日合約的資金效率：年化收益率 ＝（收取權利金 ÷ 所需擔保資金）×（365 ÷ 距離到期天數 DTE）。例如賣 30 天到期、資金回報率 2% 的 Put，年化收益率約為 24.3%。",
            "挑選行使價時，可配合 Black-Scholes「價內機會率（Prob. ITM）」評估被行權機率（許多穩健收租派偏好 15%–30% 價內機率的價外合約，平衡權利金與被行權風險）。",
          ],
          en: [
            "Income traders standardize returns across different expirations using Annualized Yield = (Premium Received ÷ Capital Required) × (365 ÷ Days to Expiration).",
            "Pair annualized yield with Black-Scholes Probability ITM (Prob. ITM) to objectively measure assignment risk—many Wheel traders target 15%–30% Prob. ITM strikes.",
          ],
        },
      },
    ],
  },
  {
    slug: "option-greeks-delta-theta-prob-itm",
    category: { "zh-hk": "期權定價與希臘字母", en: "Option Pricing & Greeks" },
    readMinutes: 4,
    title: {
      "zh-hk": "期權希臘字母（Delta、Theta、Vega）與價內機會率（Prob. ITM）詳解",
      en: "Option Greeks (Delta, Theta, Vega) & Probability ITM Explained",
    },
    description: {
      "zh-hk":
        "白話拆解 Black-Scholes 定價模型中的 Delta、Gamma、每日 Theta 時間值損耗、Vega 波幅敏感度，以及 Delta 與 N(d2) 價內機會率的真正分別。",
      en: "Plain-English guide to Black-Scholes Delta, Gamma, daily Theta decay, Vega, Rho, and the mathematical difference between Delta and N(d2) Prob. ITM.",
    },
    relatedToolHref: "/tools/black-scholes-greeks/",
    relatedToolLabel: {
      "zh-hk": "開啟 Black-Scholes 希臘字母與時間值衰減計算機",
      en: "Launch Black-Scholes & Theta Decay Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 五大希臘字母的一句話白話定義",
          en: "1. The Five Option Greeks in Plain English",
        },
        paragraphs: {
          "zh-hk": [
            "Delta (Δ) 衡量正股每升 USD $1 時，期權理論價的變動幅度；Gamma (Γ) 是 Delta 的加速度；Theta (Θ) 代表每過 1 個日曆天自然流失的時間值；Vega (ν) 反映引申波幅（IV）每變動 1% 的價格影響；Rho (ρ) 則是無風險利率變動 1% 的影響（對 1 年以上 LEAPS 最明顯）。",
            "由於時間值與剩餘時間平方根（√T）成正比，Theta 損耗在最後 30–45 天會急劇加速，這也是為何期權買方應避免持有快到期價外合約，而賣方偏好 30–45 DTE。",
          ],
          en: [
            "Delta measures price sensitivity per +USD $1 stock move; Gamma measures how fast Delta changes; Theta captures daily calendar-day time decay; Vega measures sensitivity per +1% Implied Volatility move; and Rho captures sensitivity per +1% interest rate move (most noticeable on LEAPS).",
            "Because extrinsic time value scales with √T, Theta erosion steepens dramatically during the final 30–45 days to expiration.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. Delta 等於價內機會率嗎？",
          en: "2. Does Delta Equal Probability ITM?",
        },
        paragraphs: {
          "zh-hk": [
            "很多入門書會把 Delta 粗略當成價內機率，但在 Black-Scholes 嚴謹公式裡，Call 的 Delta 是 N(d₁)，而風險中性下的到期價內機率其實是 N(d₂)。",
            "在低波幅、短天期下兩者非常接近；但在高 IV 科技股（如 NVDA、TSLA）或長天期 LEAPS 合約下，N(d₁) 與 N(d₂) 可能相差超過 10 個百分點，因此專業計算機應分別計算兩者。",
          ],
          en: [
            "While traders often treat Delta as a rough proxy for ITM probability, in Black-Scholes math Call Delta is N(d₁) whereas risk-neutral Probability ITM is N(d₂).",
            "For high-IV stocks or long-dated LEAPS, N(d₁) and N(d₂) can diverge by over 10 percentage points—making it valuable to inspect both separately.",
          ],
        },
      },
    ],
  },
  {
    slug: "hk-us-dividend-withholding-tax-drip",
    category: { "zh-hk": "收息與 FIRE", en: "Dividends & FIRE" },
    readMinutes: 5,
    title: {
      "zh-hk": "香港投資者股息預扣稅（0% / 10% / 15% / 30%）與 DRIP 複利指南",
      en: "Dividend Withholding Tax (0% / 10% / 15% / 30%) & DRIP Guide for HK Investors",
    },
    description: {
      "zh-hk":
        "一次搞清香港散戶持有港股藍籌、中資 H 股、愛爾蘭註冊 UCITS ETF 與美股的股息預扣稅差異，以及股息再投資（DRIP）如何推高 20 年成本殖利率。",
      en: "Compare 0% HK blue chips, 10% China H-shares, 15% Irish UCITS ETFs, and 30% US withholding tax—plus how DRIP boosts long-term Yield on Cost.",
    },
    relatedToolHref: "/tools/dividend-fire-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟股息再投資與 FIRE 稅後現金流計算機",
      en: "Launch Dividend & FIRE Withholding Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 香港投資者四種常見市場的股息預扣稅",
          en: "1. Four Dividend Tax Tiers for Hong Kong Investors",
        },
        paragraphs: {
          "zh-hk": [
            "香港本身不設股息稅與資本增值稅，但跨境投資時仍會被來源地預扣股息稅：香港本地藍籌股與本地 ETF（如 2800.HK）為 0%；香港上市內地企業 H 股一般預扣 10%；愛爾蘭註冊的 UCITS 美股 ETF（受惠於美愛稅務協定）預扣 15%；直接持有美國註冊股票或 ETF 則預扣 30%。",
            "長線持有 20 年以上，15% 與 30% 的稅率差距會隨股息複利不斷放大，直接影響期末每月的稅後被動收入。",
          ],
          en: [
            "Hong Kong levies 0% local dividend or capital gains tax, but foreign jurisdictions withhold tax at source: 0% for HK local blue chips and HK ETFs, 10% for mainland China H-shares, 15% for Irish-domiciled UCITS ETFs holding US stocks, and 30% for US-domiciled stocks and ETFs.",
            "Over a 20-year compounding horizon, halving dividend withholding tax from 30% to 15% meaningfully expands both final net wealth and monthly passive cash flow.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. DRIP（股息再投資）與 Yield on Cost 的雪球效應",
          en: "2. The Snowball Effect of DRIP & Yield on Cost",
        },
        paragraphs: {
          "zh-hk": [
            "開啟股息再投資（DRIP）代表每次收到稅後股息即自動買入更多股份，令下一次派息的股數基數持續增加。配合穩定的年度股息增長率，20 年後「成本殖利率（Yield on Cost ＝ 年度實收股息 ÷ 累計投入本金）」往往可突破 10% 以上。",
          ],
          en: [
            "Reinvesting net dividends (DRIP) steadily increases your share count every quarter or month. Combined with annual dividend growth, your Yield on Cost (annual net dividends divided by out-of-pocket principal) can snowball past 10% over 15–20 years.",
          ],
        },
      },
    ],
  },
  {
    slug: "position-sizing-2-percent-kelly-rule",
    category: { "zh-hk": "倉位與風控", en: "Risk & Position Sizing" },
    readMinutes: 4,
    title: {
      "zh-hk": "2% 止蝕倉位管理法則、股票溝貨與 Half-Kelly 凱利公式教學",
      en: "The 2% Position Sizing Rule, Averaging Down & Half-Kelly Explained",
    },
    description: {
      "zh-hk":
        "學會機構交易員最核心的資金管理數學：如何用單筆 1%–2% 止蝕風險反推最多買入股數、科學計算分批溝貨均價，以及為何實戰都選用 Half-Kelly。",
      en: "Learn core risk management math: sizing trades by 1%–2% stop-loss risk, calculating multi-tranche average down cost, and why pros use Half-Kelly.",
    },
    relatedToolHref: "/tools/position-sizing-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟溝貨攤平、止蝕倉位與凱利公式計算機",
      en: "Launch Average Down, Position Sizing & Kelly Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 2% 風控法則：先定止蝕，再定股數",
          en: "1. The 2% Risk Rule: Define Stop-Loss First, Shares Second",
        },
        paragraphs: {
          "zh-hk": [
            "多數散戶輸大錢並非選錯方向，而是「重倉沒算好止蝕虧損」。標準機構倉位公式為：最多可買股數 ＝（總資金 × 單筆最大風險 %）÷ |買入價 − 止蝕價|。",
            "例如總資金 USD $50,000、單筆最多蝕 2%（USD $1,000），若買入價 USD $100、止蝕價 USD $95（每股風險 USD $5），則最多只應買入 200 股。即使不幸連續止蝕 5 次，總資金仍保留 90% 以上。",
          ],
          en: [
            "The standard risk-based sizing formula is: Max Shares = (Account Equity × Max Risk %) ÷ |Entry Price − Stop-Loss Price|.",
            "On a USD $50,000 account risking 2% (USD $1,000) with a USD $5 stop-loss distance, your exact maximum position is 200 shares—ensuring no single trade can cripple your portfolio.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 科學分批溝貨與 Half-Kelly 凱利公式",
          en: "2. Disciplined Averaging Down & Half-Kelly Sizing",
        },
        paragraphs: {
          "zh-hk": [
            "若計劃在回調時分批溝貨，應先用「反推目標均價」算清需要補買幾多股與多少資金，避免倉位失控；同時對於有明確歷史勝率（W）與盈虧比（R）的量化策略，凱利公式 f* = W − (1 − W) / R 給出理論極限倉位，實戰上減半採用 Half-Kelly 可大幅降低波動回撤。",
          ],
          en: [
            "Before averaging down, always calculate the exact capital needed to pull your blended cost basis to your target price. For systematic strategies with known win rate (W) and win/loss ratio (R), Kelly f* = W − (1 − W) / R sets the theoretical ceiling—and Half-Kelly offers 75% of the growth rate with roughly half the drawdown volatility.",
          ],
        },
      },
    ],
  },
  {
    slug: "hang-seng-index-mean-reversion-guide",
    category: { "zh-hk": "恒生指數專題", en: "Hang Seng Index Focus" },
    readMinutes: 4,
    title: {
      "zh-hk": "恒生指數成份股均值回歸：如何用 2 年對數通道篩選藍籌股",
      en: "Hang Seng Index Mean Reversion: Screening HK Blue Chips by Z-Score",
    },
    description: {
      "zh-hk":
        "示範如何利用 InvestLab 每日自動更新的全部恒生指數成份股 Z-Score 排行榜，客觀比較港股藍籌（騰訊、匯豐、領展、友邦、盈富基金等）的統計百分位與 R²。",
      en: "How to use InvestLab's daily auto-updated Hang Seng Index Z-Score screener to objectively inspect HK blue chips across percentile, Z-Score, and R².",
    },
    relatedToolHref: "/screener/",
    relatedToolLabel: {
      "zh-hk": "查看今日全部恒指成份股 Z-Score 偏離榜",
      en: "View Daily Hang Seng Index Z-Score Screener",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 為什麼港股藍籌特別需要客觀統計視角？",
          en: "1. Why Quantitative Z-Score Screening Matters for HK Equities",
        },
        paragraphs: {
          "zh-hk": [
            "港股市場週期波動大、板塊輪動明顯（金融、電訊收息股、中概科網、地產與公用股節奏截然不同）。單看股價絕對高低容易陷入錨定偏誤，而透過統一的「2 年對數回歸通道 Z-Score 與百分位」，可以把全部恒指成份股放在同一把客觀尺子上橫向比較。",
          ],
          en: [
            "Hong Kong's Hang Seng Index spans sharply different regimes—from high-yield banks and telecoms to cyclical tech and property developers. Measuring every constituent on a uniform 2-year log-linear regression Z-Score puts all blue chips on one objective statistical scale.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 實戰三步檢視法（結合自訂起始日）",
          en: "2. Three-Step Screening Checklist (with Custom Anchor Dates)",
        },
        paragraphs: {
          "zh-hk": [
            "第一步：在每日偏離榜篩選「恒指 / 港股」，快速找出處於最低或最高統計百分位的成份股；第二步：點進該股專屬 10 年回歸通道頁，檢查 R² 與年化斜率，確認是否為趨勢穩健的藍籌；第三步：切換「自訂起始日」錨定至重要政策或市場轉折點，對比不同週期下的每 10% 機率分位帶。",
          ],
          en: [
            "Step 1: Filter the Daily Screener to HSI / HK to spot extreme low or high percentile outliers. Step 2: Click into the stock's 10-year regression page to verify R² and annualized slope. Step 3: Use the Custom Start Date picker to anchor the channel to major regime shifts and inspect the 10% probability deciles.",
          ],
        },
      },
    ],
  },
  {
    slug: "expected-move-earnings-options-guide",
    category: { "zh-hk": "美股期權策略", en: "US Options Strategies" },
    readMinutes: 6,
    title: {
      "zh-hk": "期權預期波動區間（Expected Move）與業績期選行使價指南",
      en: "Options Expected Move & Earnings Strike Selection Guide",
    },
    description: {
      "zh-hk":
        "詳解美股業績期與每周期權的預期波動區間（Expected Move）計算公式、1σ（68.3%）與 2σ（95.4%）統計區間、ATM Straddle 估算法與業績後引申波幅回落（IV Crush）原理。",
      en: "Learn how to compute Options Expected Move for earnings and weekly expirations using IV, 1σ/2σ ranges, ATM Straddle pricing, and how IV Crush affects strike selection.",
    },
    relatedToolHref: "/tools/options-profit-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟美股期權策略損益與價內機率模擬器",
      en: "Launch US Options Profit & Prob. ITM Simulator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 什麼是期權預期波動區間（Expected Move）？",
          en: "1. What Is Options Expected Move?",
        },
        paragraphs: {
          "zh-hk": [
            "預期波動區間（Expected Move，簡稱 EM）是期權市場透過當前引申波幅（IV）所隱含的「到期前 1 個標準差（1σ）價格波動範圍」。在常態分佈假設下，正股到期收盤價落在 ±1σ 區間內的統計機率約為 68.3%，而落在 ±2σ 區間內的機率約為 95.4%。",
            "標準的 IV 推算公式為：EM(1σ) ＝ 正股現價 S ×（IV ÷ 100）× √（距離到期日數 DTE ÷ 365）。舉例來說，一隻現價 USD $200（約 HK$1,560）的美股在業績前 7 天（DTE = 7）的引申波幅為 60%，其 1σ 預期波動為 200 × 0.60 × √(7 ÷ 365) ≈ USD $16.62（約 ±8.31%），即市場定價的 1σ 區間為 USD $183.38 至 USD $216.62。",
          ],
          en: [
            "Expected Move (EM) is the one-standard-deviation (±1σ) price range implied by the options market before expiration. Under a standard normal distribution, the underlying has roughly a 68.3% statistical probability of closing inside ±1σ at expiration, and roughly a 95.4% probability of finishing inside ±2σ.",
            "The standard IV-based formula is: EM(1σ) = Spot Price S × (IV ÷ 100) × √(DTE ÷ 365). For example, if a stock trades at USD $200 (≈ HK$1,560) with 60% IV and 7 days to expiration, its 1σ Expected Move is 200 × 0.60 × √(7 ÷ 365) ≈ USD $16.62 (±8.31%), implying a USD $183.38 to USD $216.62 statistical range.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. ATM Straddle 實戰速算法與業績後 IV Crush",
          en: "2. ATM Straddle Shortcut & Post-Earnings IV Crush",
        },
        paragraphs: {
          "zh-hk": [
            "除了代入 IV 公式，美股造市商亦常直接觀察最接近現價的等價跨式組合（ATM Straddle，即同到期日等價 Call 加等價 Put 的權利金總和）來衡量業績波動。業界常見經驗係數為「ATM Straddle 總價 × 0.85」作為 1σ 預期波幅參考，而 1.0× 總價則代表跨式買方的打和邊界。",
            "需要留意的是，業績公布前不確定性最高，短期期權的 IV 往往急劇膨脹；當業績揭曉後，不確定性瞬間消除，IV 會迅速回落（俗稱 IV Crush）。即使股價方向符合預期，若實際波幅小於事前市場定價的 Expected Move，單邊期權買方仍可能因 Vega 損耗而錄得虧損。",
          ],
          en: [
            "Alongside the IV formula, market makers frequently inspect the At-The-Money (ATM) Straddle (ATM Call + ATM Put for the earnings expiration). A widely used institutional rule of thumb takes 85% of the ATM Straddle price as the 1σ Expected Move, while 100% of the straddle width marks the exact breakeven band for a long straddle.",
            "Because uncertainty peaks just before an earnings release, front-month IV tends to expand sharply and then collapse immediately afterward (IV Crush). Even if a stock moves in the anticipated direction, long option holders can still lose value from Vega contraction if the actual move falls short of the priced-in Expected Move.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 業績期挑選行使價的客觀統計框架",
          en: "3. Objective Statistical Framework for Earnings Strike Evaluation",
        },
        paragraphs: {
          "zh-hk": [
            "在客觀風險評估上，Expected Move 為買賣雙方提供了一把衡量「行使價距離是否合理」的統計尺規：若選擇位於 ±1σ 之外的價外行使價，其到期處於價內（Prob. ITM）的理論機率一般低於約 16%；若設在 ±2σ 附近，理論價內機率則降至約 2.3%，但同時可收取的權利金亦會大幅減少。",
            "業績期存在跳空缺口風險（Gap Risk），實際股價偶爾會突破 2σ 甚至 3σ。因此研究任何業績期權結構前，應先利用期權損益模擬器核對最大潛在虧損、打和點與價內機會率，並確保單一倉位風險嚴格受控於整體資金預算之內。本文僅作期權數學教育用途，並不構成任何買賣建議。",
          ],
          en: [
            "Expected Move provides an objective yardstick for comparing strike distances. Statistically, an out-of-the-money strike placed beyond the ±1σ boundary typically carries roughly a 16% or lower theoretical Probability ITM, while a strike near ±2σ drops toward ~2.3%—with correspondingly smaller option premium.",
            "Earnings announcements carry overnight gap risk where real-world moves can exceed 2σ or 3σ. Before evaluating any earnings structure, simulate exact max loss, breakeven levels, and Prob. ITM in an options calculator, and ensure position sizing fits within strict risk limits. This guide is strictly educational and does not constitute investment advice.",
          ],
        },
      },
    ],
  },
  {
    slug: "compound-interest-inflation-real-return",
    category: { "zh-hk": "長線複利與理財", en: "Compounding & Wealth" },
    readMinutes: 5,
    title: {
      "zh-hk": "複利與通脹實質回報指南：為什麼長線規劃必須看今日購買力",
      en: "Compound Interest & Inflation Real Return Guide: Why Today's Purchasing Power Matters",
    },
    description: {
      "zh-hk":
        "剖析名義回報（Nominal Return）與實質回報（Real Return）的費雪方程式差異，透過 25 年港幣與美元實算案例，展示為何退休與長線財務目標必須折算為今日購買力。",
      en: "Understand nominal vs. real returns via the Fisher Equation, with concrete 25-year HK$ and USD $ examples showing why long-term plans must be measured in today's purchasing power.",
    },
    relatedToolHref: "/tools/compound-interest-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟複利與通脹實質購買力計算機",
      en: "Launch Compound Interest & Real Purchasing Power Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 名義回報 vs 實質回報：費雪方程式（Fisher Equation）",
          en: "1. Nominal vs. Real Return: The Fisher Equation",
        },
        paragraphs: {
          "zh-hk": [
            "多數複利試算只展示「名義終值（Nominal Value）」，即帳面上的貨幣數字；但在長達 15 至 30 年的投資週期內，消費物價通脹會持續蠶食貨幣購買力。若只看帳面數字，極易高估未來資產能支撐的生活水平。",
            "金融學使用費雪方程式計算扣除通脹後的「實質年化回報率（Real Return）」：實質回報率 ＝（1 ＋ 名義年化回報）÷（1 ＋ 通脹率） − 1。例如名義年回報為 7.0%、長期通脹率為 2.5%，嚴謹的實質年化回報為 (1.07 ÷ 1.025) − 1 ≈ 4.39%（略低於直接相減得出的 4.50%）。",
          ],
          en: [
            "Most compound interest projections display only nominal future balances—the raw currency figure on a statement. Over 15 to 30 years, however, inflation steadily erodes what each dollar can buy, making raw nominal totals misleading for retirement planning.",
            "Financial math uses the Fisher Equation to compute inflation-adjusted Real Return: Real Rate = (1 + Nominal Rate) ÷ (1 + Inflation Rate) − 1. At a 7.0% nominal return and 2.5% annual inflation, the exact real annualized return is (1.07 ÷ 1.025) − 1 ≈ 4.39% (slightly lower than the rough 4.50% subtraction estimate).",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 25 年實算對比：帳面 HK$700 萬不等於今日 HK$700 萬",
          en: "2. 25-Year Worked Example: Nominal Balance vs. Today's HK$ & USD $",
        },
        paragraphs: {
          "zh-hk": [
            "假設一位香港投資者以 HK$100,000（約 USD $12,820）起步，每月定期投入 HK$8,000（約 USD $1,025），持續 25 年，並假設年化名義回報為 7.0%（按月複利）。25 年後累計投入本金為 HK$2,500,000，帳面名義終值可滾存至約 HK$7,053,000（約 USD $904,200）。",
            "然而，若期間平均年通脹率為 2.5%，25 年後的通脹折現因子高達 (1.025)^25 ≈ 1.854 倍。將 HK$7,053,000 折算回「今日購買力」，實際僅相當於今天的約 HK$3,804,000（約 USD $487,700）——足足少了近 46% 的購買力。這正是為何長線規劃必須同時檢視名義終值與實質購買力兩條曲線。",
          ],
          en: [
            "Suppose a Hong Kong saver starts with HK$100,000 (≈ USD $12,820) and contributes HK$8,000 (≈ USD $1,025) every month for 25 years at a 7.0% nominal return compounded monthly. Total out-of-pocket contributions equal HK$2,500,000, while the nominal ending balance grows to roughly HK$7,053,000 (≈ USD $904,200).",
            "Yet at 2.5% average annual inflation, prices multiply by (1.025)^25 ≈ 1.854× over 25 years. Deflating HK$7,053,000 back into today's dollars yields roughly HK$3,804,000 (≈ USD $487,700) in real purchasing power—nearly 46% less than the headline nominal figure.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 複利頻率、72 法則與長線儲蓄紀律",
          en: "3. Compounding Frequency, Rule of 72 & Savings Discipline",
        },
        paragraphs: {
          "zh-hk": [
            "日常估算翻倍時間時，可用「72 法則（72 ÷ 實質年化回報率）」：在 4.39% 實質回報下，購買力約需 16.4 年翻倍；若只把資金放在低於通脹的活期存款（實質回報為負），購買力則會隨時間穩定縮水。",
            "在複利公式中，除了回報率外，「時間長度」與「定期投入紀律」同樣具有決定性影響。使用複利計算機測試不同通脹假設（如 2%–4%）與月供金額，能更客觀地評估目標缺口，而非依賴過分樂觀的名義假設。本文純屬財務數學教學，不構成投資建議。",
          ],
          en: [
            "For quick mental math, apply the Rule of 72 to the real return (72 ÷ Real Rate): at 4.39% real return, purchasing power doubles roughly every 16.4 years, whereas holding cash below inflation steadily erodes real wealth every year.",
            "Time horizon and consistent periodic contributions carry as much weight as return assumptions. Stress-testing multiple inflation scenarios (such as 2%–4%) in a compound interest calculator helps quantify savings gaps objectively. This article is for educational purposes only.",
          ],
        },
      },
    ],
  },
  {
    slug: "black-scholes-implied-volatility-guide",
    category: { "zh-hk": "期權定價與希臘字母", en: "Option Pricing & Greeks" },
    readMinutes: 6,
    title: {
      "zh-hk": "引申波幅（IV）與 Black-Scholes 定價實戰解析",
      en: "Implied Volatility (IV) & Black-Scholes Option Pricing Explained",
    },
    description: {
      "zh-hk":
        "深入解析引申波幅（IV）如何由 Black-Scholes 模型反推而來，釐清 IV 與歷史波幅（HV）的分別、Vega 敏感度、波幅微笑與偏斜（Volatility Skew），以及模型在實戰中的限制。",
      en: "Explore how Implied Volatility (IV) is derived from Black-Scholes pricing, how IV differs from Historical Volatility (HV), Vega sensitivity, volatility skew, and key model limitations.",
    },
    relatedToolHref: "/tools/black-scholes-greeks/",
    relatedToolLabel: {
      "zh-hk": "開啟 Black-Scholes 希臘字母與時間值衰減計算機",
      en: "Launch Black-Scholes & Theta Decay Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 引申波幅（IV）的本質：市場用真金白銀投出的波動預期",
          en: "1. What Is Implied Volatility (IV)? Forward-Looking Market Consensus",
        },
        paragraphs: {
          "zh-hk": [
            "在 Black-Scholes 期權定價模型中，決定期權理論價的五個核心輸入參數分別是：正股現價（S）、行使價（K）、距離到期時間（T）、無風險利率（r）以及波幅（σ）。前四項均為公開可直接觀察的客觀數據，唯獨未來波幅 σ 是未知數。",
            "引申波幅（Implied Volatility，簡稱 IV）正是把市場實際成交的期權價格代回 Black-Scholes 方程式，透過數值方法反推出來的年化標準差。與反映「過去已發生波動」的歷史波幅（Historical Volatility，HV）不同，IV 反映市場對「未來到期前」的波動預期。",
          ],
          en: [
            "The Black-Scholes option pricing model takes five core inputs: underlying spot price (S), strike price (K), time to expiration (T), risk-free interest rate (r), and volatility (σ). The first four are directly observable; only future volatility (σ) is unknown.",
            "Implied Volatility (IV) is the annualized standard deviation backed out numerically from live market option prices using the Black-Scholes equation. Unlike Historical Volatility (HV), which measures past realized price swings, IV captures the market's forward-looking expectation through expiration.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. Vega 敏感度與不同到期日的 IV 影響",
          en: "2. Vega Sensitivity & How IV Impacts Different Expirations",
        },
        paragraphs: {
          "zh-hk": [
            "希臘字母中的 Vega (ν) 量化了「引申波幅每變動 1 個百分點（例如由 30% 升至 31%），期權理論價變動多少美元」。一般而言，等價期權（ATM）的 Vega 最大，而長天期合約（如 6 個月或 1 年以上 LEAPS）的 Vega 遠高於 7 天到期的末日期權。",
            "舉例說明：一張 ATM 認購期權現價為 USD $5.00（每張合約 100 股即 USD $500，約 HK$3,900），若其 Vega 為 0.22，當市場恐慌令 IV 由 35% 急升至 45%（+10 個百分點）時，即使正股價格完全不動，該期權理論價亦會上升約 USD $2.20（每張合約增加約 USD $220，約 HK$1,716）。",
          ],
          en: [
            "Vega (ν) measures how much an option's theoretical price changes for every 1-percentage-point shift in Implied Volatility (e.g., from 30% to 31%). Vega is highest for At-The-Money (ATM) options and grows substantially with longer time to expiration (such as 6-month contracts or LEAPS).",
            "For example, if an ATM Call trades at USD $5.00 (USD $500 per 100-share contract, ≈ HK$3,900) with a Vega of 0.22, a 10-point IV surge from 35% to 45% lifts the option's theoretical value by roughly USD $2.20 per share (USD $220 per contract, ≈ HK$1,716)—even if the stock price does not move at all.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. IV Rank、波幅偏斜（Skew）與 Black-Scholes 的理論假設限制",
          en: "3. IV Rank, Volatility Skew & Practical Model Limitations",
        },
        paragraphs: {
          "zh-hk": [
            "單看絕對 IV 數字容易產生誤判（例如公用股 25% 已屬偏高，而高增長科技股 45% 可能只是常態），因此量化分析師常以過去 52 周的「IV Rank」或「IV Percentile」作橫向基準。同時，現實市場常出現「波幅偏斜（Volatility Skew）」：價外 Put 的 IV 通常高於同距離的價外 Call，反映機構對沖下跌尾端風險的需求。",
            "使用 Black-Scholes 計算機時亦須了解其前提假設：模型假設回報服從對數常態分佈、波幅在期內固定不變、且屬於歐式期權（不可提前行權）。對於高派息美股的美式期權，除淨日前存在提前行權的額外考量。本文僅作定量金融教育用途，不構成任何投資意見。",
          ],
          en: [
            "Raw IV levels vary dramatically across sectors—25% IV may be elevated for a utility stock yet low for a high-beta tech stock—so quantitative traders compare current IV against its 52-week history via IV Rank or IV Percentile. Real markets also exhibit Volatility Skew, where out-of-the-money Puts typically trade at higher IV than equidistant Calls due to institutional downside hedging demand.",
            "Keep Black-Scholes' core assumptions in mind: log-normal returns, constant volatility, and European-style exercise. For dividend-paying US stocks with American-style options, early assignment risk around ex-dividend dates must also be considered. This guide is strictly educational.",
          ],
        },
      },
    ],
  },
  {
    slug: "bull-call-spread-risk-management",
    category: { "zh-hk": "美股期權策略", en: "US Options Strategies" },
    readMinutes: 5,
    title: {
      "zh-hk": "牛市認購價差（Bull Call Spread）策略與風控指南",
      en: "Bull Call Spread Strategy & Risk Management Guide",
    },
    description: {
      "zh-hk":
        "系統講解 Bull Call Spread（買低賣高垂直認購價差）的淨支出成本、最大盈利、打和點與盈虧比計算公式，並比較它與單買 Call 在 Theta、Vega 與風控上的差異。",
      en: "Master the Bull Call Spread (Debit Call Vertical): exact formulas for net debit, max profit, breakeven, and risk-reward ratio, plus how it offsets Theta decay and IV risk.",
    },
    relatedToolHref: "/tools/options-profit-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟美股期權策略損益與價內機率模擬器",
      en: "Launch US Options Profit & Prob. ITM Simulator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 什麼是牛市認購價差（Bull Call Spread）？",
          en: "1. How a Bull Call Spread (Debit Call Vertical) Works",
        },
        paragraphs: {
          "zh-hk": [
            "牛市認購價差（Bull Call Spread，又稱 Debit Call Vertical）屬於「風險有限、回報封頂」的溫和看升期權組合。結構非常清晰：在同一到期日下，買入一張較低行使價（K₁）的 Call，同時賣出一張較高行使價（K₂）的 Call。",
            "與單純買入 Long Call 相比，賣出較高行使價的 Call 可以收回部分權利金，直接降低建倉成本與打和門檻，同時部分對沖每日 Theta 時間值損耗以及高 IV 回落（Vega）帶來的負面衝擊；代價則是放棄了股價突破 K₂ 之後的超額升幅。",
          ],
          en: [
            "A Bull Call Spread (Debit Call Vertical) is a defined-risk, capped-reward strategy built for a moderately bullish outlook. You simultaneously buy a lower-strike Call (K₁) and sell a higher-strike Call (K₂) with the exact same expiration date.",
            "Compared with buying a naked Long Call, selling the higher-strike Call brings in offsetting premium—lowering your net cash outlay, reducing your breakeven price, and cushioning both daily Theta decay and IV Crush, in exchange for capping upside above K₂.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 精確損益公式與 USD $ / HK$ 實例拆解",
          en: "2. Exact Payoff Formulas & Worked USD $ / HK$ Example",
        },
        paragraphs: {
          "zh-hk": [
            "假設某美股現價 USD $100，投資者構建 45 天到期的 Bull Call Spread：買入 USD $100 Call 支付 USD $6.00，同時賣出 USD $110 Call 收取 USD $2.50。每張合約對應 100 股，其核心數學指標如下：",
            "淨權利金支出（最大虧損）＝ (USD $6.00 − USD $2.50) × 100 ＝ USD $350（約 HK$2,730）；到期打和點 ＝ K₁ ＋ 淨支出 ＝ USD $103.50；最大理論利潤 ＝（K₂ − K₁ − 淨支出）× 100 ＝ (110 − 100 − 3.50) × 100 ＝ USD $650（約 HK$5,070），最大盈虧比約為 1 : 1.86。",
          ],
          en: [
            "Suppose a US stock trades at USD $100 and you construct a 45-DTE Bull Call Spread: buy the USD $100 Call for USD $6.00 and sell the USD $110 Call for USD $2.50 (100 shares per contract).",
            "Net Debit (Max Loss) = (USD $6.00 − USD $2.50) × 100 = USD $350 (≈ HK$2,730). Expiration Breakeven = K₁ + Net Debit = USD $103.50. Max Profit = (K₂ − K₁ − Net Debit) × 100 = (110 − 100 − 3.50) × 100 = USD $650 (≈ HK$5,070), yielding a 1 : 1.86 risk-to-reward profile.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 風控要點：行權寬度、流動性與到期「釘倉風險」",
          en: "3. Risk Management: Spread Width, Liquidity & Pin Risk",
        },
        paragraphs: {
          "zh-hk": [
            "雖然 Bull Call Spread 的最大虧損在開倉一刻已鎖定為淨權利金支出，但在到期日臨近時仍須留意「釘倉風險（Pin Risk）」：如果正股在到期收市時剛好落在 K₁ 與 K₂ 之間（例如上述例子的 USD $105），長倉 K₁ Call 會自動行權買入 100 股正股，而短倉 K₂ Call 則作廢，令帳戶在周一開市面臨正股隔夜波動風險。",
            "因此，嚴謹的期權風控通常會在到期前平倉鎖定盈虧，並避免在買賣差價（Bid-Ask Spread）過闊的低流動性合約上建立雙腿價差。以上內容僅作期權策略數學教學，不構成任何個股或策略買賣建議。",
          ],
          en: [
            "Even though maximum loss is capped at the net debit at entry, traders must watch for Pin Risk near expiration: if the underlying closes between K₁ and K₂ (for instance, at USD $105 in the example above), the long K₁ Call is exercised into 100 shares while the short K₂ Call expires worthless—exposing the account to overnight equity risk.",
            "Disciplined risk managers typically close vertical spreads prior to expiration rather than holding into settlement, and verify tight bid-ask liquidity on both legs. This guide is strictly educational and not financial advice.",
          ],
        },
      },
    ],
  },
  {
    slug: "yield-on-cost-and-fire-4-percent-rule",
    category: { "zh-hk": "收息與 FIRE", en: "Dividends & FIRE" },
    readMinutes: 6,
    title: {
      "zh-hk": "成本殖利率（Yield on Cost）與 FIRE 4% 法則實戰教學",
      en: "Yield on Cost (YoC) & the FIRE 4% Rule Practical Guide",
    },
    description: {
      "zh-hk":
        "剖析現時股息率與成本殖利率（Yield on Cost）的數學分別、FIRE 4% 安全提款率（25 倍年開支法則）的由來，以及香港投資者必看的稅後現金流與回報次序風險。",
      en: "Learn the difference between current dividend yield and Yield on Cost (YoC), how the FIRE 4% Rule (25× annual expenses) works, and why after-tax yield and sequence risk matter.",
    },
    relatedToolHref: "/tools/dividend-fire-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟股息再投資與 FIRE 稅後現金流計算機",
      en: "Launch Dividend & FIRE Withholding Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 現時股息率 vs 成本殖利率（Yield on Cost）",
          en: "1. Current Dividend Yield vs. Yield on Cost (YoC)",
        },
        paragraphs: {
          "zh-hk": [
            "「現時股息率（Current Yield）」是以過去 12 個月派息除以「今日股價」，用來衡量新投入資金的即時收息回報；而「成本殖利率（Yield on Cost，簡稱 YoC）」則是以最新年度實收股息除以「當初買入成本」，用來追蹤長線持倉的現金流複利成果。",
            "舉例來說，若你以 HK$1,000,000（約 USD $128,200）建立初始股息率 4.0% 的組合，首年收息 HK$40,000。若該組合每股派息每年平均增長 6.0%，10 年後年度股息會增至約 HK$71,630（YoC 升至 7.16%）；20 年後更可達約 HK$128,285（YoC 達 12.83%）。需注意，YoC 是歷史進度指標，評估資產當下估值時仍應看現時股息率與基本面。",
          ],
          en: [
            "Current Dividend Yield divides annual dividends by today's market price to measure what new capital earns right now. Yield on Cost (YoC) divides today's annual net dividend by your original cost basis, tracking how your income stream has compounded over time.",
            "For example, a HK$1,000,000 (≈ USD $128,200) portfolio starting at a 4.0% yield pays HK$40,000 in Year 1. If dividends grow at 6.0% annually, annual income rises to ≈ HK$71,630 by Year 10 (7.16% YoC) and ≈ HK$128,285 by Year 20 (12.83% YoC). Remember that YoC tracks historical progress—current yield and fundamentals remain the right metrics for evaluating present-day opportunity cost.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. FIRE 4% 法則與「25 倍年開支」目標計算",
          en: "2. The FIRE 4% Rule & the 25× Annual Expenses Target",
        },
        paragraphs: {
          "zh-hk": [
            "財務獨立提早退休（FIRE）領域最著名的「4% 法則」源自 1998 年 Trinity Study 歷史回測：在股債平衡配置下，退休第一年提取組合總值的 4% 作為生活費，往後每年按通脹微調提款額，在歷史多數 30 年退休週期內資產不會耗盡。",
            "按此反推，FIRE 目標資產 ＝ 年度生活開支 ÷ 0.04（即 25 倍年開支）。若香港家庭目標月開支為 HK$30,000（年開支 HK$360,000），4% 法則對應的目標資產為 HK$9,000,000（約 USD $1,153,800）。若打算提早退休 40 年以上，不少保守規劃者會改用 3.5% 安全提款率（約 28.6 倍年開支，即約 HK$10,285,000）作壓力測試。",
          ],
          en: [
            "The FIRE 4% Rule originates from the 1998 Trinity Study: withdrawing 4% of a diversified stock-bond portfolio in Year 1 and adjusting that amount for inflation each subsequent year historically survived most 30-year retirement horizons.",
            "Inverting 4% gives the classic target formula: FIRE Number = Annual Expenses × 25. A household budgeting HK$30,000 per month (HK$360,000/year) faces a 4% target of HK$9,000,000 (≈ USD $1,153,800). For 40+ year early retirements, conservative planners often stress-test a 3.5% withdrawal rate (≈ 28.6× annual expenses, or ≈ HK$10,285,000).",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 回報次序風險與跨境股息預扣稅考量",
          en: "3. Sequence-of-Returns Risk & Cross-Border Withholding Tax",
        },
        paragraphs: {
          "zh-hk": [
            "實行 FIRE 規劃時，最大的數學威脅並非長期平均回報，而是「回報次序風險（Sequence-of-Returns Risk）」——若退休首 3 至 5 年即遇上熊市並被迫低位賣股套現，組合本金可能難以修復。",
            "此外，香港投資者估算被動現金流時必須扣除來源地預扣稅（如美股 30%、愛爾蘭 UCITS ETF 15%、中資 H 股 10%、香港本地股 0%），並利用股息 FIRE 計算機同時模擬 DRIP 再投資與稅後每月現金流。本文純屬財務規劃教育分享，並不構成任何投資建議。",
          ],
          en: [
            "The biggest mathematical threat to a FIRE plan is Sequence-of-Returns Risk: experiencing a severe bear market during the first 3–5 years of retirement while selling assets to fund living expenses can permanently impair portfolio longevity.",
            "Hong Kong investors must also model after-tax cash flows—accounting for 0% HK local stocks, 10% China H-shares, 15% Irish UCITS ETFs, and 30% US-domiciled securities—when projecting monthly passive income. This guide is strictly educational and does not constitute financial advice.",
          ],
        },
      },
    ],
  },
  {
    slug: "average-down-vs-stop-loss-discipline",
    category: { "zh-hk": "倉位與風控", en: "Risk & Position Sizing" },
    readMinutes: 5,
    title: {
      "zh-hk": "股票分批溝貨 vs 止蝕紀律：如何避免攤平變重倉陷阱",
      en: "Averaging Down vs. Stop-Loss Discipline: Avoiding the Over-Concentration Trap",
    },
    description: {
      "zh-hk":
        "用不對稱虧損數學拆解為何跌 50% 需要升 100% 才能回本，對比無計劃溝貨與嚴守止蝕紀律的資金曲線差異，並提供量化溝貨前的三個必答風控檢核點。",
      en: "See why asymmetric drawdown math makes a 50% loss require a +100% gain, compare unplanned averaging down against stop-loss discipline, and apply a 3-point pre-trade checklist.",
    },
    relatedToolHref: "/tools/position-sizing-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟溝貨攤平、止蝕倉位與凱利公式計算機",
      en: "Launch Average Down, Position Sizing & Kelly Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 虧損與回本的不對稱數學",
          en: "1. The Asymmetric Math of Drawdowns and Recovery",
        },
        paragraphs: {
          "zh-hk": [
            "風險管理的第一條鐵律來自簡單但殘酷的百分比不對稱：當一筆倉位下跌 10% 時，只需回升 11.1% 即可打和；下跌 20% 需要回升 25%；下跌 50% 則需要暴漲 100% 才能回到起點；一旦深跌 80%，正股必須反彈 400% 才能解套。",
            "這組數字解釋了為何專業交易員將「控制單筆最大回撤」放在尋找高回報之前——保住本金基數，遠比在深套後祈求奇蹟反彈更具統計優勢。",
          ],
          en: [
            "The foundational law of risk management is percentage asymmetry: a 10% loss requires an 11.1% gain to recover, a 20% loss requires +25%, a 50% loss requires +100%, and an 80% drawdown demands a +400% rally just to break even.",
            "This asymmetry explains why institutional risk managers prioritize capping tail drawdowns ahead of chasing upside: preserving capital keeps future compounding intact.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 無計劃溝貨如何演變成「攤平變重倉」陷阱",
          en: "2. How Unplanned Averaging Down Becomes an Over-Concentration Trap",
        },
        paragraphs: {
          "zh-hk": [
            "不少散戶在股價下跌後出於「想快點拉低均價回本」的心理不斷加倉，卻忽略了倉位佔比正在指數級膨脹。假設總投資本金為 HK$400,000（約 USD $51,280），最初只打算用 5% 資金（HK$20,000）試探買入某股；若每跌 15% 就倍注加碼（HK$40,000、HK$80,000），僅加倉兩次便已投入 HK$140,000（佔總資產 35%）。",
            "一旦該公司基本面出現結構性惡化而非單純市場情緒波動，原本無傷大雅的 5% 試倉便會演變成拖垮整個投資組合的核心虧損源。在動用額外資金前，應先用溝貨計算機準確算出「目標均價所需股數與新倉位佔比」。",
          ],
          en: [
            "Investors often average down hoping to lower their breakeven price quickly, without noticing how rapidly portfolio concentration explodes. On a HK$400,000 (≈ USD $51,280) account, a modest 5% starter position (HK$20,000) that doubles down twice on 15% dips (adding HK$40,000 and HK$80,000) balloons into HK$140,000—or 35% of total equity.",
            "If the decline reflects structural fundamental deterioration rather than temporary market noise, a harmless 5% position turns into a portfolio-defining drawdown. Always run exact blended cost and new portfolio weight numbers in a position calculator before committing extra capital.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 區分「預算內分批建倉」與「嚴格止蝕紀律」",
          en: "3. Planned Tranche Scaling vs. Hard Stop-Loss Discipline",
        },
        paragraphs: {
          "zh-hk": [
            "客觀而言，分批建倉與止蝕並非絕對對立，關鍵在於「事先寫定規則」而非「蝕錢後臨時改策略」。針對分散度高的大盤指數 ETF，預先設定總預算上限並分 3 至 4 注定期或按回調幅度建倉，屬於受控的資金分配；但針對單一高波動個股或短線交易，則更適宜在入場前先定好止蝕位，並以總資金 1%–2% 作為單筆風險上限。",
            "每次考慮加倉前，不妨用三個客觀問題自我檢核：（1）原本的投資邏輯有否改變？（2）加倉後該單一標的會否超過預設的最高倉位上限？（3）若再跌 20%，總帳戶能否承受？以上內容僅供倉位管理數學教育參考，不構成任何買賣建議。",
          ],
          en: [
            "Scaling in and using stop-losses are not mutually exclusive—the decisive factor is defining rules before entry rather than improvising after a loss. Dividing a pre-capped budget into 3–4 planned tranches on a diversified broad-market index ETF is controlled capital deployment, whereas concentrated single-stock or tactical trades generally call for a pre-defined stop-loss sized to 1%–2% of total account equity.",
            "Before adding to any losing position, run a 3-point objective check: (1) Has the underlying thesis changed? (2) Will the combined stake breach your maximum single-position weight cap? (3) Can total equity withstand another 20% drop? This guide is strictly educational and not investment advice.",
          ],
        },
      },
    ],
  },
  {
    slug: "hk-us-dividend-withholding-tax-ucits-guide",
    category: { "zh-hk": "收息與 FIRE", en: "Dividends & FIRE" },
    readMinutes: 7,
    title: {
      "zh-hk": "香港投資者美股 30% 股息預扣稅 vs 愛爾蘭 UCITS ETF（CSPX / VWRA）15% 複利全拆解",
      en: "30% US Dividend Withholding Tax vs. 15% Irish UCITS ETFs (CSPX / VWRA) for HK Investors",
    },
    description: {
      "zh-hk":
        "用具體 USD $ 與 HK$ 25 年複利模型，客觀比較香港非美籍稅務居民持有美國註冊 ETF（30% 股息稅）與愛爾蘭註冊 UCITS ETF（如 CSPX、VWRA 的 15% 協定稅率）在淨回報、收息效率與稅務結構上的數學差異。",
      en: "An objective 25-year USD $ and HK$ compounding comparison of 30% US-domiciled ETF dividend withholding tax versus 15% Irish-domiciled UCITS ETFs (such as CSPX and VWRA) for Hong Kong investors.",
    },
    relatedToolHref: "/tools/dividend-fire-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟股息再投資與 FIRE 稅後現金流計算機",
      en: "Launch Dividend & FIRE Withholding Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 為什麼香港投資者面臨 30% 與 15% 的稅率分水嶺？",
          en: "1. Why Hong Kong Investors Face a 30% vs. 15% Tax Divide",
        },
        paragraphs: {
          "zh-hk": [
            "香港本地不設股息稅與資本增值稅，但香港與美國之間並無雙重徵稅協定（Tax Treaty）。因此，香港稅務居民以非美籍身分（提交 W-8BEN 表格）直接持有美國註冊股票或美股 ETF 時，每筆現金股息都會在來源地被預扣 30% 稅款，實際到手僅為派息額的 70%。",
            "相反，在愛爾蘭註冊、於倫敦證券交易所上市的 UCITS ETF（例如追蹤標普 500 的 CSPX，或追蹤全球股票的 VWRA），受惠於「美國—愛爾蘭稅務協定」，基金層面收取美國企業股息時僅被預扣 15%（即保留 85%），且愛爾蘭對非愛爾蘭居民的投資者不另行徵收第二層預扣稅。純以稅後現金流比率計，0.85 ÷ 0.70 ＝ 1.2143，代表每派 USD $1 股息，15% 結構比 30% 結構多保留約 21.4% 淨股息。",
          ],
          en: [
            "Hong Kong levies 0% local dividend and capital gains tax, yet Hong Kong has no income tax treaty with the United States. Consequently, non-US Hong Kong residents holding US-domiciled stocks or ETFs face a statutory 30% US dividend withholding tax at source—retaining 70% of each payout.",
            "By contrast, Irish-domiciled UCITS ETFs listed in London—such as CSPX (S&P 500) or VWRA (FTSE All-World)—benefit from the US–Ireland tax treaty, reducing US dividend withholding at the fund level to 15% (retaining 85%) with 0% secondary Irish withholding for non-Irish investors. Mathematically, 0.85 ÷ 0.70 = 1.2143, meaning a 15% structure retains 21.4% more after-tax dividend cash flow per dollar distributed.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 25 年 USD $100,000（約 HK$780,000）複利實算對比",
          en: "2. 25-Year Worked Compounding Math on USD $100,000 (≈ HK$780,000)",
        },
        paragraphs: {
          "zh-hk": [
            "假設一筆 USD $100,000（約 HK$780,000）的長線資金投資於追蹤標普 500 指數的被動型 ETF，期限為 25 年，假設指數稅前總回報為年化 8.0%（由 6.5% 價格增長加 1.5% 稅前股息率組成）。",
            "在美國註冊 ETF 結構下（假設管理費 TER 為 0.03%、股息預扣稅 30%），淨股息率為 1.5% × 0.70 ＝ 1.05%，扣除費用後的年化淨回報約為 7.52%。25 年複利滾存後，期末總值約為 USD $612,680（約 HK$4,778,900）。",
            "在愛爾蘭註冊 UCITS 累積型 ETF 結構下（假設 TER 為 0.07%、股息預扣稅 15%），淨股息率為 1.5% × 0.85 ＝ 1.275%，扣除較高少許的管理費後，年化淨回報約為 7.705%。25 年複利滾存後，期末總值約為 USD $639,580（約 HK$4,988,700）——即使愛爾蘭版本管理費多 0.04%，單憑稅率差仍多滾存約 USD $26,900（約 HK$209,800）。",
          ],
          en: [
            "Consider a USD $100,000 (≈ HK$780,000) lump sum tracking the S&P 500 over 25 years under an 8.0% gross annualized return assumption (6.5% price appreciation + 1.5% gross dividend yield).",
            "In a US-domiciled ETF (0.03% TER, 30% withholding tax), the net dividend yield drops to 1.5% × 0.70 = 1.05%, leaving a net annualized return of roughly 7.52%. Compounded for 25 years, USD $100,000 grows to approximately USD $612,680 (≈ HK$4,778,900).",
            "In an Irish-domiciled accumulating UCITS ETF (0.07% TER, 15% withholding tax), the net dividend yield is 1.5% × 0.85 = 1.275%, yielding a net return of roughly 7.705%. Over 25 years, the ending balance reaches approximately USD $639,580 (≈ HK$4,988,700)—an advantage of roughly USD $26,900 (≈ HK$209,800) despite the slightly higher 0.04% expense ratio.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 高股息率組合下的稅負放大效應",
          en: "3. How Higher Dividend Yields Magnify the Withholding Drag",
        },
        paragraphs: {
          "zh-hk": [
            "股息率越高，30% 與 15% 的年度稅負差額越明顯。以一個股息率 3.5% 的 USD $100,000（約 HK$780,000）環球或高息股票組合為例：稅前年度股息為 USD $3,500（約 HK$27,300）。在 30% 稅率下，每年被扣走 USD $1,050（約 HK$8,190），實收 USD $2,450（約 HK$19,110）；在 15% 稅率下，稅款減半至 USD $525（約 HK$4,095），實收 USD $2,975（約 HK$23,205）。",
            "單是股息拖累便由每年 1.05% 降至 0.525%，每年直接節省 0.525% 的複合摩擦成本。這說明在評估兩種註冊地結構時，必須同時將「標的股息率 × 15% 稅率差」與「管理費 TER 差額」放在同一算式內權衡。",
          ],
          en: [
            "The higher the underlying dividend yield, the larger the annual tax drag. On a USD $100,000 (≈ HK$780,000) equity portfolio yielding 3.5% gross (USD $3,500 or ≈ HK$27,300 per year), 30% withholding removes USD $1,050 (≈ HK$8,190) annually for a net payout of USD $2,450 (≈ HK$19,110). At 15% withholding, tax drops to USD $525 (≈ HK$4,095), lifting net income to USD $2,975 (≈ HK$23,205).",
            "That cuts the annual tax drag from 1.05% to 0.525%—a 52.5 bps yearly advantage. Quantitatively, comparing two domiciles requires weighing (Gross Yield × 15% Tax Savings) directly against any difference in expense ratio and trading spread.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "4. 累積型（Acc）自動複利與跨境結構考量",
          en: "4. Accumulating (Acc) Reinvestment & Cross-Border Structural Factors",
        },
        paragraphs: {
          "zh-hk": [
            "像 CSPX 與 VWRA 這類累積型（Accumulating）UCITS ETF 會在基金內部自動將稅後股息再投資於成份股，省卻零碎現金閒置與手動再投資的交易摩擦；而派息型（Distributing）則定期發放現金，適合需要即時現金流的規劃。此外，非美籍人士直接持有美國註冊資產超過 USD $60,000（約 HK$468,000）亦涉及美國遺產稅（US Estate Tax）申報門檻，而愛爾蘭註冊基金一般屬非美國境內資產（Non-US Situs）。",
            "另一方面，美國本土 ETF 的日均成交量、買賣差價（Bid-Ask Spread）以及美股期權鏈流動性通常優於倫敦上市 UCITS ETF。本文僅作稅務數學與複利教育分析，並不構成稅務、法律或投資建議，具體稅務安排應諮詢合資格專業顧問。",
          ],
          en: [
            "Accumulating UCITS ETFs like CSPX and VWRA automatically reinvest after-tax dividends inside the fund, eliminating idle cash drag and manual reinvestment friction, whereas distributing share classes pay periodic cash. In addition, direct US-domiciled holdings above USD $60,000 (≈ HK$468,000) sit above the non-resident alien US Estate Tax threshold, whereas Irish-domiciled funds are generally classified as non-US situs assets.",
            "Conversely, US-listed ETFs typically offer tighter bid-ask spreads, deeper intraday volume, and liquid US options chains. This guide is strictly educational and does not constitute tax, legal, or investment advice; consult a qualified tax professional for personal circumstances.",
          ],
        },
      },
    ],
    faqs: {
      "zh-hk": [
        {
          q: "愛爾蘭註冊的累積型 UCITS ETF（如 CSPX、VWRA）是否完全免收美國股息稅？",
          a: "並非完全免稅。基金在美國收到企業派息時，仍會在基金層面被預扣 15%（而非 30%），並由基金自動將剩餘 85% 淨股息再投資，因此投資者帳單上不會看到獨立扣稅項目，但實際已享有稅率減半的效果。",
        },
        {
          q: "如果 ETF 股息率很低（例如低於 0.5%），UCITS 的稅務優勢還明顯嗎？",
          a: "當股息率僅 0.5% 時，15% 稅率差每年只節省 0.075%（0.5% × 15%）。若 UCITS 版本的管理費（TER）或買賣差價高出超過 0.075%，單計年度淨回報兩者差距便會大幅收窄，須結合費用率與遺產稅結構一併評估。",
        },
        {
          q: "香港投資者持有港股或本地 ETF（如 2800.HK）需要繳付股息預扣稅嗎？",
          a: "香港本地企業及香港註冊本地指數 ETF 的股息預扣稅為 0%；但若持有在港上市的內地註冊企業（H 股）或受相關內地稅規涵蓋的紅籌股，來源地一般會預扣 10% 企業所得稅。",
        },
      ],
      en: [
        {
          q: "Are accumulating Irish UCITS ETFs like CSPX and VWRA completely free of US dividend tax?",
          a: "No. The fund still pays 15% US dividend withholding tax at the fund level (down from 30% under the US–Ireland treaty) and automatically reinvests the remaining 85%. You do not see a line-item deduction on your brokerage statement because it occurs inside the fund's NAV.",
        },
        {
          q: "Does the 15% UCITS advantage still matter if an ETF yields less than 0.5%?",
          a: "At a 0.5% gross dividend yield, a 15% tax reduction saves only 0.075% (7.5 bps) per year. If the UCITS ETF carries a higher expense ratio or wider trading spread than 7.5 bps, the pure return gap narrows substantially, though non-US situs estate-tax structure may still be relevant.",
        },
        {
          q: "What dividend withholding rates apply to Hong Kong local stocks and China H-shares?",
          a: "Hong Kong local blue chips and HK-domiciled local index ETFs carry 0% dividend withholding tax, while mainland China-incorporated H-shares listed in Hong Kong generally incur a 10% withholding tax at source.",
        },
      ],
    },
  },
  {
    slug: "stock-average-down-vs-2-percent-risk-rule",
    category: { "zh-hk": "倉位與風控", en: "Risk & Position Sizing" },
    readMinutes: 6,
    title: {
      "zh-hk": "股票溝貨數學拆解 vs 2% 止蝕倉位法則與凱利公式（Kelly Criterion）",
      en: "Averaging Down Math vs. the 2% Stop-Loss Rule & Kelly Criterion",
    },
    description: {
      "zh-hk":
        "用同一 USD $50,000（約 HK$390,000）帳戶實算對比無上限分批溝貨與 2% 固定風險止蝕倉位法則的資金曲線差異，並完整推導凱利公式與 Half-Kelly 的波動壓縮原理。",
      en: "A side-by-side USD $50,000 (≈ HK$390,000) mathematical comparison of averaging down versus the 2% stop-loss position sizing rule, plus Kelly Criterion and Half-Kelly variance reduction.",
    },
    relatedToolHref: "/tools/position-sizing-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟溝貨攤平、止蝕倉位與凱利公式計算機",
      en: "Launch Average Down, Position Sizing & Kelly Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 2% 止蝕倉位法則的精確算式",
          en: "1. Exact Math of the 2% Stop-Loss Position Sizing Rule",
        },
        paragraphs: {
          "zh-hk": [
            "2% 風險法則的核心思想是「將每筆交易的最壞結果鎖定在總資金的固定比例」，公式為：最大可買股數 ＝（總資金 × 單筆最大風險比例）÷ |入場價 − 止蝕價|。",
            "以一個 USD $50,000（約 HK$390,000）的帳戶為例，設定單筆最大風險為 2%（即 USD $1,000，約 HK$7,800）。若標的現價為 USD $100、技術止蝕位設於 USD $92（每股風險 USD $8，相當於 8% 波動空間），則嚴格計算出的倉位上限為 1,000 ÷ 8 ＝ 125 股（建倉金額 USD $12,500，約 HK$97,500，佔總資金 25%）。即使觸發止蝕，帳戶仍保留 USD $49,000（約 HK$382,200），具備高度抗連敗能力。",
          ],
          en: [
            "The 2% Risk Rule caps the worst-case outcome of any single trade at a fixed fraction of account equity: Max Shares = (Account Equity × Max Risk %) ÷ |Entry Price − Stop-Loss Price|.",
            "On a USD $50,000 (≈ HK$390,000) account risking 2% (USD $1,000, ≈ HK$7,800), an entry at USD $100 with a stop-loss at USD $92 (USD $8 per-share risk, or 8% stop distance) dictates a maximum size of 1,000 ÷ 8 = 125 shares (USD $12,500 position value, ≈ HK$97,500, or 25% of equity). If stopped out, equity stays intact at USD $49,000 (≈ HK$382,200).",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 溝貨攤平的幾何風險：為何均價變低卻風險倍增？",
          en: "2. The Geometric Risk of Averaging Down: Lower Basis, Higher Exposure",
        },
        paragraphs: {
          "zh-hk": [
            "對比同一 USD $50,000（約 HK$390,000）帳戶，假設交易者沒有設止蝕，先在 USD $100 買入 100 股（投入 USD $10,000，佔帳戶 20%）。當股價跌 20% 至 USD $80 時補買 100 股（再投入 USD $8,000），合併成本為 200 股均價 USD $90.00，回本仍需反彈 +12.5%，累計投入升至 USD $18,000（36% 倉位）。",
            "若股價續跌至 USD $60（較首次買入跌 40%），交易者再倍注加買 200 股（再投入 USD $12,000），此時持倉變成 400 股、均價 USD $75.00，累計投入高達 USD $30,000（約 HK$234,000，佔總資金 60%），帳面未實現虧損已達 USD $6,000（總帳戶虧損 12%，等於 2% 法則下連續止蝕 6 次的總和），且股價仍須由 USD $60 反彈 +25% 才打和。溝貨拉低了「每股均價」，卻急劇放大了「總美元風險曝險」。",
          ],
          en: [
            "Now compare the same USD $50,000 (≈ HK$390,000) account without a stop-loss. Starting with 100 shares at USD $100 (USD $10,000, 20% weight), the stock falls 20% to USD $80 and the trader adds 100 shares (USD $8,000). The blended cost drops to USD $90.00 across 200 shares—requiring a +12.5% rally to break even—while deployed capital climbs to USD $18,000 (36% of equity).",
            "If the stock drops further to USD $60 (-40% from entry) and the trader doubles down with 200 more shares (USD $12,000), the position swells to 400 shares at a USD $75.00 average cost. Capital committed hits USD $30,000 (≈ HK$234,000, 60% of the entire account), unrealized loss is already USD $6,000 (-12% of equity—equal to six consecutive 2% stop-outs), and recovery still demands a +25% rally. Averaging down lowers per-share basis while multiplying total dollar risk.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 凱利公式（Kelly Criterion）與 Half-Kelly 的波動控制",
          en: "3. Kelly Criterion & Why Practitioners Use Half-Kelly",
        },
        paragraphs: {
          "zh-hk": [
            "對於具備可量化歷史勝率（W）與平均盈虧比（R ＝ 平均盈利 ÷ 平均虧損）的系統化策略，凱利公式給出令長期複利增長率最大化的理論倉位比例：f* ＝ W − (1 − W) ÷ R。若一項策略勝率為 45%（0.45）、盈虧比為 2.0，則 Full Kelly f* ＝ 0.45 − (0.55 ÷ 2.0) ＝ 17.5%。",
            "然而，Full Kelly 假設勝率與盈虧比完全精準且零估計誤差，實際資金曲線波動極大（中途出現 30%–50% 回撤相當常見）。數學證明採用 Half-Kelly（即 0.5 × f*，上例中為 8.75%）可保留約 75% 的長期對數複利增速，同時將組合回報方差削減 75%（標準差減半）；更保守者亦會採用 Quarter-Kelly（4.38%）並將單筆止蝕風險壓回 1%–2% 區間。",
          ],
          en: [
            "For systematic strategies with an estimated win rate (W) and payoff ratio (R = Average Win ÷ Average Loss), the Kelly Criterion gives the theoretical growth-maximizing stake: f* = W − (1 − W) ÷ R. With W = 45% (0.45) and R = 2.0, Full Kelly is f* = 0.45 − (0.55 ÷ 2.0) = 17.5%.",
            "In practice, Full Kelly assumes zero estimation error and produces punishing drawdowns. Mathematically, Half-Kelly (8.75% in this example) retains roughly 75% of the optimal long-term log-growth rate while cutting return variance by 75% (halving standard deviation). Conservative risk managers often pair Quarter-Kelly (4.38%) with a hard 1%–2% stop-loss cap.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "4. 客觀應用邊界：何時適用分批建倉、何時適用硬止蝕？",
          en: "4. Objective Boundaries: Planned Scaling vs. Hard Stop-Loss",
        },
        paragraphs: {
          "zh-hk": [
            "量化風控區分「事前預留上限的分批配置」與「無上限的情緒化溝貨」。前者通常用於高度分散的寬基指數 ETF，先訂明總配置上限（例如總資產 20%）再拆成 3–4 注進場，絕不突破上限；後者則在單一個股上不斷追加未預期的資金，極易觸發集中度災難。",
            "透過倉位與溝貨計算機在建倉前模擬「目標均價所需資金」及「2% 止蝕股數」，能把倉位決策完全數字化。本文純屬資金管理數學教學，並不構成任何買賣建議。",
          ],
          en: [
            "Quantitative risk management separates pre-capped tranche scaling from open-ended emotional averaging down. Pre-capped scaling allocates a fixed maximum budget (e.g., 20% of equity) into 3–4 planned entries on a diversified broad-market index ETF without ever breaching the cap, whereas single-stock tactical positions generally require pre-defined stop-loss sizing.",
            "Simulating exact tranche capital and 2% stop-loss share counts before entry keeps risk transparent. This guide is strictly educational and does not constitute investment advice.",
          ],
        },
      },
    ],
    faqs: {
      "zh-hk": [
        {
          q: "2% 風險法則是指每隻股票最多只可買總資金的 2% 嗎？",
          a: "不是。2% 指的是「如果觸發止蝕，實際虧損的金額不超過總資金的 2%」，而非買入市值。例如總資金 USD $50,000、止蝕距離為 8% 時，可買入市值可達 USD $12,500（佔總資金 25%），但止蝕虧損仍嚴格控制在 USD $1,000（2%）。",
        },
        {
          q: "為什麼凱利公式計算出負數（f* ≤ 0）？",
          a: "當 f* ≤ 0 時，代表該策略在當前的勝率（W）與盈虧比（R）假設下，數學期望值為零或負數（例如 W = 40%、R = 1.2 時，f* = 0.40 − 0.60/1.2 = -10%）。在統計學上，負期望值策略不應透過放大倉位來彌補。",
        },
        {
          q: "分批溝貨時，怎樣反推需要補買多少股才能到達目標均價？",
          a: "設現有股數為 Q₁、現有均價為 P₁、現價為 P₂、目標均價為 P_target（須介乎 P₂ 與 P₁ 之間），所需補買股數 Q₂ ＝ Q₁ × (P₁ − P_target) ÷ (P_target − P₂)。目標均價越接近現價 P₂，所需資金越呈幾何級數上升。",
        },
      ],
      en: [
        {
          q: "Does the 2% Risk Rule mean I can only allocate 2% of my portfolio to a single stock?",
          a: "No. The 2% cap limits your maximum realized loss if stopped out—not your total position value. On a USD $50,000 account with an 8% stop-loss distance, a USD $12,500 position (25% of equity) still carries exactly USD $1,000 (2%) of stop-loss risk.",
        },
        {
          q: "What does a negative Kelly Criterion result (f* ≤ 0) mean?",
          a: "A zero or negative Kelly value indicates non-positive mathematical expectancy under the given win rate (W) and payoff ratio (R)—for example, W = 40% and R = 1.2 gives f* = 0.40 − 0.60/1.2 = -10%. Statistically, no position size can make a negative-expectancy rule profitable.",
        },
        {
          q: "How do you calculate the exact shares needed to average down to a target cost basis?",
          a: "Given current shares Q₁, average cost P₁, current price P₂, and target average P_target (between P₂ and P₁), required additional shares Q₂ = Q₁ × (P₁ − P_target) ÷ (P_target − P₂). As P_target approaches P₂, required capital rises exponentially.",
        },
      ],
    },
  },
  {
    slug: "earnings-expected-move-atm-straddle-guide",
    category: { "zh-hk": "美股期權策略", en: "US Options Strategies" },
    readMinutes: 6,
    title: {
      "zh-hk": "業績前預期波動（Expected Move）解讀：1σ / 2σ 區間與 0.85× ATM Straddle 造市商法則",
      en: "Reading Pre-Earnings Expected Move: 1σ / 2σ Ranges & the 0.85× ATM Straddle Rule",
    },
    description: {
      "zh-hk":
        "深入講解如何透過業績前引申波幅（IV）計算 1σ（68.3%）與 2σ（95.4%）預期波幅，並拆解造市商常用的 0.85× ATM Straddle 經驗法則與期權定價背後的數學依據。",
      en: "Learn how to compute pre-earnings 1σ (68.3%) and 2σ (95.4%) Implied Volatility ranges and why options market makers use the 0.85× ATM Straddle benchmark.",
    },
    relatedToolHref: "/tools/expected-move-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟期權業績預期波動區間（Expected Move）計算機",
      en: "Launch Options Expected Move Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. IV 1σ 與 2σ 預期波動公式實算",
          en: "1. Calculating 1σ and 2σ Expected Move from Implied Volatility",
        },
        paragraphs: {
          "zh-hk": [
            "美股業績公布前，期權鏈價格已隱含了市場對股價跳空波動的集體定價。標準年化引申波幅（IV）轉換為特定到期日（DTE）的 1 個標準差預期波動公式為：EM(1σ) ＝ 現價 S ×（IV ÷ 100）× √（DTE ÷ 365）。",
            "舉例：某美股業績前現價 S ＝ USD $150.00（約 HK$1,170），距離本周五到期尚餘 DTE ＝ 5 天，該到期日等價期權的引申波幅為 IV ＝ 72%。代入公式：EM(1σ) ＝ 150 × 0.72 × √(5 ÷ 365) ＝ 108 × 0.11704 ≈ USD $12.64（約 ±8.43%）。",
            "據此可得兩個客觀統計區間：±1σ 區間（常態分佈約 68.3% 覆蓋率）為 USD $137.36 至 USD $162.64；±2σ 區間（約 95.4% 覆蓋率，即 ±USD $25.28 或 ±16.85%）為 USD $124.72 至 USD $175.28。",
          ],
          en: [
            "Ahead of an earnings release, live option prices embed the market's collective forecast of post-announcement volatility. Converting annualized Implied Volatility (IV) into a 1-standard-deviation move for a specific expiration (DTE) uses: EM(1σ) = Spot S × (IV ÷ 100) × √(DTE ÷ 365).",
            "Worked example: suppose a US stock trades at S = USD $150.00 (≈ HK$1,170) with DTE = 5 days to expiration and front-week ATM IV = 72%. Substituting into the formula: EM(1σ) = 150 × 0.72 × √(5 ÷ 365) = 108 × 0.11704 ≈ USD $12.64 (±8.43%).",
            "This produces two statistical reference bands: the ±1σ band (≈ 68.3% normal coverage) spans USD $137.36 to USD $162.64, while the ±2σ band (≈ 95.4% coverage, ±USD $25.28 or ±16.85%) spans USD $124.72 to USD $175.28.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 為什麼造市商偏好 0.85× ATM Straddle 法則？",
          en: "2. Why Market Makers Use the 0.85× ATM Straddle Rule",
        },
        paragraphs: {
          "zh-hk": [
            "實務上，業績前短期期權的波動高度集中於「業績公布當晚」，而非均勻分佈在 5 個交易日內，直接套用 √(DTE ÷ 365) 有時會受假日或盤後時間結構影響。因此機構造市商常直接讀取該業績到期日的「等價跨式組合（ATM Straddle ＝ ATM Call ＋ ATM Put）」權利金總和，再乘以 0.85 作為 1σ 預期波幅。",
            "沿用上例：假設 USD $150 Call 報價 USD $7.60、USD $150 Put 報價 USD $7.30，ATM Straddle 總價為 USD $14.90（每張合約 100 股即 USD $1,490，約 HK$11,622）。按 0.85× 法則計算：USD $14.90 × 0.85 ＝ USD $12.67（±8.44%），與 IV 公式算出的 USD $12.64 幾乎吻合。",
            "背後的機率數學來自半常態分佈期望值：對於標準差為 σ 的常態分佈，隨機變數絕對值的理論期望值為 E[|X|] ＝ σ × √(2 ÷ π) ≈ 0.7979σ。由於業績期權包含跳空尾端風險溢價與波幅偏斜，市場定價的 Straddle 往往略高於 0.80σ，實證經驗上以 0.85× Straddle 校準 1σ 最為貼近。",
          ],
          en: [
            "Because earnings volatility concentrates into a single overnight event rather than diffusing evenly across calendar days, market makers frequently bypass DTE scaling and read the At-The-Money (ATM) Straddle (ATM Call + ATM Put) directly—applying a 0.85× multiplier to estimate the 1σ Expected Move.",
            "Continuing the example above: if the USD $150 Call trades at USD $7.60 and the USD $150 Put trades at USD $7.30, the ATM Straddle costs USD $14.90 (USD $1,490 per 100-share contract, ≈ HK$11,622). Applying the 0.85× rule gives USD $14.90 × 0.85 = USD $12.67 (±8.44%), closely aligning with the USD $12.64 IV formula output.",
            "The mathematical anchor is the half-normal expectation: for a normal distribution with standard deviation σ, E[|X|] = σ × √(2 ÷ π) ≈ 0.7979σ. Accounting for earnings jump-tail premium and skew, 0.85× of the ATM Straddle serves as an accurate institutional proxy for 1σ, while 1.0× (USD $135.10 to USD $164.90) marks the exact expiration breakeven of a long straddle.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 比較「隱含預期波幅」與「歷史實際業績波幅」",
          en: "3. Comparing Implied Expected Move Against Historical Earnings Moves",
        },
        paragraphs: {
          "zh-hk": [
            "單看一次的 Expected Move 只能知道「市場現在收多少保費」，更具統計參考價值的做法是回顧該公司過去 8 至 12 季業績公布翌日（開市或收市）的實際絕對漲跌幅中位數與平均值。",
            "在多數成熟大盤股的歷史統計中，業績後實際波幅落在事前 ±1σ 區間內的比例往往接近甚至略高於 68%（反映賣方要求的事件風險溢價），但少數超預期季度亦可能出現突破 2σ 至 3σ 的肥尾跳空（Fat-Tail Gap）。因此分析任何期權結構時，皆應把 2σ 以外的極端跳空納入壓力測試。本文僅作期權定量教育，不構成任何交易建議。",
          ],
          en: [
            "Expected Move tells you what the options market is pricing today, while comparing it against the stock's past 8–12 actual post-earnings moves reveals whether current event pricing is rich or compressed relative to history.",
            "Historically across large-cap equities, realized post-earnings moves frequently finish inside the pre-earnings ±1σ band roughly 68% or more of the time due to event risk premia—yet occasional surprise quarters produce fat-tail gaps beyond 2σ or 3σ. Always stress-test tail gaps beyond 2σ before evaluating any structure. This guide is strictly educational and not investment advice.",
          ],
        },
      },
    ],
    faqs: {
      "zh-hk": [
        {
          q: "ATM Straddle 1.0× 和 0.85× 的分別是什麼？",
          a: "1.0× ATM Straddle（Call ＋ Put 總權利金）代表買入等價跨式組合在到期時的精確打和距離；而 0.85× ATM Straddle 則是造市商估算 1 個標準差（1σ，約 68.3% 統計區間）的常用校準係數。",
        },
        {
          q: "為什麼業績前一天 Expected Move 很大，業績後股價微升反而期權虧損？",
          a: "這是典型的業績後引申波幅坍塌（IV Crush）。業績前高企的 IV 在消息明朗後迅速回落，若實際股價變動幅度小於事前市場已計入的 Expected Move，Vega 損失往往會抵銷甚至超過 Delta 盈利。",
        },
        {
          q: "Expected Move 能夠預測業績後股價會向上還是向下嗎？",
          a: "不能。Expected Move 是對稱的「波動幅度」衡量指標，只反映市場預期股價可能偏離現價多遠，並不包含任何方向性預測。",
        },
      ],
      en: [
        {
          q: "What is the difference between 1.0× and 0.85× of the ATM Straddle?",
          a: "1.0× the ATM Straddle (Call + Put premium) is the exact expiration breakeven distance for a long straddle, whereas 0.85× is the market-maker benchmark used to estimate the 1-standard-deviation (1σ, ≈ 68.3%) Expected Move.",
        },
        {
          q: "Why can a long option lose money even when the stock moves in the right direction after earnings?",
          a: "Due to post-earnings IV Crush. Implied volatility collapses as soon as earnings uncertainty clears; if the actual stock move is smaller than the priced-in Expected Move, Vega contraction can outweigh Delta gains.",
        },
        {
          q: "Does Expected Move predict whether a stock will gap up or down?",
          a: "No. Expected Move is strictly direction-neutral—it quantifies the magnitude of the implied price swing, not its direction.",
        },
      ],
    },
  },
  {
    slug: "rsi-200ma-zscore-screening-framework",
    category: { "zh-hk": "均值回歸 / 量化", en: "Mean Reversion / Quant" },
    readMinutes: 6,
    title: {
      "zh-hk": "14 日 RSI、200 天移動平均線與 2 年對數 Z-Score：三維客觀選股篩選框架",
      en: "14-Day RSI, 200-Day Moving Average & 2Y Log Z-Score: A 3D Objective Screening Framework",
    },
    description: {
      "zh-hk":
        "剖析為何單一技術指標容易產生假訊號，並示範如何結合 14 日 Wilder RSI、200 天線乖離率（Dist. 200MA）與 2 年對數線性回歸 Z-Score 及 R²，建立多維度客觀量化篩選流程。",
      en: "Learn why single indicators create noisy signals and how combining 14-day Wilder RSI, 200-day SMA distance, and 2-year log-linear regression Z-Score & R² builds an objective multi-horizon screen.",
    },
    relatedToolHref: "/rankings/",
    relatedToolLabel: {
      "zh-hk": "查看每日量化多維排行榜（RSI / 200MA / Z-Score）",
      en: "Explore Daily Multi-Factor Quant Rankings",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 三個互補的時間維度：短線動能、長線結構與統計回歸",
          en: "1. Three Complementary Horizons: Short Momentum, Regime & Statistical Fit",
        },
        paragraphs: {
          "zh-hk": [
            "依賴單一指標篩選股票常面臨「維度盲區」：只看 RSI 容易在下跌趨勢中反覆觸及超賣；只看 200 天線無法判斷當前價格相對自身歷史波幅是否極端。將三個數學定義獨立的指標組合，可以同時覆蓋短、中、長三個視角：",
            "（1）14 日 Wilder RSI（短期動能）：採用威爾德平滑移動平均（α ＝ 1 ÷ 14）計算漲跌幅相對強度，數值界乎 0 至 100，統計上常以 30 以下視為短期動能極度偏弱、70 以上視為短期動能偏熱。（2）200 天簡單移動平均線乖離率（Dist. 200MA ＝ (收市價 − SMA200) ÷ SMA200 × 100%）：用來界定標的處於長期均線上方還是下方。（3）2 年對數線性回歸 Z-Score 與 R²：衡量最新收市價偏離過去約 504 個交易日對數趨勢中軸多少個標準差，以及該趨勢的線性穩定度。",
          ],
          en: [
            "Relying on a single indicator creates blind spots: RSI alone triggers repeated oversold readings inside structural downtrends, while a moving average alone ignores each stock's unique volatility scale. Combining three mathematically distinct metrics spans short-, medium-, and long-term structure:",
            "(1) 14-day Wilder RSI (short-term momentum) uses Wilder's smoothed moving average (α = 1 ÷ 14) on a 0–100 scale, with < 30 and > 70 marking short-term statistical extremes. (2) Distance from 200-day SMA ((Close − SMA200) ÷ SMA200 × 100%) benchmarks long-term price regime. (3) 2-year Log-Linear Regression Z-Score & R² measures how many residual standard deviations price sits from its ~504-day compound trend line alongside trend discipline.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 實例對比：為何同樣「低 RSI + 負 Z-Score」統計含義截然不同？",
          en: "2. Worked Comparison: Same Low RSI & Z-Score, Different Regimes",
        },
        paragraphs: {
          "zh-hk": [
            "假設在每日量化排行榜中同時篩出兩隻現價約 USD $184.00（約 HK$1,435）的股票，其短期 RSI 與 2 年 Z-Score 表面極為接近，但三維參數揭示出完全不同的統計背景：",
            "股票 A：14 日 RSI ＝ 28.4、200 天線為 USD $196.80（Dist. 200MA ＝ -6.5%）、2 年 Z-Score ＝ -1.75（約第 4 百分位）、R² ＝ 0.86、通道年化斜率為 +14.0%。這組數據在統計上呈現「長期上升趨勢紀律強（高 R²、正斜率），但短期回調至通道下軌與輕微低於 200MA」。",
            "股票 B：14 日 RSI ＝ 26.0、200 天線為 USD $255.56（Dist. 200MA ＝ -28.0%）、2 年 Z-Score ＝ -1.90、R² ＝ 0.78、通道年化斜率為 -18.0%。儘管 RSI 與 Z-Score 同樣處於低位，但負年化斜率加上深跌低於 200 天線 28%，在統計分類上屬於持續下行通道而非上升趨勢內的均值回調。",
          ],
          en: [
            "Suppose a daily quant screen surfaces two stocks both trading near USD $184.00 (≈ HK$1,435) with nearly identical low RSI and negative Z-Score readings, yet sharply different structural profiles:",
            "Stock A shows 14-day RSI = 28.4, 200-day SMA = USD $196.80 (Dist. 200MA = -6.5%), 2Y Z-Score = -1.75 (≈ 4th percentile), R² = 0.86, and an Annualized Slope of +14.0%. Statistically, this reflects a disciplined upward channel experiencing a short-term pullback near its lower band.",
            "Stock B shows 14-day RSI = 26.0, 200-day SMA = USD $255.56 (Dist. 200MA = -28.0%), 2Y Z-Score = -1.90, R² = 0.78, and an Annualized Slope of -18.0%. Despite similar RSI and Z-Score readings, the negative slope and deep 28% deficit below the 200MA classify it as an ongoing downward regime rather than a pullback inside an uptrend.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 客觀篩選的四步標準化檢視清單",
          en: "3. Four-Step Objective Quantitative Screening Checklist",
        },
        paragraphs: {
          "zh-hk": [
            "運用 InvestLab 每日排行榜與偏離度篩選器時，可按固定次序作客觀篩查：（1）先看 2 年 Z-Score 與百分位，找出處於歷史分佈兩端（如 ≤ -1.28 或 ≥ +1.28）的異常波動標的；（2）核對 R² 與年化斜率方向，區分穩定上升通道、橫盤震盪與下行趨勢；（3）檢視 200MA 乖離率，判斷中長線均線支撐或阻力距離；（4）最後參考 14 日 RSI 觀察短期動能是否已出現極端拉伸。",
            "需要強調的是，所有技術與統計指標均基於歷史收市價計算，無法預知突發業績暴雷、監管變化或宏觀衝擊，僅適合作為客觀研究篩選起點，並不構成任何買入或賣出建議。",
          ],
          en: [
            "When reviewing InvestLab's daily rankings and Z-Score screener, apply a consistent four-step filter: (1) Scan 2Y Z-Score and percentile to isolate statistical outliers (such as ≤ -1.28 or ≥ +1.28); (2) Check R² and annualized slope direction to separate disciplined uptrends from sideways chop or downtrends; (3) Inspect Dist. 200MA to gauge long-term regime position; and (4) Reference 14-day RSI for short-term momentum stretch.",
            "Because every statistical indicator is derived from historical prices, it cannot anticipate earnings shocks, regulatory shifts, or macro surprises. Use this framework strictly as an objective research filter—not as buy or sell advice.",
          ],
        },
      },
    ],
    faqs: {
      "zh-hk": [
        {
          q: "為什麼採用 14 日 Wilder RSI 而不是簡單移動平均 RSI？",
          a: "J. Welles Wilder 原始定義的 RSI 使用指數型平滑（Wilder Smoothing，α = 1/14），對最新價格變化的反應更平滑且不會因 14 天前的舊極端值突然移出視窗而產生跳變，亦是全球機構圖表與量化平台的標準口徑。",
        },
        {
          q: "200 天線乖離率（Dist. 200MA）與 2 年 Z-Score 有什麼本質分別？",
          a: "Dist. 200MA 是以百分比衡量現價距離 200 日均線的幅度，但高波幅科技股與低波幅公用股的「10% 乖離」統計意義完全不同；2 年 Z-Score 則已除以各股自身的殘差標準差，將不同波幅的股票標準化至同一機率尺度上比較。",
        },
        {
          q: "R² 數值多高才算趨勢紀律較強？",
          a: "R² 介乎 0 至 1 之間。一般統計觀察中，R² ≥ 0.70 代表過去 2 年對數價格與線性趨勢線的擬合度較高；若 R² 低於 0.30，則代表走勢高度震盪或經歷劇烈轉向，回歸通道中軸的參考價值會顯著下降。",
        },
      ],
      en: [
        {
          q: "Why use 14-day Wilder RSI instead of a simple moving average RSI?",
          a: "Wilder's original RSI formula applies exponential-style smoothing (α = 1/14), eliminating artificial drop-off jumps when an old 14-day-ago outlier exits the window, and matches the standard calculation across institutional charting platforms.",
        },
        {
          q: "How does 200-day SMA distance differ from a 2-year Z-Score?",
          a: "Dist. 200MA is a raw percentage gap, so a 10% deviation means very different things for a low-volatility utility versus a high-beta semiconductor stock. A 2-year Z-Score divides by each stock's own residual standard deviation, normalizing all tickers onto one statistical probability scale.",
        },
        {
          q: "What R² level indicates a disciplined regression channel?",
          a: "R² ranges from 0 to 1. Values of 0.70 or higher indicate that historical log prices tracked the regression trend closely over the 2-year window, whereas values below 0.30 reflect choppy or regime-shifting action where the channel midline carries less statistical weight.",
        },
      ],
    },
  },
  {
    slug: "option-theta-decay-30-to-45-dte-guide",
    category: { "zh-hk": "期權定價與希臘字母", en: "Option Pricing & Greeks" },
    readMinutes: 6,
    title: {
      "zh-hk": "期權時間值衰減（Theta Decay）數學解析：為何最後 30–45 天加速流失？",
      en: "Option Theta Decay Math Explained: Why Time Value Accelerates at 30–45 DTE",
    },
    description: {
      "zh-hk":
        "從 Black-Scholes 的 √T 平方根法則出發，用 USD $100（約 HK$780）等價期權在 90、45、30 及 7 DTE 的精確數值表，拆解非線性 Theta 加速效應、ATM 與 OTM 衰減差異及 Gamma 風險權衡。",
      en: "Explore the Black-Scholes √T square-root law with exact 90-, 45-, 30-, and 7-DTE calculations on a USD $100 (≈ HK$780) ATM option—covering non-linear Theta acceleration, OTM vs. ATM decay, and Gamma risk.",
    },
    relatedToolHref: "/tools/black-scholes-greeks/",
    relatedToolLabel: {
      "zh-hk": "開啟 Black-Scholes 希臘字母與時間值衰減計算機",
      en: "Launch Black-Scholes & Theta Decay Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 時間值的平方根法則（√T）與非線性衰減原理",
          en: "1. The Square-Root-of-Time Law (√T) Behind Non-Linear Decay",
        },
        paragraphs: {
          "zh-hk": [
            "許多期權初學者誤以為 90 天到期的期權，每天流失的時間值是均等的（即每日 1/90）。但在 Black-Scholes 定價模型下，等價期權（ATM）的外在時間值（Extrinsic Value）近似與剩餘時間的平方根成正比：V_ATM ≈ 0.4 × S × σ × √(DTE ÷ 365)。",
            "對時間求導數後，每日時間值損耗 Theta 與 1 ÷ (2√T) 成正比。這條微積分關係直接決定了時間值衰減是一條向下彎曲的加速曲線：當剩餘時間減半（例如由 90 天過到 45 天），等價期權僅流失約 1 − 1/√2 ≈ 29.3% 的時間值；餘下高達 70.7% 的時間值全部集中在最後 45 天內蒸發。",
          ],
          en: [
            "A common misconception is that a 90-day option loses 1/90th of its time value each day. Under Black-Scholes pricing, an At-The-Money (ATM) option's extrinsic value scales closely with the square root of time remaining: V_ATM ≈ 0.4 × S × σ × √(DTE ÷ 365).",
            "Differentiating with respect to time shows that daily ATM Theta scales inversely with 2√T. As a result, cutting time in half—from 90 DTE down to 45 DTE—erodes only 1 − 1/√2 ≈ 29.3% of extrinsic value, leaving 70.7% of total time value to decay during the final 45 days.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 90 / 45 / 30 / 7 DTE 精確數值演變表",
          en: "2. Exact 90 / 45 / 30 / 7 DTE Numerical Progression",
        },
        paragraphs: {
          "zh-hk": [
            "以一隻現價 S ＝ USD $100.00（約 HK$780）、行使價 K ＝ USD $100.00 的等價期權為例，假設引申波幅固定在 IV ＝ 30%（0.30），並忽略微小利率影響（每張合約代表 100 股）：",
            "• 90 DTE：√(90 ÷ 365) ＝ 0.4966，理論時間值約 USD $5.96（每張合約 USD $596，約 HK$4,649），每日 Theta 約 -USD $0.033（每張合約每日損耗約 USD $3.30，約 HK$25.7）。\n• 45 DTE：√(45 ÷ 365) ＝ 0.3511，理論時間值約 USD $4.21（每張 USD $421，約 HK$3,284），每日 Theta 加快至約 -USD $0.047（每張每日 USD $4.70）。\n• 30 DTE：√(30 ÷ 365) ＝ 0.2867，理論時間值約 USD $3.44（每張 USD $344，約 HK$2,683），每日 Theta 進一步升至約 -USD $0.057（每張每日 USD $5.70）。\n• 7 DTE：√(7 ÷ 365) ＝ 0.1385，理論時間值急降至約 USD $1.66（每張 USD $166，約 HK$1,295），每日 Theta 飆升至約 -USD $0.119（每張每日 USD $11.90，約 HK$92.8）——衰減速度已達 90 DTE 時的約 3.6 倍。",
          ],
          en: [
            "Consider an At-The-Money option with Spot S = USD $100.00 (≈ HK$780), Strike K = USD $100.00, and constant Implied Volatility IV = 30% (ignoring minor interest-rate drift, 100 shares per contract):",
            "• 90 DTE: √(90 ÷ 365) = 0.4966 → Extrinsic value ≈ USD $5.96 (USD $596/contract, ≈ HK$4,649); daily Theta ≈ -USD $0.033 (-USD $3.30/contract/day, ≈ HK$25.7).\n• 45 DTE: √(45 ÷ 365) = 0.3511 → Extrinsic ≈ USD $4.21 (USD $421/contract, ≈ HK$3,284); daily Theta accelerates to ≈ -USD $0.047 (-USD $4.70/contract/day).\n• 30 DTE: √(30 ÷ 365) = 0.2867 → Extrinsic ≈ USD $3.44 (USD $344/contract, ≈ HK$2,683); daily Theta reaches ≈ -USD $0.057 (-USD $5.70/contract/day).\n• 7 DTE: √(7 ÷ 365) = 0.1385 → Extrinsic drops to ≈ USD $1.66 (USD $166/contract, ≈ HK$1,295); daily Theta surges to ≈ -USD $0.119 (-USD $11.90/contract/day, ≈ HK$92.8)—roughly 3.6× the daily decay rate at 90 DTE.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 為什麼 30–45 DTE 成為 Theta 與 Gamma 風險的經典平衡帶？",
          en: "3. Why 30–45 DTE Balances Theta Acceleration Against Gamma Risk",
        },
        paragraphs: {
          "zh-hk": [
            "雖然 7 DTE 甚至 1 DTE 的每日 Theta 數字最驚人，但同時伴隨急劇放大的「Gamma 風險（Delta 劇烈跳變）」。在最後一周，正股僅僅 2% 的波動便可能令等價合約的 Delta 由 0.50 瞬間跳向 0.85 或跌向 0.15，令賣方承受高度不對稱的價差衝擊。",
            "此外，不同價位（Moneyness）的衰減曲線並不相同：價外期權（OTM）若在最後 14 天仍遠離行使價，其外在值往往已提前耗盡，最後幾天 Theta 反而趨近於零；唯有 ATM 附近合約在到期前一周出現最陡峭的垂直衰減。這正是量化期權研究常將 30–45 DTE 視為觀察 Theta 效率與 Gamma 穩定度平衡區間的原因。本文純屬期權定價數學教學，不構成任何買賣建議。",
          ],
          en: [
            "While 7-DTE and 1-DTE options carry the highest nominal daily Theta, they also expose positions to explosive Gamma risk: a modest 2% move in the underlying during expiration week can whip an ATM option's Delta from 0.50 to 0.85 or 0.15 within hours.",
            "Decay profiles also vary across moneyness. Deep out-of-the-money (OTM) options bleed most of their extrinsic value earlier and flatten near zero in the final days if the stock stays far away, whereas ATM options experience maximum cliff-edge decay into expiration. Consequently, quantitative options literature frequently highlights 30–45 DTE as a structural balance zone between accelerating Theta and manageable Gamma. This guide is strictly educational and not financial advice.",
          ],
        },
      },
    ],
    faqs: {
      "zh-hk": [
        {
          q: "星期六、日休市期間，期權還會扣除 Theta 時間值嗎？",
          a: "數學上 Theta 按日曆天（365 天）計算，但市場造市商不會等到星期一開市才一次過扣減兩天時間值，而通常已在星期四下午至星期五期間逐步將周末效應反映在引申波幅與報價內。",
        },
        {
          q: "價內期權（ITM）的 Theta 會比等價期權（ATM）大嗎？",
          a: "一般不會。期權價格由內在值（Intrinsic Value）與外在時間值（Extrinsic Value）組成，Theta 只侵蝕外在時間值。等價期權的外在時間值最高，因此同一到期日下 ATM 的 Theta 絕對值通常最大。",
        },
        {
          q: "引申波幅（IV）高低會影響 Theta 衰減金額嗎？",
          a: "會。根據近似公式 V_ATM ≈ 0.4 × S × σ × √T，IV 越高代表期權內含的時間值越大，因此每日以美元計價的 Theta 衰減絕對額亦會按比例放大。",
        },
      ],
      en: [
        {
          q: "Does option Theta decay over weekends when markets are closed?",
          a: "Theta is measured in calendar days (365-day year), but market makers typically price weekend time decay gradually into option quotes between Thursday afternoon and Friday rather than dropping prices abruptly at Monday's open.",
        },
        {
          q: "Do In-The-Money (ITM) options have higher Theta than At-The-Money (ATM) options?",
          a: "No. Theta erodes only extrinsic (time) value, not intrinsic value. Because ATM options hold the highest extrinsic value for a given expiration, they carry the largest absolute Theta.",
        },
        {
          q: "Does higher Implied Volatility increase daily Theta decay?",
          a: "Yes. Because extrinsic value scales with volatility (V_ATM ≈ 0.4 × S × σ × √T), higher-IV options embed more time value and therefore experience larger dollar-per-day Theta erosion.",
        },
      ],
    },
  },
  {
    slug: "inflation-real-purchasing-power-compounding",
    category: { "zh-hk": "長線複利與理財", en: "Compounding & Wealth" },
    readMinutes: 6,
    title: {
      "zh-hk": "通脹如何蠶食 20–30 年月供複利？2.5% 與 3% 通脹下的實質購買力真相",
      en: "How 2.5%–3% Inflation Erodes 20–30 Year DCA Compounding: Real Purchasing Power Math",
    },
    description: {
      "zh-hk":
        "以每月定期定額 USD $1,000（約 HK$7,800）持續 30 年為例，對比帳面名義財富 USD $122 萬與扣除 2.5% 及 3.0% 通脹後的今日實質購買力，並示範通脹掛鈎月供策略如何守住退休目標。",
      en: "See how a 30-year USD $1,000/month (≈ HK$7,800) DCA plan reaching USD $1.22M nominally shrinks under 2.5% and 3.0% inflation—and how inflation-indexed contributions protect real retirement targets.",
    },
    relatedToolHref: "/tools/compound-interest-calculator/",
    relatedToolLabel: {
      "zh-hk": "開啟複利與通脹實質購買力計算機",
      en: "Launch Compound Interest & Real Purchasing Power Calculator",
    },
    sections: [
      {
        heading: {
          "zh-hk": "1. 名義財富幻覺：為什麼 30 年後的百萬美元買不到今天的百萬生活？",
          en: "1. The Nominal Wealth Illusion in 30-Year Retirement Projections",
        },
        paragraphs: {
          "zh-hk": [
            "規劃 20 至 30 年的退休或財務目標時，最常見的量化盲點是把未來的「名義終值（Nominal Balance）」直接套用在今天的物價水平上。即使每年通脹率看似溫和（2.5% 至 3.0%），在複利效應下物價指數同樣呈指數級上升。",
            "具體而言，在 2.5% 年通脹下，30 年後物價水準會膨脹至今天的 (1.025)^30 ≈ 2.098 倍；在 3.0% 年通脹下，更會膨脹至 (1.030)^30 ≈ 2.427 倍。換言之，30 年後每一元名義貨幣的實質購買力，僅相當於今天的約 USD $0.41 至 USD $0.48。",
          ],
          en: [
            "The most common modeling mistake in 20–30 year retirement planning is comparing future nominal balances against today's cost of living. Even moderate 2.5%–3.0% annual inflation compounds exponentially against your purchasing power.",
            "Over 30 years, 2.5% annual inflation multiplies the price level by (1.025)^30 ≈ 2.098×, while 3.0% annual inflation multiplies it by (1.030)^30 ≈ 2.427×. That means each nominal dollar 30 years from now buys only USD $0.41 to USD $0.48 worth of today's goods and services.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "2. 30 年月供 USD $1,000（約 HK$7,800）實算：帳面 vs 實質購買力",
          en: "2. 30-Year USD $1,000/Month (≈ HK$7,800) DCA: Nominal vs. Real Purchasing Power",
        },
        paragraphs: {
          "zh-hk": [
            "假設由 USD $0 起步，每月固定定期定額投入 USD $1,000（約 HK$7,800），持續 30 年（360 個月，累計投入本金 USD $360,000，約 HK$2,808,000），假設年化名義回報率為 7.0%（按月複利）。30 年後帳面名義總資產可達約 USD $1,219,970（約 HK$9,515,800）。",
            "然而，將這筆 USD $1,219,970 折算回「今日購買力」後，數字會出現顯著落差：\n• 在 2.5% 年通脹下：USD $1,219,970 ÷ 2.0976 ≈ USD $581,600（約 HK$4,536,500），帳面購買力被通脹侵蝕 52.3%。\n• 在 3.0% 年通脹下：USD $1,219,970 ÷ 2.4273 ≈ USD $502,600（約 HK$3,920,300），帳面購買力被通脹侵蝕 58.8%。",
            "這解釋了為何以 3.0% 通脹計算時，7.0% 名義回報對應的費雪實質年化回報率僅為 (1.07 ÷ 1.03) − 1 ≈ 3.88%，規劃時必須以實質購買力作為退休生活費的計算基準。",
          ],
          en: [
            "Suppose you start at USD $0 and invest a fixed USD $1,000 (≈ HK$7,800) every month for 30 years (360 months; USD $360,000 or ≈ HK$2,808,000 total contributed) at a 7.0% nominal return compounded monthly. The headline nominal balance reaches roughly USD $1,219,970 (≈ HK$9,515,800).",
            "Deflating USD $1,219,970 back into today's purchasing power reveals a stark gap:\n• At 2.5% annual inflation: USD $1,219,970 ÷ 2.0976 ≈ USD $581,600 (≈ HK$4,536,500)—52.3% of nominal value erased.\n• At 3.0% annual inflation: USD $1,219,970 ÷ 2.4273 ≈ USD $502,600 (≈ HK$3,920,300)—58.8% of nominal value erased.",
            "Under the Fisher Equation, a 7.0% nominal return with 3.0% inflation equals a real annualized return of just (1.07 ÷ 1.03) − 1 ≈ 3.88%—which is the rate that truly governs future living standards.",
          ],
        },
      },
      {
        heading: {
          "zh-hk": "3. 固定金額月供的隱藏陷阱與「隨通脹遞增月供」對策",
          en: "3. The Hidden Drag of Flat DCA & Inflation-Indexed Contributions",
        },
        paragraphs: {
          "zh-hk": [
            "除了期末總值會被通脹折現，30 年維持「固定名義金額」月供還有另一個常被忽略的數學效應：在 3.0% 通脹下，第 30 年投入的 USD $1,000（約 HK$7,800），實質上只相當於今天的 USD $412（約 HK$3,214）——代表你在不知不覺間把每年的實質儲蓄率削減了一半以上。",
            "因此，財務工程模型常建議將月供金額與通脹或薪資增長掛鈎（例如每年上調月供額 2.5%–3.0%），並在複利計算機中同時測試 2.0%、3.0% 及 4.0% 三組通脹敏感度情境，客觀檢視長期購買力缺口。本文純屬財務數學教育分享，不構成任何投資建議。",
          ],
          en: [
            "Flat-dollar DCA carries a second hidden drag: under 3.0% annual inflation, a USD $1,000 (≈ HK$7,800) contribution made in Year 30 is worth only USD $412 (≈ HK$3,214) in today's purchasing power—quietly cutting your real savings effort by more than half over time.",
            "Long-horizon financial models address this by indexing periodic contributions to inflation (for instance, stepping up monthly DCA by 2.5%–3.0% per year) and stress-testing 2.0%, 3.0%, and 4.0% inflation bands in a compound interest calculator. This guide is strictly educational and not financial advice.",
          ],
        },
      },
    ],
    faqs: {
      "zh-hk": [
        {
          q: "計算實質回報率時，可以直接用「名義回報率 − 通脹率」嗎？",
          a: "在低通脹與低回報下兩者相減可作粗略心算，但嚴謹的複利計算應使用費雪方程式：(1 + 名義回報) ÷ (1 + 通脹率) − 1。例如 7.0% 名義回報配 3.0% 通脹，精確值為 3.88%，略低於直接相減的 4.00%。",
        },
        {
          q: "香港長期通脹率一般應假設多少來做 20–30 年壓力測試？",
          a: "香港過去數十年綜合消費物價指數（CPI）長期平均多落在約 2% 至 3% 區間，但醫療、教育與居住開支升幅往往高於整體 CPI。保守規劃一般會以 2.5% 作為基準、3.5%–4.0% 作為壓力測試上限。",
        },
        {
          q: "為什麼把資金長期放在低於通脹率的活期存款會「越存越少」？",
          a: "當存款名義年利率（例如 0.5%）低於年通脹率（例如 2.5%）時，實質回報率約為 -1.95%，代表帳面結餘雖微幅增加，但每年可換取的商品與服務卻在複利縮水。",
        },
      ],
      en: [
        {
          q: "Can I simply subtract inflation from nominal return to get real return?",
          a: "Subtraction is a quick mental approximation, but exact compounding uses the Fisher Equation: (1 + Nominal Rate) ÷ (1 + Inflation Rate) − 1. At 7.0% nominal return and 3.0% inflation, exact real return is 3.88% rather than 4.00%.",
        },
        {
          q: "What inflation rate is reasonable for 20–30 year Hong Kong or USD financial stress tests?",
          a: "Long-run headline CPI in both Hong Kong and the US has broadly averaged near 2%–3%, though healthcare and housing costs can outpace headline CPI. Modeling a 2.5%–3.0% base case alongside a 3.5%–4.0% stress case provides a disciplined margin of safety.",
        },
        {
          q: "Why does holding cash below inflation erode wealth even though the balance never drops?",
          a: "When cash earns 0.5% nominally while inflation runs at 2.5%, the real return is roughly -1.95% per year—your statement balance ticks up, yet its real purchasing power compounds downward every year.",
        },
      ],
    },
  },
];

export function getGuideBySlug(slug: string) {
  return quantGuides.find((g) => g.slug === slug);
}
