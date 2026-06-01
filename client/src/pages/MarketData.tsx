import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  ArrowLeft,
  Globe,
  DollarSign,
  BarChart3,
  ArrowRightLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

const ICOBO_LOGO =
  "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/icobo_logo_cropped_ee707c2d.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0, 0, 0.2, 1] as const },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.05 } },
};

// Tab definitions
type TabKey = "exchange" | "lme" | "regional";

const TABS: { key: TabKey; label: string; icon: typeof Globe }[] = [
  { key: "exchange", label: "Exchange Rates", icon: ArrowRightLeft },
  { key: "lme", label: "LME Prices", icon: BarChart3 },
  { key: "regional", label: "Market Insights", icon: Globe },
];

// Regional metal market data (manually curated - these are indicative prices)
// In production, these would come from a database that's updated weekly
const REGIONAL_DATA = [
  {
    region: "India",
    flag: "🇮🇳",
    markets: [
      { city: "Mandi Gobindgarh", product: "INGOT", price: "INR 42,900 – 42,950", trend: "down" as const },
      { city: "Chennai", product: "BILLET", price: "INR 43,000 – 43,050", trend: "down" as const },
      { city: "Nhava Sheva", product: "BILLET", price: "INR 42,500 – 42,550", trend: "down" as const },
      { city: "Raipur", product: "P-DRI", price: "INR 27,800 – 27,850", trend: "down" as const },
      { city: "Alang", product: "SHIP PLATE", price: "INR 43,500 – 44,000", trend: "stable" as const },
    ],
  },
  {
    region: "Europe",
    flag: "🇪🇺",
    markets: [
      { city: "USA CFR Turkey", product: "HMS", price: "USD 374 – 375", trend: "down" as const },
      { city: "Europe CFR Turkey", product: "HMS", price: "USD 369 – 370", trend: "down" as const },
      { city: "Rotterdam FOB", product: "HMS", price: "USD 336 – 337", trend: "down" as const },
      { city: "Black Sea FOB", product: "BILLET", price: "USD 440 – 441", trend: "down" as const },
      { city: "Turkey FOB", product: "REBAR", price: "USD 540 – 545", trend: "stable" as const },
    ],
  },
  {
    region: "China",
    flag: "🇨🇳",
    markets: [
      { city: "Tangshan", product: "BILLET", price: "CNY 2,910 – 2,930", trend: "up" as const },
      { city: "Shanghai", product: "REBAR", price: "CNY 3,060 – 3,080", trend: "down" as const },
      { city: "Tianjin", product: "HMS", price: "USD 340 – 345", trend: "stable" as const },
      { city: "Dalian", product: "IRON ORE", price: "CNY 780 – 790", trend: "down" as const },
    ],
  },
  {
    region: "South Korea",
    flag: "🇰🇷",
    markets: [
      { city: "US CFR", product: "HMS 1", price: "USD 340 – 350", trend: "stable" as const },
      { city: "Pohang", product: "HRC", price: "KRW 720,000 – 730,000", trend: "down" as const },
    ],
  },
  {
    region: "Japan",
    flag: "🇯🇵",
    markets: [
      { city: "Japan FOB", product: "H2", price: "JPY 45,000 – 46,000", trend: "up" as const },
      { city: "Tokyo", product: "HMS", price: "JPY 42,000 – 43,000", trend: "stable" as const },
    ],
  },
  {
    region: "UAE / Middle East",
    flag: "🇦🇪",
    markets: [
      { city: "Jebel Ali", product: "HMS 1&2", price: "USD 355 – 360", trend: "stable" as const },
      { city: "Dubai CFR", product: "BILLET", price: "USD 450 – 455", trend: "down" as const },
      { city: "Jebel Ali", product: "REBAR", price: "AED 2,100 – 2,150", trend: "stable" as const },
    ],
  },
];

function TrendIcon({ trend }: { trend: "up" | "down" | "stable" }) {
  if (trend === "up") return <TrendingUp className="text-green-400" size={16} />;
  if (trend === "down") return <TrendingDown className="text-red-400" size={16} />;
  return <Minus className="text-blue-400" size={16} />;
}

