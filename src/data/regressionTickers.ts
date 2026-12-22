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
];

export function getTickerBySlug(slug: string) {
  return regressionTickers.find((t) => t.slug === slug.toLowerCase());
}

export function getTickerBySymbol(symbol: string) {
  return regressionTickers.find(
    (t) => t.symbol.toUpperCase() === symbol.toUpperCase()
  );
}
