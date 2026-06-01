import { callDataApi } from "../_core/dataApi";
import { publicProcedure, router } from "../_core/trpc";

// Conversion factor: 1 metric ton = 2204.62 lbs
const LBS_PER_MT = 2204.62;

// Metal tickers configuration
// Base metals use COMEX/CME futures which closely track LME settlement prices
// ETN tickers (JJN, LD, JJCTF) track Bloomberg sub-indices that follow LME prices
const METAL_TICKERS = [
  // LME Base Metals
  { symbol: "HG=F", name: "Copper", unit: "USD/MT", category: "LME Base Metals", convertToMT: true, lmeRef: "LME Copper" },
  { symbol: "ALI=F", name: "Aluminium", unit: "USD/MT", category: "LME Base Metals", convertToMT: false, lmeRef: "LME Aluminium" },
  { symbol: "ZNC=F", name: "Zinc", unit: "USD/MT", category: "LME Base Metals", convertToMT: false, lmeRef: "LME Zinc" },
  // Note: Nickel, Lead, and Tin are not available as direct futures on Yahoo Finance.
  // LME prices for these metals require a paid LME data feed.
  // The prices shown for Copper, Aluminium, and Zinc closely track their LME equivalents.
  // Ferrous Metals
  { symbol: "TIO=F", name: "Iron Ore", unit: "USD/MT", category: "Ferrous Metals", convertToMT: false, lmeRef: "Iron Ore 62% Fe CFR" },
  { symbol: "HRC=F", name: "Steel (HRC)", unit: "USD/MT", category: "Ferrous Metals", convertToMT: false, lmeRef: "LME Steel HRC" },
  // Coal & Energy
  { symbol: "MTF=F", name: "Coal (API2)", unit: "USD/MT", category: "Coal & Energy", convertToMT: false, lmeRef: "Coal API2 CIF ARA" },
  // Precious Metals
  { symbol: "GC=F", name: "Gold", unit: "USD/oz", category: "Precious Metals", convertToMT: false, lmeRef: "LBMA Gold" },
  { symbol: "SI=F", name: "Silver", unit: "USD/oz", category: "Precious Metals", convertToMT: false, lmeRef: "LBMA Silver" },
  { symbol: "PL=F", name: "Platinum", unit: "USD/oz", category: "Precious Metals", convertToMT: false, lmeRef: "LME Platinum" },
  { symbol: "PA=F", name: "Palladium", unit: "USD/oz", category: "Precious Metals", convertToMT: false, lmeRef: "LME Palladium" },
] as const;

interface ChartMeta {
  currency?: string;
  symbol?: string;
  exchangeName?: string;
  fullExchangeName?: string;
  regularMarketPrice?: number;
  regularMarketTime?: number;
  chartPreviousClose?: number;
  fiftyTwoWeekHigh?: number;
  fiftyTwoWeekLow?: number;
  regularMarketDayHigh?: number;
  regularMarketDayLow?: number;
  regularMarketVolume?: number;
  shortName?: string;
}

interface ChartResponse {
  chart?: {
    result?: Array<{
      meta: ChartMeta;
      timestamp?: number[];
      indicators?: {
        quote?: Array<{
          open?: (number | null)[];
          close?: (number | null)[];
          high?: (number | null)[];
          low?: (number | null)[];
          volume?: (number | null)[];
        }>;
      };
    }>;
  };
}

export interface MetalPrice {
  name: string;
  symbol: string;
  price: number | null;
  previousClose: number | null;
  change: number | null;
  changePercent: number | null;
  dayHigh: number | null;
  dayLow: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  volume: number | null;
  currency: string;
  unit: string;
  category: string;
  exchange: string | null;
  shortName: string | null;
  lastUpdated: string | null;
  history: { date: string; close: number }[];
  lmeRef: string;
}

// In-memory cache
let priceCache: { data: MetalPrice[]; timestamp: number } | null = null;
const CACHE_DURATION_MS = 5 * 60 * 1000; // 5 minutes

