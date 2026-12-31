import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, TrendingUp } from "lucide-react";
import { Locale } from "@/config/site";

export type ToolResourceKey =
  | "options-profit-calculator"
  | "dividend-fire-calculator"
  | "black-scholes-greeks"
  | "regression-channel"
  | "position-sizing-calculator"
  | "compound-interest-calculator"
  | "expected-move-calculator";

interface ResourceLinkItem {
  /** Locale-relative path with trailing slash, e.g. "/compare/covered-call-calculator/" */
  href: string;
  label: { "zh-hk": string; en: string };
  note: { "zh-hk": string; en: string };
}

interface ToolResourceMap {
  calculators: ResourceLinkItem[];
  rankings: ResourceLinkItem[];
  guides: ResourceLinkItem[];
}

const TOOL_RESOURCES: Record<ToolResourceKey, ToolResourceMap> = {
  "options-profit-calculator": {
    calculators: [
      {
        href: "/compare/covered-call-calculator/",
        label: {
          "zh-hk": "Covered Call 美股收租計算機",
          en: "Covered Call Yield & Payoff Calculator",
        },
        note: {
          "zh-hk": "試算持股備兌認購年化回報與被行權機率",
          en: "Model annualized yield, breakeven & Prob. ITM",
        },
      },
      {
        href: "/compare/wheel-strategy-calculator/",
        label: {
          "zh-hk": "Wheel 策略 / Cash-Secured Put 計算機",
          en: "Wheel Strategy & Cash-Secured Put",
        },
        note: {
          "zh-hk": "精算擔保資金、折讓接貨成本與接貨機率",
          en: "Compute CSP collateral, discounted basis & odds",
        },
      },
      {
        href: "/compare/bull-call-spread-calculator/",
        label: {
          "zh-hk": "Bull Call Spread 牛市認購價差",
          en: "Bull Call Spread Calculator",
        },
        note: {
          "zh-hk": "比較淨支出成本、封頂盈利與資金回報率",
          en: "Evaluate net debit, max profit & ROC",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/us-oversold-stocks/",
        label: {
          "zh-hk": "每日美股 Z-Score 統計超賣榜",
          en: "Daily US Oversold Stocks Ranking",
        },
        note: {
          "zh-hk": "追蹤美股大盤及權重股 2 年回歸通道偏離",
          en: "Track 2-year log-regression Z-Scores across US stocks",
        },
      },
      {
        href: "/rankings/lowest-volatility-stocks/",
        label: {
          "zh-hk": "最低 1 年年化波幅排行榜",
          en: "Lowest 1-Year Volatility Stocks",
        },
        note: {
          "zh-hk": "對照港美股已實現歷史波幅與防守標的",
          en: "Compare realized 1-year annualized volatility",
        },
      },
      {
        href: "/screener/",
        label: {
          "zh-hk": "199 隻港美股互動量化篩選器",
          en: "199-Ticker Interactive Quant Screener",
        },
        note: {
          "zh-hk": "自訂排序 Z-Score、RSI、52 週回撤與波幅",
          en: "Sort by Z-Score, 14D RSI, drawdown & volatility",
        },
      },
    ],
    guides: [
      {
        href: "/guides/covered-call-and-wheel-strategy/",
        label: {
          "zh-hk": "Covered Call 與 Wheel 策略實戰指南",
          en: "Covered Call & Options Wheel Guide",
        },
        note: {
          "zh-hk": "詳解年化收益率公式與行使價統計挑選",
          en: "Annualized yield math & strike selection basics",
        },
      },
      {
        href: "/guides/bull-call-spread-risk-management/",
        label: {
          "zh-hk": "牛市認購價差策略與風控指南",
          en: "Bull Call Spread & Risk Management",
        },
        note: {
          "zh-hk": "剖析垂直價差盈虧公式與到期釘倉風險",
          en: "Vertical spread math, Theta offset & pin risk",
        },
      },
      {
        href: "/guides/expected-move-earnings-options-guide/",
        label: {
          "zh-hk": "期權預期波動區間與業績期指南",
          en: "Expected Move & Earnings Options Guide",
        },
        note: {
          "zh-hk": "理解 1σ / 2σ 統計區間與業績後 IV Crush",
          en: "1σ/2σ implied ranges & post-earnings IV crush",
        },
      },
    ],
  },

  "dividend-fire-calculator": {
    calculators: [
      {
        href: "/compare/us-dividend-withholding-tax-calculator/",
        label: {
          "zh-hk": "美股 30% vs 愛爾蘭 ETF 15% 稅率對比",
          en: "US 30% vs. 15% Irish UCITS Tax",
        },
        note: {
          "zh-hk": "量化 10–30 年累計股息預扣稅與實收差距",
          en: "Compare multi-decade dividend tax drag & net income",
        },
      },
      {
        href: "/compare/hk-dividend-passive-income-calculator/",
        label: {
          "zh-hk": "港股收息股每月被動收入計算機",
          en: "HK Dividend & Passive Income Calculator",
        },
        note: {
          "zh-hk": "比較港股本地藍籌 0% 與中資 H 股 10% 稅",
          en: "Compare 0% HK blue chips vs. 10% H-share tax",
        },
      },
      {
        href: "/compare/drip-dividend-compounding-calculator/",
        label: {
          "zh-hk": "DRIP 股息再投資複利計算機",
          en: "DRIP Dividend Reinvestment Calculator",
        },
        note: {
          "zh-hk": "一鍵開關 DRIP 對比滾雪球與成本殖利率",
          en: "Toggle DRIP to model snowball & Yield on Cost",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/hsi-oversold-stocks/",
        label: {
          "zh-hk": "每日恒生指數成份股超賣排行",
          en: "Daily HSI Oversold Stocks Ranking",
        },
        note: {
          "zh-hk": "追蹤全部恒指藍籌 2 年回歸 Z-Score 與 RSI",
          en: "Screen all Hang Seng constituents by Z-Score & RSI",
        },
      },
      {
        href: "/rankings/lowest-volatility-stocks/",
        label: {
          "zh-hk": "最低 1 年波幅穩健股排行榜",
          en: "Lowest 1-Year Volatility Stocks",
        },
        note: {
          "zh-hk": "篩選港美股價格波動較平穩的防守型標的",
          en: "Track historically calmer equities & broad ETFs",
        },
      },
      {
        href: "/rankings/52-week-drawdown-ranking/",
        label: {
          "zh-hk": "每日 52 週高位回撤排行榜",
          en: "Largest 52-Week Drawdown Ranking",
        },
        note: {
          "zh-hk": "檢視港美股距離過去 52 週高點的回調幅度",
          en: "Review trailing 52-week pullbacks across 199 tickers",
        },
      },
    ],
    guides: [
      {
        href: "/guides/hk-us-dividend-withholding-tax-drip/",
        label: {
          "zh-hk": "香港投資者股息預扣稅與 DRIP 指南",
          en: "Dividend Withholding Tax & DRIP Guide",
        },
        note: {
          "zh-hk": "一次釐清 0% / 10% / 15% / 30% 稅率差異",
          en: "Break down 0%, 10%, 15% & 30% tax tiers",
        },
      },
      {
        href: "/guides/yield-on-cost-and-fire-4-percent-rule/",
        label: {
          "zh-hk": "成本殖利率（YoC）與 FIRE 4% 法則",
          en: "Yield on Cost & the FIRE 4% Rule",
        },
        note: {
          "zh-hk": "詳解 25 倍年開支目標與回報次序風險",
          en: "25× annual expenses math & sequence risk",
        },
      },
      {
        href: "/guides/compound-interest-inflation-real-return/",
        label: {
          "zh-hk": "複利與通脹實質回報指南",
          en: "Compound Interest & Real Return Guide",
        },
        note: {
          "zh-hk": "以費雪方程式折算退休資產的今日購買力",
          en: "Fisher Equation & inflation-adjusted wealth",
        },
      },
    ],
  },

  "black-scholes-greeks": {
    calculators: [
      {
        href: "/compare/option-theta-decay-calculator/",
        label: {
          "zh-hk": "期權 Theta 時間值損耗計算機",
          en: "Option Theta Decay Calculator",
        },
        note: {
          "zh-hk": "視覺化最後 30–45 天每日時間值加速衰減",
          en: "Plot daily time-value erosion into expiration",
        },
      },
      {
        href: "/compare/leaps-option-pricing-calculator/",
        label: {
          "zh-hk": "美股 LEAPS 長天期期權定價",
          en: "LEAPS Option Pricing Calculator",
        },
        note: {
          "zh-hk": "精算 1–2 年期合約的 Delta、Vega 與 Rho",
          en: "Price 180–730 DTE contracts with Rho & yield",
        },
      },
      {
        href: "/compare/options-probability-itm-calculator/",
        label: {
          "zh-hk": "期權價內機會率 (Prob. ITM) 計算機",
          en: "Options Prob. ITM & PoP Calculator",
        },
        note: {
          "zh-hk": "以 Black-Scholes N(d₂) 區分 Delta 與價內機率",
          en: "Compute N(d₂) assignment odds & breakeven PoP",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/us-oversold-stocks/",
        label: {
          "zh-hk": "每日美股 Z-Score 統計超賣榜",
          en: "Daily US Oversold Stocks Ranking",
        },
        note: {
          "zh-hk": "觀察熱門美股相對於 2 年回歸通道的位置",
          en: "Inspect 2-year trend deviations for US equities",
        },
      },
      {
        href: "/rankings/lowest-volatility-stocks/",
        label: {
          "zh-hk": "每日最低 1 年年化歷史波幅榜",
          en: "Lowest 1-Year Volatility Stocks",
        },
        note: {
          "zh-hk": "將已實現歷史波幅（HV）與期權 IV 互相參照",
          en: "Benchmark realized HV against option IV",
        },
      },
      {
        href: "/rankings/rsi-oversold-ranking/",
        label: {
          "zh-hk": "14 日 Wilder RSI 超賣排行榜",
          en: "Daily Lowest 14-Day RSI Stocks",
        },
        note: {
          "zh-hk": "追蹤短期動能處於低位的港美股標的",
          en: "Monitor short-term momentum extremes daily",
        },
      },
    ],
    guides: [
      {
        href: "/guides/option-greeks-delta-theta-prob-itm/",
        label: {
          "zh-hk": "期權希臘字母與價內機會率詳解",
          en: "Option Greeks & Probability ITM Guide",
        },
        note: {
          "zh-hk": "白話拆解五大希臘字母及 N(d₁) vs N(d₂)",
          en: "Plain-English guide to Greeks & N(d₂) math",
        },
      },
      {
        href: "/guides/black-scholes-implied-volatility-guide/",
        label: {
          "zh-hk": "引申波幅（IV）與 Black-Scholes 解析",
          en: "Implied Volatility & Black-Scholes Guide",
        },
        note: {
          "zh-hk": "釐清 IV vs HV、Vega 敏感度與波幅偏斜",
          en: "IV vs. HV, Vega sensitivity & volatility skew",
        },
      },
      {
        href: "/guides/expected-move-earnings-options-guide/",
        label: {
          "zh-hk": "期權預期波動區間與業績期指南",
          en: "Expected Move & Earnings Options Guide",
        },
        note: {
          "zh-hk": "結合 IV 公式與 ATM Straddle 評估波動區間",
          en: "Combine IV math & ATM Straddle benchmarks",
        },
      },
    ],
  },

  "regression-channel": {
    calculators: [
      {
        href: "/compare/spy-qqq-regression-channel/",
        label: {
          "zh-hk": "SPY / QQQ 10 年線性回歸通道",
          en: "SPY & QQQ 10-Year Regression Channel",
        },
        note: {
          "zh-hk": "即時檢視美股大盤 ETF 百分位與自訂起始日",
          en: "Live 10% decile bands & custom anchor dates",
        },
      },
      {
        href: "/compare/stock-average-down-calculator/",
        label: {
          "zh-hk": "股票溝貨與目標均價反推計算機",
          en: "Stock Average Down Calculator",
        },
        note: {
          "zh-hk": "精算分批建倉成本與拉低均價所需股數",
          en: "Solve exact tranche shares & blended basis",
        },
      },
      {
        href: "/compare/position-size-kelly-calculator/",
        label: {
          "zh-hk": "2% 止蝕倉位與凱利公式計算機",
          en: "Position Size (2% Rule) & Kelly",
        },
        note: {
          "zh-hk": "依帳戶風險預算客觀計算單筆最大股數",
          en: "Size positions objectively by stop-loss risk",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/oversold-zscore-stocks/",
        label: {
          "zh-hk": "港美股 Z-Score 統計超賣榜",
          en: "Oversold Z-Score Stocks (HK & US)",
        },
        note: {
          "zh-hk": "每日自動按 2 年對數回歸 Z-Score 由低至高排序",
          en: "All 199 HK & US tickers ranked by 2Y Z-Score",
        },
      },
      {
        href: "/rankings/strongest-uptrend-r2-ranking/",
        label: {
          "zh-hk": "最強穩定上升趨勢榜（最高 R²）",
          en: "Strongest Uptrend Consistency (R²)",
        },
        note: {
          "zh-hk": "篩選正斜率且趨勢擬合度最高的港美股標的",
          en: "Positive-slope channels ranked by highest R²",
        },
      },
      {
        href: "/screener/",
        label: {
          "zh-hk": "199 隻港美股互動量化篩選器",
          en: "199-Ticker Interactive Quant Screener",
        },
        note: {
          "zh-hk": "多指標對比 Z-Score、R²、200 天線與波幅",
          en: "Filter & sort across all quantitative metrics",
        },
      },
    ],
    guides: [
      {
        href: "/guides/linear-regression-channel-mean-reversion/",
        label: {
          "zh-hk": "線性回歸通道與 Z-Score 完全指南",
          en: "Linear Regression Channel & Z-Score Guide",
        },
        note: {
          "zh-hk": "講解 OLS 對數回歸、每 10% 機率帶與 R²",
          en: "OLS log-linear math, deciles & trend R²",
        },
      },
      {
        href: "/guides/hang-seng-index-mean-reversion-guide/",
        label: {
          "zh-hk": "恒生指數成份股均值回歸教學",
          en: "Hang Seng Index Mean Reversion Guide",
        },
        note: {
          "zh-hk": "示範用 2 年對數通道橫向比較港股藍籌",
          en: "Three-step framework for HK blue-chip Z-Scores",
        },
      },
      {
        href: "/guides/average-down-vs-stop-loss-discipline/",
        label: {
          "zh-hk": "股票分批溝貨 vs 止蝕紀律指南",
          en: "Averaging Down vs. Stop-Loss Discipline",
        },
        note: {
          "zh-hk": "理解不對稱虧損數學與加倉前風控檢核",
          en: "Asymmetric drawdown math & 3-point risk check",
        },
      },
    ],
  },

  "position-sizing-calculator": {
    calculators: [
      {
        href: "/compare/stock-average-down-calculator/",
        label: {
          "zh-hk": "股票溝貨與平均買入價計算機",
          en: "Stock Average Down Calculator",
        },
        note: {
          "zh-hk": "多批買入成本試算並反推目標均價股數",
          en: "Multi-tranche cost basis & target price solver",
        },
      },
      {
        href: "/compare/position-size-kelly-calculator/",
        label: {
          "zh-hk": "2% 止蝕倉位 & Half-Kelly 計算機",
          en: "Position Size (2% Rule) & Kelly",
        },
        note: {
          "zh-hk": "依止蝕距離與勝率盈虧比嚴控單筆注碼",
          en: "Compute max shares, R:R & Half-Kelly sizing",
        },
      },
      {
        href: "/compare/long-call-put-profit-calculator/",
        label: {
          "zh-hk": "Long Call / Put 期權損益計算機",
          en: "Long Call & Put Profit Calculator",
        },
        note: {
          "zh-hk": "評估期權買方最大虧損上限與打和股價",
          en: "Check max premium risk & expiration breakeven",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/52-week-drawdown-ranking/",
        label: {
          "zh-hk": "每日 52 週高位回撤排行榜",
          en: "Largest 52-Week Drawdown Ranking",
        },
        note: {
          "zh-hk": "客觀統計港美股自 52 週高點的回撤幅度",
          en: "Track deepest trailing 52-week pullbacks",
        },
      },
      {
        href: "/rankings/below-200-day-ma-ranking/",
        label: {
          "zh-hk": "低於 200 天均線乖離率排行榜",
          en: "Furthest Below 200-Day Moving Average",
        },
        note: {
          "zh-hk": "觀察個股收市價相對 200D SMA 的乖離程度",
          en: "Measure percentage distance vs. 200D SMA",
        },
      },
      {
        href: "/rankings/oversold-zscore-stocks/",
        label: {
          "zh-hk": "港美股 Z-Score 統計超賣榜",
          en: "Oversold Z-Score Stocks (HK & US)",
        },
        note: {
          "zh-hk": "對照 2 年回歸通道偏離與 1 年歷史波幅",
          en: "Compare 2Y Z-Score alongside 1Y volatility",
        },
      },
    ],
    guides: [
      {
        href: "/guides/position-sizing-2-percent-kelly-rule/",
        label: {
          "zh-hk": "2% 止蝕倉位法則與 Half-Kelly 教學",
          en: "2% Position Sizing Rule & Half-Kelly",
        },
        note: {
          "zh-hk": "先定止蝕再定股數的機構資金管理數學",
          en: "Core stop-loss sizing & fractional Kelly math",
        },
      },
      {
        href: "/guides/average-down-vs-stop-loss-discipline/",
        label: {
          "zh-hk": "分批溝貨 vs 止蝕紀律：避免重倉陷阱",
          en: "Averaging Down vs. Stop-Loss Discipline",
        },
        note: {
          "zh-hk": "拆解虧損回本不對稱性與預先倉位上限",
          en: "Why a 50% drop needs +100% & how to cap weight",
        },
      },
      {
        href: "/guides/linear-regression-channel-mean-reversion/",
        label: {
          "zh-hk": "線性回歸通道與 Z-Score 均值回歸指南",
          en: "Linear Regression Channel & Z-Score Guide",
        },
        note: {
          "zh-hk": "配合客觀趨勢通道與 R² 評估回調背景",
          en: "Pair position sizing with OLS channel context",
        },
      },
    ],
  },

  "compound-interest-calculator": {
    calculators: [
      {
        href: "/compare/sp500-dca-compound-calculator/",
        label: {
          "zh-hk": "S&P 500 定期定額（DCA）複利計算機",
          en: "S&P 500 DCA & Compound Calculator",
        },
        note: {
          "zh-hk": "模擬每週／每月定投 20–30 年資產增長",
          en: "Project weekly or monthly index DCA compounding",
        },
      },
      {
        href: "/compare/inflation-adjusted-investment-calculator/",
        label: {
          "zh-hk": "通脹調整複利與今日購買力計算機",
          en: "Inflation-Adjusted Compound Calculator",
        },
        note: {
          "zh-hk": "雙曲線對比帳面終值與扣除通脹實質幣值",
          en: "Compare nominal future balance vs. real dollars",
        },
      },
      {
        href: "/compare/drip-dividend-compounding-calculator/",
        label: {
          "zh-hk": "DRIP 股息再投資滾雪球計算機",
          en: "DRIP Dividend Reinvestment Calculator",
        },
        note: {
          "zh-hk": "計入預扣稅與股息再投資的長線複利效果",
          en: "Model after-tax dividend reinvestment growth",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/strongest-uptrend-r2-ranking/",
        label: {
          "zh-hk": "最強穩定上升趨勢榜（最高 R²）",
          en: "Strongest Uptrend Consistency (R²)",
        },
        note: {
          "zh-hk": "追蹤過去 2 年走勢最貼合正斜率通道的標的",
          en: "Inspect smoothest historical uptrend channels",
        },
      },
      {
        href: "/rankings/lowest-volatility-stocks/",
        label: {
          "zh-hk": "最低 1 年波幅穩健股排行榜",
          en: "Lowest 1-Year Volatility Stocks",
        },
        note: {
          "zh-hk": "對比寬基 ETF 與低波幅標的之歷史波幅",
          en: "Compare 1-year realized volatility across ETFs",
        },
      },
      {
        href: "/screener/",
        label: {
          "zh-hk": "199 隻港美股互動量化篩選器",
          en: "199-Ticker Interactive Quant Screener",
        },
        note: {
          "zh-hk": "即時查閱港美股 1 年回報、年化斜率與 R²",
          en: "Explore 1Y returns, trend slopes & R² daily",
        },
      },
    ],
    guides: [
      {
        href: "/guides/compound-interest-inflation-real-return/",
        label: {
          "zh-hk": "複利與通脹實質回報指南",
          en: "Compound Interest & Real Return Guide",
        },
        note: {
          "zh-hk": "以費雪方程式與 25 年實算看清今日購買力",
          en: "Fisher Equation & 25-year purchasing power math",
        },
      },
      {
        href: "/guides/yield-on-cost-and-fire-4-percent-rule/",
        label: {
          "zh-hk": "成本殖利率（YoC）與 FIRE 4% 法則",
          en: "Yield on Cost & the FIRE 4% Rule",
        },
        note: {
          "zh-hk": "了解 4% 安全提款率與 3.5% 保守壓力測試",
          en: "4% withdrawal rule, 25× target & stress tests",
        },
      },
      {
        href: "/guides/hk-us-dividend-withholding-tax-drip/",
        label: {
          "zh-hk": "跨境股息預扣稅與 DRIP 複利指南",
          en: "Dividend Withholding Tax & DRIP Guide",
        },
        note: {
          "zh-hk": "評估長期預扣稅對長線複利資產的累積影響",
          en: "How withholding tax rates compound over decades",
        },
      },
    ],
  },

  "expected-move-calculator": {
    calculators: [
      {
        href: "/compare/options-probability-itm-calculator/",
        label: {
          "zh-hk": "期權價內機會率 (Prob. ITM) 計算機",
          en: "Options Prob. ITM & PoP Calculator",
        },
        note: {
          "zh-hk": "核對 1σ / 2σ 以外行使價的 N(d₂) 價內機率",
          en: "Verify N(d₂) ITM odds beyond ±1σ and ±2σ strikes",
        },
      },
      {
        href: "/compare/option-theta-decay-calculator/",
        label: {
          "zh-hk": "期權 Theta 時間值損耗計算機",
          en: "Option Theta Decay Calculator",
        },
        note: {
          "zh-hk": "檢視短期業績期權每日時間值衰減速度",
          en: "Measure daily Theta erosion on short-DTE options",
        },
      },
      {
        href: "/compare/long-call-put-profit-calculator/",
        label: {
          "zh-hk": "Long Call / Put 期權損益計算機",
          en: "Long Call & Put Profit Calculator",
        },
        note: {
          "zh-hk": "對照預期波動區間與單邊買權到期打和價",
          en: "Compare implied range vs. Long Call/Put breakeven",
        },
      },
    ],
    rankings: [
      {
        href: "/rankings/us-oversold-stocks/",
        label: {
          "zh-hk": "每日美股 Z-Score 統計超賣榜",
          en: "Daily US Oversold Stocks Ranking",
        },
        note: {
          "zh-hk": "檢視美股於業績期前的 2 年回歸趨勢位置",
          en: "Check 2-year trend Z-Score ahead of earnings",
        },
      },
      {
        href: "/rankings/lowest-volatility-stocks/",
        label: {
          "zh-hk": "每日最低 1 年年化歷史波幅榜",
          en: "Lowest 1-Year Volatility Stocks",
        },
        note: {
          "zh-hk": "比較市場歷史波幅基準與高 IV 個股差距",
          en: "Compare historical volatility baselines daily",
        },
      },
      {
        href: "/rankings/rsi-oversold-ranking/",
        label: {
          "zh-hk": "14 日 Wilder RSI 超賣排行榜",
          en: "Daily Lowest 14-Day RSI Stocks",
        },
        note: {
          "zh-hk": "同步觀察港美股短期動能與超賣讀數",
          en: "Track short-term 14-day Wilder RSI extremes",
        },
      },
    ],
    guides: [
      {
        href: "/guides/expected-move-earnings-options-guide/",
        label: {
          "zh-hk": "期權預期波動區間與業績期指南",
          en: "Expected Move & Earnings Options Guide",
        },
        note: {
          "zh-hk": "詳解 IV 公式、0.85× ATM Straddle 與 IV Crush",
          en: "IV formula, 0.85× Straddle rule & IV Crush",
        },
      },
      {
        href: "/guides/black-scholes-implied-volatility-guide/",
        label: {
          "zh-hk": "引申波幅（IV）與 Black-Scholes 解析",
          en: "Implied Volatility & Black-Scholes Guide",
        },
        note: {
          "zh-hk": "理解 Vega 敏感度、IV Rank 與波幅偏斜",
          en: "Vega sensitivity, IV Rank & volatility skew",
        },
      },
      {
        href: "/guides/option-greeks-delta-theta-prob-itm/",
        label: {
          "zh-hk": "期權希臘字母與價內機會率詳解",
          en: "Option Greeks & Probability ITM Guide",
        },
        note: {
          "zh-hk": "掌握 Delta、Gamma、Theta 與機率分佈關聯",
          en: "Connect Delta, Gamma, Theta & N(d₂) probability",
        },
      },
    ],
  },
};

export function RelatedResources({
  locale,
  toolKey,
}: {
  locale: Locale;
  toolKey: ToolResourceKey;
}) {
  const isZh = locale === "zh-hk";
  const resources = TOOL_RESOURCES[toolKey];

  const columns = [
    {
      id: "calculators",
      title: isZh ? "相關策略計算機" : "Related Strategy Calculators",
      subtitle: isZh ? "進階情景與免費互動工具" : "Focused scenario calculators",
      icon: Calculator,
      badgeClass:
        "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
      items: resources.calculators,
    },
    {
      id: "rankings",
      title: isZh ? "每日市場排行榜" : "Daily Market Rankings",
      subtitle: isZh ? "每日收市自動更新統計數據" : "Auto-updated daily close stats",
      icon: TrendingUp,
      badgeClass:
        "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
      items: resources.rankings,
    },
    {
      id: "guides",
      title: isZh ? "量化指南與教學" : "Quant Guides & Tutorials",
      subtitle: isZh ? "公式推導與客觀風控知識" : "Formulas & objective risk guides",
      icon: BookOpen,
      badgeClass:
        "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400",
      items: resources.guides,
    },
  ];

  return (
    <section
      aria-labelledby="related-resources-heading"
      className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-800"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {isZh ? "延伸閱讀與工具" : "Explore Further"}
          </span>
          <h2
            id="related-resources-heading"
            className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            {isZh ? "相關策略計算機、每日榜單與量化指南" : "Related Calculators, Daily Rankings & Guides"}
          </h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <Link
            href={`/${locale}/rankings/`}
            className="text-blue-600 transition hover:underline dark:text-blue-400"
          >
            {isZh ? "全部排行榜" : "All Rankings"}
          </Link>
          <Link
            href={`/${locale}/guides/`}
            className="text-blue-600 transition hover:underline dark:text-blue-400"
          >
            {isZh ? "全部量化指南 →" : "All Guides →"}
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {columns.map((col) => {
          const Icon = col.icon;
          return (
            <div
              key={col.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${col.badgeClass}`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {col.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {col.subtitle}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {col.items.map((item) => {
                  const fullHref = `/${locale}${item.href}`;
                  return (
                  <li key={fullHref}>
                    <Link
                      href={fullHref}
                      className="group flex items-start justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-500 dark:hover:bg-blue-950/30"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-snug text-slate-800 transition group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-300">
                          {item.label[locale]}
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                          {item.note[locale]}
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                    </Link>
                  </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
