export interface RegressionTickerMeta {
  slug: string;
  symbol: string;
  market: "US" | "HK";
  name: { "zh-hk": string; en: string };
  blurb: { "zh-hk": string; en: string };
}

export const regressionTickers: RegressionTickerMeta[] = [
  {
    slug: "spy",
    symbol: "SPY",
    market: "US",
    name: { "zh-hk": "標普 500 ETF (SPY)", en: "SPDR S&P 500 ETF (SPY)" },
    blurb: {
      "zh-hk": "追蹤美國標普 500 指數的核心大盤 ETF，適合以 3–10 年對數回歸通道觀察長期趨勢與估值偏離度。",
      en: "The benchmark S&P 500 ETF—ideal for multi-year log-linear regression channel and Z-Score mean-reversion analysis.",
    },
  },
  {
    slug: "qqq",
    symbol: "QQQ",
    market: "US",
    name: { "zh-hk": "納斯達克 100 ETF (QQQ)", en: "Invesco QQQ Trust (QQQ)" },
    blurb: {
      "zh-hk": "涵蓋美國最大 100 間非金融科技龍頭，波幅較大盤高，特別適合用每 10% 機率分位帶追蹤超買超賣位置。",
      en: "Tracks the Nasdaq-100 growth leaders with wider volatility bands—well-suited for 10% decile probability channels.",
    },
  },
  {
    slug: "nvda",
    symbol: "NVDA",
    market: "US",
    name: { "zh-hk": "輝達 (NVDA)", en: "NVIDIA Corp. (NVDA)" },
    blurb: {
      "zh-hk": "全球 AI 晶片龍頭，長線複利斜率極高，建議切換對數回歸（Log-Linear）或自訂 AI 週期起始日觀察通道。",
      en: "AI semiconductor leader with steep compounding—use Log-Linear mode or anchor a custom start date to evaluate trend deviation.",
    },
  },
  {
    slug: "aapl",
    symbol: "AAPL",
    market: "US",
    name: { "zh-hk": "蘋果 (AAPL)", en: "Apple Inc. (AAPL)" },
    blurb: {
      "zh-hk": "美股最具代表性的長線穩健增長股之一，歷史 R² 擬合度高，常被用作觀察通道均值回歸的經典標的。",
      en: "A flagship mega-cap with historically disciplined long-term trend channels and high R² fit.",
    },
  },
  {
    slug: "msft",
    symbol: "MSFT",
    market: "US",
    name: { "zh-hk": "微軟 (MSFT)", en: "Microsoft Corp. (MSFT)" },
    blurb: {
      "zh-hk": "雲端與企業 AI 核心巨頭，長期沿穩健上升通道運行，適合以 2–5 年對數回歸評估回調位置。",
      en: "Cloud and enterprise AI leader characterized by steady multi-year compounding along its log-linear channel.",
    },
  },
  {
    slug: "tsla",
    symbol: "TSLA",
    market: "US",
    name: { "zh-hk": "特斯拉 (TSLA)", en: "Tesla Inc. (TSLA)" },
    blurb: {
      "zh-hk": "高波幅美股熱門期權標的，標準差區間寬闊，適合配合 Z-Score 與自訂轉折日觀察極端偏離統計。",
      en: "High-volatility equity popular with options traders—use Z-Score and custom anchor dates to track extreme excursions.",
    },
  },
  {
    slug: "amzn",
    symbol: "AMZN",
    market: "US",
    name: { "zh-hk": "亞馬遜 (AMZN)", en: "Amazon.com Inc. (AMZN)" },
    blurb: {
      "zh-hk": "電商與 AWS 雲端巨頭，可透過 2–10 年回歸通道檢視現價相對於長期中軸的統計百分位。",
      en: "E-commerce and AWS cloud leader—measure current price percentile relative to its 2Y–10Y regression trend.",
    },
  },
  {
    slug: "meta",
    symbol: "META",
    market: "US",
    name: { "zh-hk": "Meta Platforms (META)", en: "Meta Platforms (META)" },
    blurb: {
      "zh-hk": "數碼廣告與 AI 社交龍頭，支援自訂 2022 年底低位作為起始點，清晰量化趨勢通道偏離度。",
      en: "Digital advertising and AI giant—try anchoring a custom start date to inspect post-2022 channel dynamics.",
    },
  },
  {
    slug: "googl",
    symbol: "GOOGL",
    market: "US",
    name: { "zh-hk": "Alphabet / Google (GOOGL)", en: "Alphabet Inc. (GOOGL)" },
    blurb: {
      "zh-hk": "搜尋、雲端與 AI 巨頭，長期通道斜率平穩，適合以每 10% 機率帶檢視中長線均值回歸空間。",
      en: "Search, cloud, and AI leader with a consistent multi-year log-linear trend and clear decile probability bands.",
    },
  },
  {
    slug: "tsm",
    symbol: "TSM",
    market: "US",
    name: { "zh-hk": "台積電 ADR (TSM)", en: "TSMC ADR (TSM)" },
    blurb: {
      "zh-hk": "全球晶圓代工龍頭，兼具半導體週期波動與長期上升趨勢，適合用 1–5 年回歸通道追蹤週期位置。",
      en: "Global foundry leader combining semiconductor cyclicality with secular growth—ideal for channel Z-Score tracking.",
    },
  },
  {
    slug: "amd",
    symbol: "AMD",
    market: "US",
    name: { "zh-hk": "超微半導體 (AMD)", en: "Advanced Micro Devices (AMD)" },
    blurb: {
      "zh-hk": "高彈性晶片與資料中心概念股，波動幅度顯著，可配合歷史觸軌回歸統計觀察平均回歸天數。",
      en: "High-beta semiconductor stock—review historical lower-band reversion episodes and average reversion days.",
    },
  },
  {
    slug: "2800-hk",
    symbol: "2800.HK",
    market: "HK",
    name: { "zh-hk": "盈富基金 (2800.HK)", en: "Tracker Fund of Hong Kong (2800.HK)" },
    blurb: {
      "zh-hk": "香港最具代表性的恒生指數 ETF，非常適合透過 1–10 年回歸通道與每 10% 機率分位檢視港股大市週期位置。",
      en: "Hong Kong's flagship Hang Seng Index ETF—track cyclical HK market percentile and mean-reversion bands over 1Y–10Y.",
    },
  },
  {
    slug: "0700-hk",
    symbol: "0700.HK",
    market: "HK",
    name: { "zh-hk": "騰訊控股 (0700.HK)", en: "Tencent Holdings (0700.HK)" },
    blurb: {
      "zh-hk": "港股核心權重科網股，支援以自訂起始日錨定反彈週期，即時查看當前 Z-Score 與回歸中軸空間。",
      en: "Hong Kong's heavyweight tech bellwether—analyze its 10-year daily history, Z-Score, and custom-anchored trend channels.",
    },
  },
  {
    slug: "9988-hk",
    symbol: "9988.HK",
    market: "HK",
    name: { "zh-hk": "阿里巴巴 (9988.HK)", en: "Alibaba Group HK (9988.HK)" },
    blurb: {
      "zh-hk": "香港熱門中概科技股，可切換 60 日至多年區間並對照歷史觸及下軌後的平均回歸交易日數。",
      en: "Major HK-listed China tech leader—explore multi-horizon regression bands and historical reversion statistics.",
    },
  },
  {
    slug: "0005-hk",
    symbol: "0005.HK",
    market: "HK",
    name: { "zh-hk": "匯豐控股 (0005.HK)", en: "HSBC Holdings (0005.HK)" },
    blurb: {
      "zh-hk": "香港散戶最熟悉的收息藍籌金融股，適合觀察 2–5 年上升通道的標準差偏離與每 10% 機率帶。",
      en: "Iconic Hong Kong blue-chip bank—inspect its 2Y–5Y regression channel, R² trend fit, and probability deciles.",
    },
  },
  {
    slug: "voo",
    symbol: "VOO",
    market: "US",
    name: { "zh-hk": "Vanguard 標普 500 ETF (VOO)", en: "Vanguard S&P 500 ETF (VOO)" },
    blurb: {
      "zh-hk": "全球長線定投族最常持有的超低費率 S&P 500 ETF，適合用 5–10 年對數回歸通道評估加碼位置。",
      en: "Low-cost S&P 500 index ETF favored by long-term DCA investors—track 5Y–10Y log-linear percentile bands.",
    },
  },
  {
    slug: "iwm",
    symbol: "IWM",
    market: "US",
    name: { "zh-hk": "羅素 2000 小型股 ETF (IWM)", en: "iShares Russell 2000 ETF (IWM)" },
    blurb: {
      "zh-hk": "追蹤美國小型股表現，週期性波動與均值回歸特性明顯，常被用來觀察大市風險胃納。",
      en: "US small-cap benchmark with pronounced cyclical mean-reversion swings and broad volatility bands.",
    },
  },
  {
    slug: "gld",
    symbol: "GLD",
    market: "US",
    name: { "zh-hk": "黃金 ETF (GLD)", en: "SPDR Gold Shares (GLD)" },
    blurb: {
      "zh-hk": "追蹤現貨金價走勢的避險資產 ETF，適合以多年對數回歸通道檢視金價是否處於統計極端高位或回調區。",
      en: "Physical gold ETF—evaluate whether gold sits near statistical upper or lower probability deciles.",
    },
  },
  {
    slug: "tlt",
    symbol: "TLT",
    market: "US",
    name: { "zh-hk": "美國 20 年期長債 ETF (TLT)", en: "iShares 20+ Year Treasury ETF (TLT)" },
    blurb: {
      "zh-hk": "香港與美股散戶博減息週期最常用的長債 ETF，對利率週期高度敏感，適合配合自訂起始日分析均值回歸。",
      en: "Long-duration US Treasury ETF sensitive to rate cycles—ideal for anchored regression channel analysis.",
    },
  },
  {
    slug: "pltr",
    symbol: "PLTR",
    market: "US",
    name: { "zh-hk": "Palantir (PLTR)", en: "Palantir Technologies (PLTR)" },
    blurb: {
      "zh-hk": "高動能企業 AI 軟體熱門股，建議使用對數回歸與自訂起點檢視強趨勢中的短期偏離度。",
      en: "High-momentum enterprise AI leader—use Log-Linear mode and custom start dates to gauge trend stretch.",
    },
  },
  {
    slug: "avgo",
    symbol: "AVGO",
    market: "US",
    name: { "zh-hk": "博通 (AVGO)", en: "Broadcom Inc. (AVGO)" },
    blurb: {
      "zh-hk": "AI 客製化晶片與網路基礎設施龍頭，長期複合斜率穩健，適合觀察每 10% 機率帶位置。",
      en: "AI custom silicon and networking powerhouse with strong multi-year compounding along its channel.",
    },
  },
  {
    slug: "nflx",
    symbol: "NFLX",
    market: "US",
    name: { "zh-hk": "Netflix (NFLX)", en: "Netflix Inc. (NFLX)" },
    blurb: {
      "zh-hk": "全球串流媒體龍頭，歷史曾出現多次深度回調後重回趨勢中軸的經典均值回歸走勢。",
      en: "Global streaming leader with clear historical trend channels and multi-year recovery phases.",
    },
  },
  {
    slug: "cost",
    symbol: "COST",
    market: "US",
    name: { "zh-hk": "好市多 (COST)", en: "Costco Wholesale (COST)" },
    blurb: {
      "zh-hk": "美股最具紀律的長線慢牛代表之一，10 年對數回歸 R² 極高，非常適合均值回歸區間追蹤。",
      en: "One of the most disciplined long-term compounders in US equities with exceptionally high 10Y R².",
    },
  },
  {
    slug: "brk-b",
    symbol: "BRK-B",
    market: "US",
    name: { "zh-hk": "巴郡 B 股 (BRK-B)", en: "Berkshire Hathaway B (BRK-B)" },
    blurb: {
      "zh-hk": "巴菲特旗下核心防禦型藍籌，波動低、趨勢線極為平穩，適合以 3–10 年回歸通道檢視合理估值帶。",
      en: "Defensive blue-chip conglomerate with low volatility and a remarkably steady multi-year regression slope.",
    },
  },
  {
    slug: "coin",
    symbol: "COIN",
    market: "US",
    name: { "zh-hk": "Coinbase (COIN)", en: "Coinbase Global (COIN)" },
    blurb: {
      "zh-hk": "加密資產週期代表股，極端波動幅度大，適合透過 Z-Score 與每 10% 機率分位量化超買超賣區。",
      en: "Crypto-cycle proxy with wide volatility swings—quantify extreme Z-Score excursions objectively.",
    },
  },
  {
    slug: "3690-hk",
    symbol: "3690.HK",
    market: "HK",
    name: { "zh-hk": "美團 (3690.HK)", en: "Meituan (3690.HK)" },
    blurb: {
      "zh-hk": "香港散戶交投極活躍的科網股，可搭配 1–3 年窗口與自訂起始日觀察波段回歸中軸空間。",
      en: "Actively traded Hong Kong tech giant—evaluate medium-term regression bands and Z-Score positioning.",
    },
  },
  {
    slug: "1810-hk",
    symbol: "1810.HK",
    market: "HK",
    name: { "zh-hk": "小米集團 (1810.HK)", en: "Xiaomi Corp. (1810.HK)" },
    blurb: {
      "zh-hk": "智能手機、IoT 與電動車熱門港股，適合透過對數回歸通道與歷史觸軌統計分析波段節奏。",
      en: "Smartphones, IoT, and EV leader in Hong Kong—track its multi-year trend channel and reversion stats.",
    },
  },
  {
    slug: "1211-hk",
    symbol: "1211.HK",
    market: "HK",
    name: { "zh-hk": "比亞迪股份 (1211.HK)", en: "BYD Company (1211.HK)" },
    blurb: {
      "zh-hk": "全球新能源車龍頭港股代表，支援 60 日至 10 年區間切換，量化現價所處的統計百分位。",
      en: "Global EV leader listed in Hong Kong—inspect 60D to 10Y probability deciles and trend slope.",
    },
  },
  {
    slug: "0941-hk",
    symbol: "0941.HK",
    market: "HK",
    name: { "zh-hk": "中國移動 (0941.HK)", en: "China Mobile (0941.HK)" },
    blurb: {
      "zh-hk": "香港收息族核心高息電訊股，走勢穩健，適合用 2–5 年回歸通道檢視回調吸納區間的統計位置。",
      en: "High-yield Hong Kong telecom favorite with a disciplined multi-year upward channel.",
    },
  },
  {
    slug: "0388-hk",
    symbol: "0388.HK",
    market: "HK",
    name: { "zh-hk": "香港交易所 (0388.HK)", en: "HKEX (0388.HK)" },
    blurb: {
      "zh-hk": "與港股大市成交高度連動的旗艦藍籌，適合透過 3–10 年回歸通道與每 10% 機率帶觀察週期位置。",
      en: "Hong Kong's exchange operator closely tied to market turnover—analyze its long-term cyclical channel.",
    },
  },
];

export function getTickerBySlug(slug: string) {
  return regressionTickers.find((t) => t.slug === slug.toLowerCase());
}

export function getTickerBySymbol(symbol: string) {
  return regressionTickers.find(
    (t) => t.symbol.toUpperCase() === symbol.toUpperCase()
  );
}