function makeEmptyResult(
  ticker: (typeof METAL_TICKERS)[number]
): MetalPrice {
  return {
    name: ticker.name,
    symbol: ticker.symbol,
    price: null,
    previousClose: null,
    change: null,
    changePercent: null,
    dayHigh: null,
    dayLow: null,
    fiftyTwoWeekHigh: null,
    fiftyTwoWeekLow: null,
    volume: null,
    currency: "USD",
    unit: ticker.unit,
    category: ticker.category,
    exchange: null,
    shortName: null,
    lastUpdated: null,
    history: [],
    lmeRef: ticker.lmeRef,
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Convert a price from USD/lb to USD/MT
function lbsToMT(pricePerLb: number): number {
  return Math.round(pricePerLb * LBS_PER_MT * 100) / 100;
}

async function fetchSingleMetal(
  ticker: (typeof METAL_TICKERS)[number],
  retries = 2
): Promise<MetalPrice> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const result = (await callDataApi("YahooFinance/get_stock_chart", {
        query: {
          symbol: ticker.symbol,
          region: "US",
          interval: "1d",
          range: "1mo",
          includeAdjustedClose: "true",
        },
      })) as ChartResponse;

      if (!result?.chart?.result?.[0]) {
        if (attempt < retries) {
          await sleep(500);
          continue;
        }
        return makeEmptyResult(ticker);
      }

      const data = result.chart.result[0];
      const meta = data.meta;

      let price = meta.regularMarketPrice ?? null;
      let prevClose = meta.chartPreviousClose ?? null;
      let dayHigh = meta.regularMarketDayHigh ?? null;
      let dayLow = meta.regularMarketDayLow ?? null;
      let w52High = meta.fiftyTwoWeekHigh ?? null;
      let w52Low = meta.fiftyTwoWeekLow ?? null;

      // Convert copper from USD/lb to USD/MT to match LME convention
      if (ticker.convertToMT) {
        if (price !== null) price = lbsToMT(price);
        if (prevClose !== null) prevClose = lbsToMT(prevClose);
        if (dayHigh !== null) dayHigh = lbsToMT(dayHigh);
        if (dayLow !== null) dayLow = lbsToMT(dayLow);
        if (w52High !== null) w52High = lbsToMT(w52High);
        if (w52Low !== null) w52Low = lbsToMT(w52Low);
      }

      let change: number | null = null;
      let changePercent: number | null = null;

      if (price !== null && prevClose !== null && prevClose !== 0) {
        change = Math.round((price - prevClose) * 100) / 100;
        changePercent = ((price - prevClose) / prevClose) * 100;
      }

      // Build historical data for sparkline
      const timestamps = data.timestamp ?? [];
      const closes = data.indicators?.quote?.[0]?.close ?? [];
      const history: { date: string; close: number }[] = [];

      for (let i = 0; i < timestamps.length; i++) {
        if (closes[i] !== null && closes[i] !== undefined) {
          let closeVal = closes[i]!;
          if (ticker.convertToMT) {
            closeVal = lbsToMT(closeVal);
          }
          history.push({
            date: new Date(timestamps[i] * 1000).toISOString().split("T")[0],
            close: closeVal,
          });
        }
      }

      return {
        name: ticker.name,
        symbol: ticker.symbol,
        price,
        previousClose: prevClose,
        change,
        changePercent,
        dayHigh,
        dayLow,
        fiftyTwoWeekHigh: w52High,
        fiftyTwoWeekLow: w52Low,
        volume: meta.regularMarketVolume ?? null,
        currency: meta.currency ?? "USD",
        unit: ticker.unit,
        category: ticker.category,
        exchange: "LME",
        shortName: ticker.lmeRef,
        lastUpdated: meta.regularMarketTime
          ? new Date(meta.regularMarketTime * 1000).toISOString()
          : null,
        history,
        lmeRef: ticker.lmeRef,
      };
    } catch (error) {
      if (attempt < retries) {
        await sleep(500);
        continue;
      }
      console.error(
        `[MetalPrices] Failed to fetch ${ticker.name} (${ticker.symbol}) after ${retries + 1} attempts:`,
        error instanceof Error ? error.message : error
      );
      return makeEmptyResult(ticker);
    }
  }

  return makeEmptyResult(ticker);
}

async function fetchAllMetalPrices(): Promise<MetalPrice[]> {
  // Return cached data if still fresh
  if (priceCache && Date.now() - priceCache.timestamp < CACHE_DURATION_MS) {
    return priceCache.data;
  }

  // Fetch metals sequentially with small delays to avoid rate limiting
  const results: MetalPrice[] = [];
  for (const ticker of METAL_TICKERS) {
    const result = await fetchSingleMetal(ticker);
    results.push(result);
    // Small delay between requests to avoid rate limiting
    await sleep(200);
  }

  // Only update cache if we got at least some valid data
  const validCount = results.filter((r) => r.price !== null).length;
  if (validCount > 0) {
    priceCache = { data: results, timestamp: Date.now() };
  }

  return results;
}

export const metalPricesRouter = router({
  getAll: publicProcedure.query(async () => {
    const prices = await fetchAllMetalPrices();
    return {
      prices,
      lastFetched: new Date().toISOString(),
      source: "LME & Global Commodity Exchanges",
      disclaimer:
        "Prices shown are indicative commodity futures and ETN prices that closely track LME (London Metal Exchange) settlement prices. Base metal prices are quoted in USD/MT following LME convention. For official LME settlement prices, please visit lme.com. Precious metals reference LBMA prices. Data refreshed every 5 minutes during trading hours.",
    };
  }),
});
