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
];

export function getGuideBySlug(slug: string) {
  return quantGuides.find((g) => g.slug === slug);
}
