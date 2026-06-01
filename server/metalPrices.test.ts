import { describe, expect, it, vi, beforeEach } from "vitest";
import type { TrpcContext } from "./_core/context";

// Mock the dataApi module
vi.mock("./_core/dataApi", () => ({
  callDataApi: vi.fn(),
}));

import { callDataApi } from "./_core/dataApi";
const mockCallDataApi = vi.mocked(callDataApi);

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

function createMockChartResponse(
  symbol: string,
  price: number,
  prevClose: number,
  exchangeName = "COMEX"
) {
  const now = Math.floor(Date.now() / 1000);
  const timestamps = Array.from(
    { length: 5 },
    (_, i) => now - (4 - i) * 86400
  );
  const closes = Array.from(
    { length: 5 },
    (_, i) => prevClose + (price - prevClose) * (i / 4)
  );

  return {
    chart: {
      result: [
        {
          meta: {
            currency: "USD",
            symbol,
            exchangeName,
            fullExchangeName: exchangeName,
            regularMarketPrice: price,
            regularMarketTime: now,
            chartPreviousClose: prevClose,
            fiftyTwoWeekHigh: price * 1.2,
            fiftyTwoWeekLow: price * 0.8,
            regularMarketDayHigh: price * 1.01,
            regularMarketDayLow: price * 0.99,
            regularMarketVolume: 50000,
            shortName: `${symbol} Future`,
          },
          timestamp: timestamps,
          indicators: {
            quote: [
              {
                open: closes.map((c) => c * 0.99),
                close: closes,
                high: closes.map((c) => c * 1.01),
                low: closes.map((c) => c * 0.98),
                volume: Array(5).fill(10000),
              },
            ],
          },
        },
      ],
    },
  };
}