function ExchangeRatesSection() {
  const { data, isLoading, isRefetching, refetch } = trpc.exchangeRates.getAll.useQuery(undefined, {
    staleTime: 5 * 60 * 1000,
    refetchInterval: 10 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="h-20 bg-gunmetal/50 animate-pulse" />
        ))}
      </div>
    );
  }

  const rates = data?.rates ?? [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-steel text-sm font-body">
            Base Currency: <span className="text-white font-semibold">USD (US Dollar)</span>
          </p>
          {data?.lastUpdated && (
            <p className="text-steel/60 text-xs mt-1">
              Last updated: {new Date(data.lastUpdated).toLocaleString()}
            </p>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isRefetching}
          className="border-border/30 text-steel hover:text-white bg-transparent"
        >
          <RefreshCw className={`mr-2 ${isRefetching ? "animate-spin" : ""}`} size={14} />
          Refresh
        </Button>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
      >
        {rates.map((rate) => (
          <motion.div
            key={rate.code}
            variants={fadeUp}
            className="flex items-center gap-3 p-4 bg-gunmetal/40 border border-border/20 hover:border-chlorophyll/30 transition-colors"
          >
            <span className="text-3xl">{rate.flag}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-white font-heading font-bold text-sm">{rate.country.toUpperCase()}</span>
                <span className="text-white font-heading font-bold text-base tabular-nums">
                  {rate.rate < 10
                    ? rate.rate.toFixed(4)
                    : rate.rate < 100
                    ? rate.rate.toFixed(2)
                    : rate.rate < 10000
                    ? rate.rate.toFixed(2)
                    : Math.round(rate.rate).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-steel text-xs font-body">{rate.code}</span>
                <span
                  className={`text-xs font-body tabular-nums ${
                    rate.changePercent > 0
                      ? "text-red-400"
                      : rate.changePercent < 0
                      ? "text-green-400"
                      : "text-steel"
                  }`}
                >
                  {rate.changePercent > 0 ? "▲" : rate.changePercent < 0 ? "▼" : "–"}{" "}
                  {Math.abs(rate.changePercent).toFixed(2)}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <p className="text-steel/50 text-xs mt-4 text-center font-body">
        Exchange rates are indicative and sourced from Yahoo Finance. For USD strengthening (rate goes up), the foreign currency is weakening.
      </p>
    </div>
  );
}

function RegionalInsightsSection() {
  return (
    <div>
      <p className="text-steel text-sm font-body mb-6">
        Regional metal market prices from key trading hubs around the world. Prices are indicative and updated weekly.
      </p>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-8"
      >
        {REGIONAL_DATA.map((region) => (
          <motion.div key={region.region} variants={fadeUp}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{region.flag}</span>
              <h3 className="font-heading text-2xl font-extrabold text-white">{region.region.toUpperCase()}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {region.markets.map((market, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gunmetal/40 border border-border/20 hover:border-chlorophyll/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-heading text-white font-bold text-sm">{market.city}</span>
                    <TrendIcon trend={market.trend} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-chlorophyll text-xs font-body font-semibold tracking-wider uppercase">
                      {market.product}
                    </span>
                    <span className="text-steel text-sm font-body tabular-nums">{market.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-8 p-4 bg-gunmetal/30 border border-border/20">
        <p className="text-steel/60 text-xs font-body">
          <strong className="text-steel">Note:</strong> Regional metal market prices are indicative and based on industry sources. 
          Prices may vary based on grade, quantity, delivery terms, and market conditions. 
          Last updated: March 2026. Contact us for current pricing and availability.
        </p>
      </div>
    </div>
  );
}

export default function MarketData() {
  useSEO({
    title: "Market Data & Exchange Rates | Icobo Group",
    description: "Access real-time commodity market data, global exchange rates, and metal trading indices. Stay informed with Icobo Group's market intelligence dashboard.",
    keywords: "commodity market data, exchange rates, metal trading indices, market intelligence, commodity prices"
  });
  const [activeTab, setActiveTab] = useState<TabKey>("exchange");

  return (
    <div className="min-h-screen bg-cream">
      <SiteNavbar />

      {/* Hero */}
      <section className="pt-24 lg:pt-32 pb-12 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px)' }} />
        <div className="container relative z-10">
          <a href="/" className="inline-flex items-center gap-2 text-steel hover:text-chlorophyll transition-colors mb-6 font-body text-sm">
            <ArrowLeft size={16} /> Back to Home
          </a>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-chlorophyll/10 flex items-center justify-center">
              <DollarSign className="text-chlorophyll" size={24} />
            </div>
            <div>
              <h1 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Market <span className="text-chlorophyll">Data</span>
              </h1>
            </div>
          </div>
          <p className="text-steel font-body text-lg max-w-2xl">
            Live currency exchange rates, LME metal prices, and regional market insights — all in one place for global commodity traders.
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="sticky top-16 lg:top-20 z-40 bg-gunmetal/95 backdrop-blur-md border-b border-border/30">
        <div className="container">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto no-scrollbar" style={{ WebkitOverflowScrolling: 'touch' }}>
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 font-heading text-xs sm:text-sm font-bold tracking-wide uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "border-chlorophyll text-chlorophyll"
                    : "border-transparent text-steel hover:text-white"
                }`}
              >
                <tab.icon size={14} className="shrink-0 sm:w-4 sm:h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-background">
        <div className="container">
          {activeTab === "exchange" && (
            <div>
              <h2 className="font-heading text-2xl lg:text-3xl font-extrabold text-white mb-2">
                Currency Exchange Rates
              </h2>
              <p className="text-steel font-body mb-8">
                Live USD exchange rates for major trading currencies worldwide.
              </p>
              <ExchangeRatesSection />
            </div>
          )}

          {activeTab === "lme" && (
            <div>
              <h2 className="font-heading text-2xl lg:text-3xl font-extrabold text-white mb-2">
                LME Metal Prices
              </h2>
              <p className="text-steel font-body mb-4">
                View detailed LME metal prices on our dedicated{" "}
                <a href="/prices" className="text-chlorophyll hover:underline font-semibold">
                  LME Prices page
                </a>
                .
              </p>
              <a href="/prices">
                <Button className="bg-chlorophyll text-navy font-heading font-bold hover:bg-chlorophyll/90 px-8">
                  <BarChart3 className="mr-2" size={18} />
                  View LME Prices
                </Button>
              </a>
            </div>
          )}

          {activeTab === "regional" && (
            <div>
              <h2 className="font-heading text-2xl lg:text-3xl font-extrabold text-white mb-2">
                Metal Market Insights
              </h2>
              <p className="text-steel font-body mb-8">
                Regional metal prices from key trading hubs across the globe.
              </p>
              <RegionalInsightsSection />
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
