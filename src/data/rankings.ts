import { RankingMetricKey, RankingQuery, ScreenerRow } from "@/lib/marketScreener";

export interface RankingDefinition {
  slug: string;
  query: RankingQuery;
  primaryMetric: RankingMetricKey;
  badge: { "zh-hk": string; en: string };
  shortTitle: { "zh-hk": string; en: string };
  h1: { "zh-hk": string; en: string };
  seoTitlePrefix: { "zh-hk": string; en: string };
  summary: { "zh-hk": string; en: string };
  metricLabel: { "zh-hk": string; en: string };
  methodologyTitle: { "zh-hk": string; en: string };
  methodologyBody: { "zh-hk": string; en: string };
  tone: "emerald" | "blue" | "amber" | "indigo";
  staticFaqs: {
    "zh-hk": { q: string; a: string }[];
    en: { q: string; a: string }[];
  };
}

export const stockRankings: RankingDefinition[] = [
  {
    slug: "oversold-zscore-stocks",
    query: { market: "ALL", sortBy: "zScore", direction: "asc" },
    primaryMetric: "zScore",
    badge: { "zh-hk": "港美全市場 · Z-Score", en: "All 144 HK & US · Z-Score" },
    shortTitle: {
      "zh-hk": "港美股 Z-Score 統計超賣榜",
      en: "Oversold Z-Score Stocks (HK & US)",
    },
    h1: {
      "zh-hk": "每日港美股 Z-Score 統計偏低排行榜（2年對數回歸）",
      en: "Most Oversold HK & US Stocks by 2-Year Regression Z-Score",
    },
    seoTitlePrefix: {
      "zh-hk": "每日港美股 Z-Score 超賣排行榜",
      en: "Daily Oversold Stocks by Regression Z-Score (HK & US)",
    },
    summary: {
      "zh-hk":
        "掃描全部恒生指數成份股與熱門美股／ETF，按 2 年（504 個交易日）對數線性回歸通道 Z-Score 由低至高排序，客觀追蹤收市價低於長期趨勢中軸的標的。",
      en: "Scans all Hang Seng Index constituents and major US stocks/ETFs ranked by lowest 2-year (504-day) log-linear regression Z-Score to objectively track statistically below-trend price positions.",
    },
    metricLabel: { "zh-hk": "2年 Z-Score", en: "2Y Z-Score" },
    methodologyTitle: {
      "zh-hk": "2 年對數線性回歸 Z-Score 計算說明",
      en: "How 2-Year Log-Linear Regression Z-Score Works",
    },
    methodologyBody: {
      "zh-hk":
        "本榜單對每隻股票過去 504 個交易日（約 2 年）的對數收市價 ln(Close) 進行最小二乘法（OLS）回歸，計算最新收市價與回歸中軸的標準差倍數（Z-Score）。Z-Score 越負代表現價相對自身過去兩年趨勢軌跡越偏低（例如 -2.0σ 對應常態分佈最低約 2.3% 分位）。請同時配合 R² 趨勢穩定度與基本面評估，切勿單憑統計偏離作投資決定。",
      en: "This ranking fits an Ordinary Least Squares (OLS) regression line to the natural log of closing prices over the past 504 trading days (~2 years) and measures the latest close's distance from the trend mean in standard deviations (Z-Score). A more negative Z-Score indicates a statistically lower position relative to the ticker's own 2-year trajectory (e.g., -2.0σ corresponds to roughly the 2.3rd normal percentile). Always cross-check R² trend consistency and fundamentals; statistical readings are not investment recommendations.",
    },
    tone: "emerald",
    staticFaqs: {
      "zh-hk": [
        {
          q: "Z-Score 低於 -1.5σ 或 -2.0σ 是否代表股價一定會反彈？",
          a: "不一定。Z-Score 只反映最新收市價相對過去 2 年歷史回歸中軸的統計偏離程度，並非預測指標。若公司基本面出現結構性轉變或盈利下行，股價可能長期維持在負 Z-Score 區間甚至繼續下跌。",
        },
        {
          q: "為什麼同時列出 R²（擬合優度）與 14 日 RSI？",
          a: "高 R²（例如 > 0.70）代表該標的過去兩年價格走勢較貼合線性趨勢；搭配 14 日 Wilder RSI 則可同時觀察短期動能與中長期通道位置的差異，提供更全面的客觀統計參考。",
        },
      ],
      en: [
        {
          q: "Does a Z-Score below -1.5σ or -2.0σ guarantee a price rebound?",
          a: "No. Z-Score strictly measures how far the latest closing price sits below its trailing 2-year OLS trendline in standard deviations. If fundamentals deteriorate, a security can remain below trend or decline further. It is a statistical observation, not a trading signal.",
        },
        {
          q: "Why are R² and 14-day RSI shown alongside Z-Score?",
          a: "R² measures how closely historical prices adhered to the 2-year regression line, while 14-day Wilder RSI captures short-term price momentum. Viewing them together helps separate steady channel pullbacks from noisy or structurally broken trends.",
        },
      ],
    },
  },
  {
    slug: "hsi-oversold-stocks",
    query: { market: "HK", sortBy: "zScore", direction: "asc" },
    primaryMetric: "zScore",
    badge: { "zh-hk": "恒生指數成份股 · 港股", en: "HSI Constituents · HK" },
    shortTitle: {
      "zh-hk": "恒指成份股超賣排行榜",
      en: "HSI Oversold Stocks Ranking",
    },
    h1: {
      "zh-hk": "每日恒生指數成份股（港股）統計超賣排行榜",
      en: "Daily Hang Seng Index (HSI) Oversold Stocks Ranking",
    },
    seoTitlePrefix: {
      "zh-hk": "每日恒指成份股超賣排行（Z-Score & RSI）",
      en: "Daily HSI Oversold Stocks Ranking (Z-Score & RSI)",
    },
    summary: {
      "zh-hk":
        "專為香港投資者而設：每日收市後自動掃描全部恒生指數成份股及盈富基金（2800.HK），按 2 年對數回歸 Z-Score 排序並同步列出 14 日 RSI 與 52 週回撤幅度。",
      en: "Focused exclusively on Hong Kong equities: scans all Hang Seng Index (HSI) constituents and Tracker Fund (2800.HK) after daily market close, ranked by 2-year Z-Score alongside 14-day RSI and 52-week drawdown.",
    },
    metricLabel: { "zh-hk": "2年 Z-Score", en: "2Y Z-Score" },
    methodologyTitle: {
      "zh-hk": "恒指成份股每日定量掃描方法",
      en: "HSI Daily Quantitative Screening Methodology",
    },
    methodologyBody: {
      "zh-hk":
        "系統於每個交易日收市後讀取全部恒生指數成份股及主要港股 ETF 的日線收市價（港元 HK$ 計價），計算 2 年對數線性回歸 Z-Score、14 日 Wilder RSI、52 週高位回撤及與 200 天線距離，協助研究港股藍籌在歷史波動通道中的客觀位置。",
      en: "After each trading session, InvestLab processes HKD daily closing prices for all Hang Seng Index constituents and major HK ETFs, calculating 2-year log-linear Z-Score, 14-day Wilder RSI, 52-week drawdown, and distance from the 200-day simple moving average.",
    },
    tone: "emerald",
    staticFaqs: {
      "zh-hk": [
        {
          q: "本頁涵蓋多少隻恒生指數成份股與港股？",
          a: "本頁完整涵蓋全部恒生指數成份股及盈富基金（2800.HK）等代表性港股標的，每日收市後自動重算最新 Z-Score 與 RSI 排名。",
        },
        {
          q: "港股收息股或藍籌股在 Z-Score 偏低時應注意什麼？",
          a: "除觀察 Z-Score 與 14 日 RSI 外，港股藍籌亦常受除淨日、派息政策及宏觀利率影響。建議點擊各股進入 10 年回歸通道詳情頁，比對 2 年與 5 年通道的斜率變化。",
        },
      ],
      en: [
        {
          q: "How many Hong Kong stocks are tracked in this HSI ranking?",
          a: "This ranking covers all Hang Seng Index (HSI) constituents plus flagship Hong Kong ETFs such as Tracker Fund (2800.HK), updated daily after Hong Kong market close.",
        },
        {
          q: "What should researchers consider when reviewing low-Z-Score HK blue chips?",
          a: "Ex-dividend price adjustments, sector cycles, and multi-year trend slopes matter. Click any ticker to inspect its full 2-year vs. 5-year log-linear regression channel and historical mean-reversion statistics.",
        },
      ],
    },
  },
  {
    slug: "us-oversold-stocks",
    query: { market: "US", sortBy: "zScore", direction: "asc" },
    primaryMetric: "zScore",
    badge: { "zh-hk": "熱門美股 & ETF · US", en: "Major US Stocks & ETFs" },
    shortTitle: {
      "zh-hk": "美股 Z-Score 統計超賣榜",
      en: "US Oversold Stocks Ranking",
    },
    h1: {
      "zh-hk": "每日熱門美股及 ETF 統計超賣排行榜（Z-Score & RSI）",
      en: "Daily US Oversold Stocks & ETFs Ranking (Z-Score & RSI)",
    },
    seoTitlePrefix: {
      "zh-hk": "每日美股超賣排行榜（Z-Score & RSI）",
      en: "Daily US Oversold Stocks & ETFs (Z-Score & RSI)",
    },
    summary: {
      "zh-hk":
        "每日美股收市後更新：追蹤 S&P 500 權重科技股、納指龍頭及核心美股 ETF 的 2 年對數回歸 Z-Score、14 日 RSI 與美元／參考港元收市價。",
      en: "Updated daily after US market close: ranks major US large-cap equities and core ETFs by 2-year log-linear regression Z-Score and 14-day RSI, displaying USD $ prices with approximate HK$ reference conversions.",
    },
    metricLabel: { "zh-hk": "2年 Z-Score", en: "2Y Z-Score" },
    methodologyTitle: {
      "zh-hk": "美股與 ETF 均值回歸統計說明",
      en: "US Equities & ETFs Mean-Reversion Methodology",
    },
    methodologyBody: {
      "zh-hk":
        "本榜單篩選全部美股及美國上市 ETF（以 USD $ 計價並附 ≈ HK$ 參考換算），依 2 年對數回歸 Z-Score 由低至高排列。對數回歸特別適合具複利增長特性的美股指數與科技股，避免長線價格上升導致線性通道失真。",
      en: "This table filters our US-listed stocks and ETFs (quoted in USD $ with ≈ HK$ reference conversions) and sorts them from lowest to highest 2-year log-linear Z-Score. Log-linear regression naturally accounts for percentage compounding across multi-year US equity trends.",
    },
    tone: "emerald",
    staticFaqs: {
      "zh-hk": [
        {
          q: "美元收市價旁邊的「≈ HK$」參考金額是如何換算的？",
          a: "系統採用定期更新的美元兌港元參考匯率（來自 Yahoo Finance HKD=X），方便香港投資者直觀比較美股價格，實際換匯成本以券商或銀行報價為準。",
        },
        {
          q: "美股科技股波動較大，看 Z-Score 時可搭配哪項指標？",
          a: "可同時參考表格中的「1 年年化波幅」與「R² 趨勢擬合度」，了解該美股的歷史波動幅度與過去兩年的趨勢穩定性。",
        },
      ],
      en: [
        {
          q: "How is the approximate HK$ price calculated for US stocks?",
          a: "USD $ closing prices are converted using our regularly updated USD/HKD reference rate (sourced from Yahoo Finance HKD=X) for Hong Kong investors' convenience. Actual FX execution rates vary by broker.",
        },
        {
          q: "Which metrics complement Z-Score for higher-beta US stocks?",
          a: "Pair Z-Score with 1-year annualized volatility and R² trend fit shown in the table to contextualize both dispersion and multi-year trend consistency.",
        },
      ],
    },
  },
  {
    slug: "rsi-oversold-ranking",
    query: { market: "ALL", sortBy: "rsi14", direction: "asc" },
    primaryMetric: "rsi14",
    badge: { "zh-hk": "14日 Wilder RSI · 短期動能", en: "14-Day Wilder RSI · Momentum" },
    shortTitle: {
      "zh-hk": "14日 RSI 超賣排行榜",
      en: "Lowest 14-Day RSI Stocks",
    },
    h1: {
      "zh-hk": "每日港美股 14 日 RSI 最低排行榜（Wilder RSI 統計）",
      en: "Daily Lowest 14-Day RSI Stocks Ranking (HK & US)",
    },
    seoTitlePrefix: {
      "zh-hk": "每日港美股 14 日 RSI 超賣排行榜",
      en: "Daily 14-Day RSI Oversold Stocks Ranking (HK & US)",
    },
    summary: {
      "zh-hk":
        "採用標準 14 日威爾德相對強弱指數（Wilder RSI），每日收市自動排列港美股 RSI 數值最低的標的，快速識別短期動能處於 30 以下統計超賣區間的股票。",
      en: "Computes the standard 14-day Wilder Relative Strength Index (RSI) across all 144 HK & US tickers daily, ranking the lowest short-term momentum readings (including tickers below the classic 30 threshold).",
    },
    metricLabel: { "zh-hk": "14日 RSI", en: "14D RSI" },
    methodologyTitle: {
      "zh-hk": "14 日 Wilder RSI 計算公式與解讀",
      en: "14-Day Wilder RSI Formula & Statistical Context",
    },
    methodologyBody: {
      "zh-hk":
        "本榜單嚴格採用 J. Welles Wilder 原版平滑移動平均演算法計算 14 日 RSI（數值介乎 0 至 100）。技術分析文獻通常將 RSI ≤ 30 視為短期統計超賣區、RSI ≥ 70 視為短期統計超買區。然而在強勢下跌趨勢中，RSI 可持續徘徊於低位，建議結合 200 天均線與 2 年回歸通道作多維度觀察。",
      en: "Calculated using J. Welles Wilder's canonical smoothed moving average over 14 trading days (scale 0–100). Traditional technical literature treats readings ≤ 30 as short-term statistically oversold and ≥ 70 as overbought. Because RSI can stay depressed during persistent downtrends, always view it alongside longer-horizon indicators like the 200-day SMA and 2-year regression channel.",
    },
    tone: "blue",
    staticFaqs: {
      "zh-hk": [
        {
          q: "Wilder RSI 與簡單平均 RSI 有什麼分別？",
          a: "Wilder RSI 在第 14 個交易日後採用平滑遞歸公式（前一日平均值 × 13 ＋ 當日變動）÷ 14，與 TradingView、Bloomberg 及主流看盤軟件的預設 RSI(14) 定義完全一致。",
        },
        {
          q: "RSI 低於 30 是否代表短期必升？",
          a: "不是。RSI 衡量的是過去 14 個交易日升跌幅度的相對強弱，僅反映近期下跌動能較強，不構成買賣建議或未來走勢保證。",
        },
      ],
      en: [
        {
          q: "Does this match standard TradingView / Bloomberg RSI(14)?",
          a: "Yes. We use Wilder's exact smoothed moving average method—(prevAvg × 13 + current) / 14—matching institutional charting platforms.",
        },
        {
          q: "Is an RSI below 30 a buy signal?",
          a: "No. An RSI below 30 simply quantifies strong recent downward price momentum over the past 14 sessions. It is strictly an objective statistical metric and not investment advice.",
        },
      ],
    },
  },
  {
    slug: "52-week-drawdown-ranking",
    query: { market: "ALL", sortBy: "drawdown52wPct", direction: "asc" },
    primaryMetric: "drawdown52wPct",
    badge: { "zh-hk": "52週高位回撤 · Drawdown", en: "52-Week High Drawdown" },
    shortTitle: {
      "zh-hk": "52週高位回撤排行榜",
      en: "Largest 52-Week Drawdown Stocks",
    },
    h1: {
      "zh-hk": "每日港美股 52 週高位回撤幅度排行榜",
      en: "Daily Largest 52-Week Drawdown Stocks Ranking (HK & US)",
    },
    seoTitlePrefix: {
      "zh-hk": "每日港美股 52 週高位回撤排行榜",
      en: "Daily 52-Week Drawdown Ranking (HK & US Stocks)",
    },
    summary: {
      "zh-hk":
        "統計全部港美股最新收市價相比過去 52 週（252 個交易日）最高收市價的回撤百分比，由跌幅最深至最淺排序，客觀檢視處於 52 週低位區間的標的。",
      en: "Ranks all 144 HK & US tickers by percentage decline from their trailing 52-week (252 trading day) closing high, highlighting equities trading furthest below annual peaks.",
    },
    metricLabel: { "zh-hk": "52週回撤", en: "52W Drawdown" },
    methodologyTitle: {
      "zh-hk": "52 週高位回撤（Drawdown）計算方式",
      en: "How 52-Week Drawdown Is Computed",
    },
    methodologyBody: {
      "zh-hk":
        "52 週回撤公式為：（最新收市價 − 過去 252 個交易日最高收市價）÷ 過去 252 個交易日最高收市價 × 100%，數值恆 ≤ 0%。回撤越大代表股價距離近一年高點越遠，但需分辨屬於整體市場調整、高波幅自然回調，抑或個別公司基本面轉弱。",
      en: "52-week drawdown is calculated as ((Latest Close − 252-Day Closing High) / 252-Day Closing High) × 100%, always ≤ 0%. Larger drawdowns reflect deeper pullbacks from annual highs, which may stem from broad market corrections, high inherent volatility, or company-specific headwinds.",
    },
    tone: "amber",
    staticFaqs: {
      "zh-hk": [
        {
          q: "52 週回撤是以收市價還是盤中最高價計算？",
          a: "本系統統一採用過去 252 個交易日的每日收市價（Daily Close）計算 52 週最高與最低價，能過濾極端盤中瞬時影線，令跨市場比較更一致。",
        },
        {
          q: "回撤超過 -30% 的股票是否就屬於便宜？",
          a: "價格回撤幅度本身不代表估值平貴。統計回撤只反映歷史價格變化，研究時需同時核對盈利前景、估值倍數及長期趨勢斜率。",
        },
      ],
      en: [
        {
          q: "Is 52-week drawdown based on closing prices or intraday highs?",
          a: "We use daily closing prices across the trailing 252 trading sessions to keep calculations consistent and avoid distortion from brief intraday spikes.",
        },
        {
          q: "Does a deep 52-week drawdown mean a stock is undervalued?",
          a: "Not necessarily. Drawdown measures historical price decline only, not intrinsic valuation. Always combine statistical screens with fundamental research.",
        },
      ],
    },
  },
  {
    slug: "below-200-day-ma-ranking",
    query: { market: "ALL", sortBy: "distFromMa200Pct", direction: "asc" },
    primaryMetric: "distFromMa200Pct",
    badge: { "zh-hk": "200天牛熊線 · 乖離率", en: "200-Day SMA · Distance" },
    shortTitle: {
      "zh-hk": "低於 200 天均線排行榜",
      en: "Furthest Below 200-Day Moving Average",
    },
    h1: {
      "zh-hk": "每日港美股低於 200 天均線（牛熊線）乖離率排行榜",
      en: "Daily Stocks Furthest Below 200-Day Moving Average (HK & US)",
    },
    seoTitlePrefix: {
      "zh-hk": "每日低於 200 天線港美股排行榜（乖離率）",
      en: "Daily Stocks Below 200-Day Moving Average Ranking",
    },
    summary: {
      "zh-hk":
        "計算全部港美股最新收市價與 200 日簡單移動平均線（200D SMA，俗稱牛熊分界線）的百分比距離（乖離率），每日自動排列低於 200 天線幅度最深的標的。",
      en: "Measures each stock's percentage distance from its 200-day Simple Moving Average (200D SMA), ranked daily from furthest below to furthest above this widely tracked long-term benchmark.",
    },
    metricLabel: { "zh-hk": "距 200天線", en: "vs 200D MA" },
    methodologyTitle: {
      "zh-hk": "200 天移動平均線（200D SMA）乖離率定義",
      en: "200-Day Moving Average Distance Methodology",
    },
    methodologyBody: {
      "zh-hk":
        "200 日簡單移動平均線（200D SMA）是機構及量化研究常用的長線趨勢基準。乖離率計算公式為：（最新收市價 − 200D SMA）÷ 200D SMA × 100%。負值代表收市價低於 200 天均線，正值則代表高於均線。",
      en: "The 200-day Simple Moving Average (200D SMA) is a classic long-term trend benchmark. Distance is computed as ((Latest Close − 200D SMA) / 200D SMA) × 100%. Negative readings indicate prices trading below the 200-day average; positive readings indicate prices above it.",
    },
    tone: "amber",
    staticFaqs: {
      "zh-hk": [
        {
          q: "為什麼 200 天均線常被稱為「牛熊分界線」？",
          a: "因為 200 個交易日大約涵蓋近一年的市場成交週期，價格位於 200 天均線之上或之下，常被用作觀察中長線價格動能方向的客觀分界基準。",
        },
        {
          q: "負乖離率越大代表什麼？",
          a: "負乖離率越大代表最新收市價低於過去 200 日平均收市價的百分比越多，可能反映顯著下行趨勢或短期急跌，僅供客觀統計參考。",
        },
      ],
      en: [
        {
          q: "Why is the 200-day moving average widely monitored?",
          a: "Covering roughly 10 months of trading sessions, the 200-day SMA smooths out short-term noise and serves as a standard quantitative reference for long-term price direction.",
        },
        {
          q: "What does a large negative distance from the 200D MA indicate?",
          a: "It shows the latest closing price sits substantially below its trailing 200-session average—either due to a prolonged downtrend or a sharp selloff. It is a descriptive metric, not a buy signal.",
        },
      ],
    },
  },
  {
    slug: "strongest-uptrend-r2-ranking",
    query: {
      market: "ALL",
      sortBy: "rSquared",
      direction: "desc",
      positiveSlopeOnly: true,
    },
    primaryMetric: "rSquared",
    badge: { "zh-hk": "高 R² 穩定上升趨勢", en: "High R² Uptrend Consistency" },
    shortTitle: {
      "zh-hk": "最強穩定上升趨勢榜 (R²)",
      en: "Strongest Uptrend Consistency (R²)",
    },
    h1: {
      "zh-hk": "每日港美股最強穩定上升趨勢排行榜（最高 R² 擬合度）",
      en: "Daily Strongest Uptrend Consistency Ranking (Highest R², Positive Slope)",
    },
    seoTitlePrefix: {
      "zh-hk": "每日最強穩定上升趨勢港美股（最高 R² 排行）",
      en: "Daily Strongest Uptrend Stocks by R² Consistency",
    },
    summary: {
      "zh-hk":
        "篩選 2 年對數回歸年化斜率為正（> 0%）的港美股，並按趨勢擬合優度 R² 由高至低排序，找出過去兩年走勢最貼合穩定上升通道的標的。",
      en: "Filters for HK & US tickers with a positive 2-year annualized log-regression slope (> 0%) and ranks them by highest R² goodness-of-fit to highlight the smoothest historical uptrend channels.",
    },
    metricLabel: { "zh-hk": "2年 R²", en: "2Y R²" },
    methodologyTitle: {
      "zh-hk": "為何同時使用「正斜率」與「最高 R²」？",
      en: "Why Filter by Positive Slope + Highest R²?",
    },
    methodologyBody: {
      "zh-hk":
        "決定係數 R²（介乎 0 至 1）衡量歷史收市價貼合回歸直線的程度：越接近 1 代表走勢越平穩、雜訊越低。由於持續穩定下跌的股票亦可能擁有高 R²，本榜單預先過濾「2 年年化斜率 > 0%」的標的，專注統計歷史上升通道一致性最高的股票與 ETF。",
      en: "The coefficient of determination R² (0 to 1) measures how tightly historical closing prices hug the regression trendline—higher values mean less noise and greater trend consistency. Because a steady downtrend can also produce a high R², this ranking filters strictly for positive 2-year annualized slopes (> 0%).",
    },
    tone: "indigo",
    staticFaqs: {
      "zh-hk": [
        {
          q: "R² 超過 0.80 代表什麼統計意義？",
          a: "代表該標的過去 2 年對數收市價超過 80% 的變異可由單一線性時間趨勢解釋，歷史走勢相對平滑穩定。不過歷史趨勢並不保證未來延續。",
        },
        {
          q: "為什麼高 R² 股票也可能出現較低的 Z-Score？",
          a: "即使過去兩年整體呈現穩定上升通道（高 R²、正斜率），短期回調仍可能令股價暫時落於通道下軌（負 Z-Score），這正是許多量化研究者同時檢視 R² 與 Z-Score 的原因。",
        },
      ],
      en: [
        {
          q: "What does an R² above 0.80 mean statistically?",
          a: "It means over 80% of the variance in log closing prices over the past 2 years is explained by a steady exponential trendline. Past trend consistency does not guarantee future performance.",
        },
        {
          q: "Can a high-R² uptrend stock still have a negative Z-Score?",
          a: "Yes. A stock in a smooth multi-year uptrend can experience a short-term pullback below its regression median, producing a negative Z-Score while retaining a high R².",
        },
      ],
    },
  },
  {
    slug: "lowest-volatility-stocks",
    query: { market: "ALL", sortBy: "volatility1yPct", direction: "asc" },
    primaryMetric: "volatility1yPct",
    badge: { "zh-hk": "低波幅防禦統計 · Volatility", en: "Low Volatility · 1Y Annualized" },
    shortTitle: {
      "zh-hk": "最低波幅穩健股排行榜",
      en: "Lowest 1-Year Volatility Stocks",
    },
    h1: {
      "zh-hk": "每日港美股最低波幅排行榜（1 年年化歷史波幅）",
      en: "Daily Lowest Volatility HK & US Stocks Ranking (1-Year Annualized)",
    },
    seoTitlePrefix: {
      "zh-hk": "每日最低波幅港美股排行榜（1年年化波幅）",
      en: "Daily Lowest Volatility Stocks Ranking (HK & US)",
    },
    summary: {
      "zh-hk":
        "根據過去 1 年（252 個交易日）每日對數回報的樣本標準差計算年化歷史波幅，由低至高排序，客觀追蹤港美股中價格波動最平穩的防守型標的與寬基 ETF。",
      en: "Computes 1-year (252-day) annualized historical volatility from daily log returns across all 144 HK & US tickers, ranked from lowest to highest to highlight statistically calmer equities and broad ETFs.",
    },
    metricLabel: { "zh-hk": "1年年化波幅", en: "1Y Volatility" },
    methodologyTitle: {
      "zh-hk": "1 年年化歷史波幅計算公式",
      en: "1-Year Annualized Historical Volatility Formula",
    },
    methodologyBody: {
      "zh-hk":
        "本榜單先計算每隻股票過去 252 個交易日的每日對數回報 r_t = ln(P_t / P_{t-1})，求取樣本標準差 σ_daily 後乘以 √252 × 100% 得出年化波幅百分比。波幅越低代表過去一年每日價格上落幅度越溫和，但低波幅並不代表沒有下跌風險。",
      en: "We compute daily log returns r_t = ln(P_t / P_{t-1}) over the trailing 252 trading days, take the sample standard deviation σ_daily, and annualize via σ_daily × √252 × 100%. Lower values indicate milder historical daily price swings, though low volatility does not eliminate downside risk.",
    },
    tone: "blue",
    staticFaqs: {
      "zh-hk": [
        {
          q: "年化歷史波幅（Historical Volatility）與期權引申波幅（IV）有何分別？",
          a: "歷史波幅是由過去真實收市價計算得出的已實現波動（Realized Volatility）；期權引申波幅（IV）則是市場對未來波動幅度的定價預期。兩者可互相對照參考。",
        },
        {
          q: "一般寬基 ETF 或公用股的年化波幅大約是多少？",
          a: "在平穩市況下，寬基指數 ETF（如 S&P 500 或部分防守型公用／電訊藍籌）的 1 年年化波幅常見於 12% 至 22% 左右；高增長科技股則常達 35% 至 60% 以上。",
        },
      ],
      en: [
        {
          q: "How does historical volatility differ from option implied volatility (IV)?",
          a: "Historical (realized) volatility measures actual past daily price dispersion, whereas implied volatility (IV) reflects the options market's forward-looking pricing of expected movement.",
        },
        {
          q: "What is a typical 1-year annualized volatility range?",
          a: "In calmer regimes, broad index ETFs and defensive blue chips often register 12%–22% annualized volatility, while high-beta growth stocks frequently exceed 35%–60%.",
        },
      ],
    },
  },
];

export function getRankingBySlug(slug: string): RankingDefinition | undefined {
  return stockRankings.find((r) => r.slug === slug);
}

export function formatPrimaryMetricValue(
  row: ScreenerRow,
  metric: RankingMetricKey
): string {
  const val = row[metric];
  if (val === null || !Number.isFinite(val)) return "—";
  switch (metric) {
    case "zScore":
    case "zScore5y":
      return `${val > 0 ? "+" : ""}${val.toFixed(2)}σ`;
    case "rsi14":
      return val.toFixed(1);
    case "drawdown52wPct":
    case "distFromMa200Pct":
    case "annualizedSlopePct":
    case "return1yPct":
      return `${val > 0 ? "+" : ""}${val.toFixed(1)}%`;
    case "rSquared":
      return val.toFixed(3);
    case "volatility1yPct":
      return `${val.toFixed(1)}%`;
    default:
      return String(val);
  }
}