describe("metalPrices.getAll", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    // Reset modules to clear the in-memory price cache
    vi.resetModules();
    // Re-import the mock after module reset
    const dataApiMod = await import("./_core/dataApi");
    vi.mocked(dataApiMod.callDataApi).mockReset();
  });

  it(
    "returns metal prices with correct structure",
    async () => {
      const dataApiMod = await import("./_core/dataApi");
      const mockedApi = vi.mocked(dataApiMod.callDataApi);

      mockedApi.mockImplementation(async (_endpoint, options) => {
        const query = (options as { query: Record<string, string> }).query;
        const symbol = query.symbol;

        const priceMap: Record<string, [number, number]> = {
          "HG=F": [5.83, 5.78], // Copper in USD/lb (will be converted to USD/MT)
          "ALI=F": [3375.75, 3004.0],
          "ZNC=F": [2530.0, 2297.0],
          "TIO=F": [161.91, 100.11],
          "HRC=F": [1035.0, 977.0],
          "MTF=F": [104.75, 96.7],
          "GC=F": [5153.4, 4951.2],
          "SI=F": [84.7, 76.73],
          "PL=F": [2135.4, 2093.3],
          "PA=F": [1665.0, 1732.7],
        };

        const [price, prevClose] = priceMap[symbol] || [100, 99];
        return createMockChartResponse(symbol, price, prevClose);
      });

      const { appRouter } = await import("./routers");
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.metalPrices.getAll();

      // Check top-level structure
      expect(result).toHaveProperty("prices");
      expect(result).toHaveProperty("lastFetched");
      expect(result).toHaveProperty("source");
      expect(result).toHaveProperty("disclaimer");
      expect(result.prices).toHaveLength(10);

      // Check first metal (Copper) - should be converted to USD/MT
      const copper = result.prices[0];
      expect(copper.name).toBe("Copper");
      expect(copper.symbol).toBe("HG=F");
      // Copper price should be converted from USD/lb to USD/MT (5.83 * 2204.62)
      expect(copper.price).toBeGreaterThan(10000);
      expect(copper.category).toBe("LME Base Metals");
      expect(copper.unit).toBe("USD/MT");
      expect(copper.currency).toBe("USD");
      expect(copper.change).toBeTypeOf("number");
      expect(copper.changePercent).toBeTypeOf("number");
      expect(copper.history).toHaveLength(5);
      expect(copper.exchange).toBe("LME");
      expect(copper.lmeRef).toBe("LME Copper");

      // Check categories
      const categories = result.prices.map((p) => p.category);
      expect(categories).toContain("LME Base Metals");
      expect(categories).toContain("Ferrous Metals");
      expect(categories).toContain("Coal & Energy");
      expect(categories).toContain("Precious Metals");

      // Source should reference LME
      expect(result.source).toContain("LME");
    },
    30000
  );

  it(
    "handles API failures gracefully with null prices",
    async () => {
      const dataApiMod = await import("./_core/dataApi");
      const mockedApi = vi.mocked(dataApiMod.callDataApi);
      mockedApi.mockRejectedValue(new Error("API unavailable"));

      const { appRouter } = await import("./routers");
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.metalPrices.getAll();

      // Should still return 10 metals, but with null prices
      expect(result.prices).toHaveLength(10);
      for (const metal of result.prices) {
        expect(metal.price).toBeNull();
        expect(metal.change).toBeNull();
        expect(metal.changePercent).toBeNull();
        expect(metal.history).toHaveLength(0);
        // Name and category should still be populated
        expect(metal.name).toBeTruthy();
        expect(metal.category).toBeTruthy();
        expect(metal.unit).toBeTruthy();
        expect(metal.lmeRef).toBeTruthy();
      }
    },
    30000
  );

  it(
    "handles empty chart results gracefully",
    async () => {
      const dataApiMod = await import("./_core/dataApi");
      const mockedApi = vi.mocked(dataApiMod.callDataApi);
      mockedApi.mockResolvedValue({
        chart: { result: [] },
      });

      const { appRouter } = await import("./routers");
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.metalPrices.getAll();

      expect(result.prices).toHaveLength(10);
      for (const metal of result.prices) {
        expect(metal.price).toBeNull();
        expect(metal.history).toHaveLength(0);
      }
    },
    30000
  );

  it(
    "returns correct metal names and LME categories",
    async () => {
      const dataApiMod = await import("./_core/dataApi");
      const mockedApi = vi.mocked(dataApiMod.callDataApi);
      mockedApi.mockResolvedValue({
        chart: {
          result: [
            {
              meta: {
                regularMarketPrice: 100,
                chartPreviousClose: 99,
                currency: "USD",
                regularMarketTime: Math.floor(Date.now() / 1000),
              },
              timestamp: [],
              indicators: { quote: [{ close: [] }] },
            },
          ],
        },
      });

      const { appRouter } = await import("./routers");
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.metalPrices.getAll();

      const expectedMetals = [
        { name: "Copper", category: "LME Base Metals", lmeRef: "LME Copper" },
        { name: "Aluminium", category: "LME Base Metals", lmeRef: "LME Aluminium" },
        { name: "Zinc", category: "LME Base Metals", lmeRef: "LME Zinc" },
        { name: "Iron Ore", category: "Ferrous Metals", lmeRef: "Iron Ore 62% Fe CFR" },
        { name: "Steel (HRC)", category: "Ferrous Metals", lmeRef: "LME Steel HRC" },
        { name: "Coal (API2)", category: "Coal & Energy", lmeRef: "Coal API2 CIF ARA" },
        { name: "Gold", category: "Precious Metals", lmeRef: "LBMA Gold" },
        { name: "Silver", category: "Precious Metals", lmeRef: "LBMA Silver" },
        { name: "Platinum", category: "Precious Metals", lmeRef: "LME Platinum" },
        { name: "Palladium", category: "Precious Metals", lmeRef: "LME Palladium" },
      ];

      for (let i = 0; i < expectedMetals.length; i++) {
        expect(result.prices[i].name).toBe(expectedMetals[i].name);
        expect(result.prices[i].category).toBe(expectedMetals[i].category);
        expect(result.prices[i].lmeRef).toBe(expectedMetals[i].lmeRef);
      }
    },
    30000
  );

  it(
    "source and disclaimer reference LME",
    async () => {
      const dataApiMod = await import("./_core/dataApi");
      const mockedApi = vi.mocked(dataApiMod.callDataApi);
      mockedApi.mockRejectedValue(new Error("skip"));

      const { appRouter } = await import("./routers");
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.metalPrices.getAll();

      expect(result.source).toContain("LME");
      expect(result.disclaimer).toContain("LME");
      expect(result.disclaimer).toContain("lme.com");
      expect(result.lastFetched).toBeTruthy();
      // lastFetched should be a valid ISO date string
      expect(new Date(result.lastFetched).getTime()).not.toBeNaN();
    },
    30000
  );
});
