export interface GuideSection {
  heading: { "zh-hk": string; en: string };
  paragraphs: { "zh-hk": string[]; en: string[] };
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
];

export function getGuideBySlug(slug: string) {
  return quantGuides.find((g) => g.slug === slug);
}
