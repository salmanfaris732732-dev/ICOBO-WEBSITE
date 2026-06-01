import { callDataApi } from "../_core/dataApi";
import { publicProcedure, router } from "../_core/trpc";

// Currency configuration with country flags (emoji) and names
const CURRENCIES = [
  { symbol: "USDAED=X", code: "AED", country: "UAE", flag: "🇦🇪" },
  { symbol: "USDINR=X", code: "INR", country: "India", flag: "🇮🇳" },
  { symbol: "USDCNY=X", code: "CNY", country: "China", flag: "🇨🇳" },
  { symbol: "USDEUR=X", code: "EUR", country: "Euro Zone", flag: "🇪🇺" },
  { symbol: "USDGBP=X", code: "GBP", country: "Great Britain", flag: "🇬🇧" },
  { symbol: "USDJPY=X", code: "JPY", country: "Japan", flag: "🇯🇵" },
  { symbol: "USDKRW=X", code: "KRW", country: "South Korea", flag: "🇰🇷" },
  { symbol: "USDIDR=X", code: "IDR", country: "Indonesia", flag: "🇮🇩" },
  { symbol: "USDZAR=X", code: "ZAR", country: "South Africa", flag: "🇿🇦" },
  { symbol: "USDTRY=X", code: "TRY", country: "Turkey", flag: "🇹🇷" },
  { symbol: "USDRUB=X", code: "RUB", country: "Russia", flag: "🇷🇺" },
  { symbol: "USDBDT=X", code: "BDT", country: "Bangladesh", flag: "🇧🇩" },
  { symbol: "USDPLN=X", code: "PLN", country: "Poland", flag: "🇵🇱" },
  { symbol: "USDSAR=X", code: "SAR", country: "Saudi Arabia", flag: "🇸🇦" },
  { symbol: "USDPKR=X", code: "PKR", country: "Pakistan", flag: "🇵🇰" },
  { symbol: "USDBRL=X", code: "BRL", country: "Brazil", flag: "🇧🇷" },
  { symbol: "USDMYR=X", code: "MYR", country: "Malaysia", flag: "🇲🇾" },
  { symbol: "USDTHB=X", code: "THB", country: "Thailand", flag: "🇹🇭" },
  { symbol: "USDSGD=X", code: "SGD", country: "Singapore", flag: "🇸🇬" },
  { symbol: "USDAUD=X", code: "AUD", country: "Australia", flag: "🇦🇺" },
  { symbol: "USDCAD=X", code: "CAD", country: "Canada", flag: "🇨🇦" },
  { symbol: "USDCHF=X", code: "CHF", country: "Switzerland", flag: "🇨🇭" },
  { symbol: "USDEGP=X", code: "EGP", country: "Egypt", flag: "🇪🇬" },
  { symbol: "USDNGN=X", code: "NGN", country: "Nigeria", flag: "🇳🇬" },
] as const;

interface ExchangeRate {
  code: string;
  country: string;
  flag: string;
  rate: number;
  previousClose: number;
  change: number;
  changePercent: number;
  lastUpdated: number;
}

interface ChartMeta {
  regularMarketPrice?: number;
  chartPreviousClose?: number;
  regularMarketTime?: number;
}

interface ChartResult {
  meta?: ChartMeta;
}

interface ChartResponse {
  chart?: {
    result?: ChartResult[];
  };
}

// Cache for 10 minutes (exchange rates don't change as fast as commodities)
let ratesCache: { data: ExchangeRate[]; timestamp: number } | null = null;
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

async function fetchSingleRate(currency: typeof CURRENCIES[number], retries = 2): Promise<ExchangeRate | null> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      if (attempt > 0) {
        await new Promise(r => setTimeout(r, 1000 * attempt));
      }

      const result = (await callDataApi("YahooFinance/get_stock_chart", {
        query: {
          symbol: currency.symbol,
          region: "US",
          interval: "1d",
          range: "5d",
          includePrePost: "false",
        },
      })) as ChartResponse;

      const meta = result?.chart?.result?.[0]?.meta;
      if (!meta?.regularMarketPrice) {
        if (attempt === retries) return null;
        continue;
      }

      const rate = meta.regularMarketPrice;
      const previousClose = meta.chartPreviousClose ?? rate;
      const change = rate - previousClose;
      const changePercent = previousClose !== 0 ? (change / previousClose) * 100 : 0;

      return {
        code: currency.code,
        country: currency.country,
        flag: currency.flag,
        rate,
        previousClose,
        change,
        changePercent,
        lastUpdated: (meta.regularMarketTime ?? Math.floor(Date.now() / 1000)) * 1000,
      };
    } catch (err) {
      if (attempt === retries) {
        console.error(`Failed to fetch rate for ${currency.code}:`, err);
        return null;
      }
    }
  }
  return null;
}

async function fetchAllRates(): Promise<ExchangeRate[]> {
  // Check cache
  if (ratesCache && Date.now() - ratesCache.timestamp < CACHE_TTL) {
    return ratesCache.data;
  }

  const rates: ExchangeRate[] = [];
  
  // Fetch sequentially to avoid rate limiting
  for (const currency of CURRENCIES) {
    const rate = await fetchSingleRate(currency);
    if (rate) {
      rates.push(rate);
    }
  }

  if (rates.length > 0) {
    ratesCache = { data: rates, timestamp: Date.now() };
  }

  return rates;
}

export const exchangeRatesRouter = router({
  getAll: publicProcedure.query(async () => {
    const rates = await fetchAllRates();
    return {
      rates,
      lastUpdated: ratesCache?.timestamp ?? Date.now(),
      baseCurrency: "USD",
    };
  }),
});
