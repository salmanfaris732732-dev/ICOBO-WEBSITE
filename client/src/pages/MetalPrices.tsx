import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  ArrowLeft,
  BarChart3,
  Clock,
  Info,
  Globe,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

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
  visible: { transition: { staggerChildren: 0.08 } },
};

// Category icons and colors
const CATEGORY_CONFIG: Record<
  string,
  { gradient: string; accent: string; bg: string }
> = {
  "LME Base Metals": {
    gradient: "from-emerald-500/20 to-emerald-600/5",
    accent: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  "Ferrous Metals": {
    gradient: "from-orange-500/20 to-orange-600/5",
    accent: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  "Precious Metals": {
    gradient: "from-amber-500/20 to-amber-600/5",
    accent: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  "Coal & Energy": {
    gradient: "from-slate-500/20 to-slate-600/5",
    accent: "text-slate-300",
    bg: "bg-slate-500/10",
  },
  // Fallbacks for old category names
  "Base Metals": {
    gradient: "from-emerald-500/20 to-emerald-600/5",
    accent: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  Ferrous: {
    gradient: "from-orange-500/20 to-orange-600/5",
    accent: "text-orange-400",
    bg: "bg-orange-500/10",
  },
};

// Mini sparkline component
function Sparkline({
  data,
  width = 120,
  height = 40,
  positive,
}: {
  data: number[];
  width?: number;
  height?: number;
  positive: boolean | null;
}) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  const color =
    positive === null ? "#6b7280" : positive ? "#34d399" : "#f87171";

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatPrice(price: number | null, unit: string): string {
  if (price === null) return "—";
  if (unit === "USD/oz") {
    return price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  // USD/MT - show whole numbers or up to 2 decimals
  return price.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function formatChange(change: number | null): string {
  if (change === null) return "—";
  const sign = change >= 0 ? "+" : "";
  return `${sign}${change.toFixed(2)}`;
}

function formatPercent(pct: number | null): string {
  if (pct === null) return "—";
  const sign = pct >= 0 ? "+" : "";
  return `${sign}${pct.toFixed(2)}%`;
}


interface MetalPrice {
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
  lmeRef?: string;
}

function MetalCard({
  metal,
  expanded,
  onToggle,
}: {
  metal: MetalPrice;
  expanded: boolean;
  onToggle: () => void;
}) {
  const config = CATEGORY_CONFIG[metal.category] || CATEGORY_CONFIG["LME Base Metals"];
  const isPositive =
    metal.change !== null ? metal.change >= 0 : null;
  const historyCloses = metal.history.map((h) => h.close);

  return (
    <div
      className={`group border border-border/20 hover:border-chlorophyll/30 transition-all duration-300 bg-gray-100/40 cursor-pointer ${
        expanded ? "border-chlorophyll/40" : ""
      }`}
      onClick={onToggle}
    >
      {/* Main row */}
      <div className="p-5 lg:p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-xs font-body font-medium px-2 py-0.5 ${config.bg} ${config.accent} uppercase tracking-wider`}
              >
                {metal.category}
              </span>
            </div>
            <h3 className="font-heading text-xl lg:text-2xl font-bold text-navy">
              {metal.name}
            </h3>
            <p className="text-steel/60 font-body text-xs mt-0.5">
              {metal.lmeRef || metal.shortName || metal.symbol} · {metal.exchange || "LME"}
            </p>
          </div>
          <div className="text-right">
            {metal.price !== null ? (
              <>
                <div className="font-heading text-2xl lg:text-3xl font-extrabold text-navy">
                  ${formatPrice(metal.price, metal.unit)}
                </div>
                <div className="text-steel/60 font-body text-xs">
                  {metal.unit}
                </div>
              </>
            ) : (
              <div className="font-heading text-xl text-steel/40">
                Unavailable
              </div>
            )}
          </div>
        </div>

        {/* Change + Sparkline row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {metal.change !== null ? (
              <>
                <div
                  className={`flex items-center gap-1 px-2.5 py-1 ${
                    isPositive
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp size={14} />
                  ) : (
                    <TrendingDown size={14} />
                  )}
                  <span className="font-heading text-sm font-bold">
                    {formatChange(metal.change)}
                  </span>
                </div>
                <span
                  className={`font-heading text-sm font-bold ${
                    isPositive ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {formatPercent(metal.changePercent)}
                </span>
              </>
            ) : (
              <div className="flex items-center gap-1 px-2.5 py-1 bg-sand0/10 text-gray-400">
                <Minus size={14} />
                <span className="font-body text-xs">No change data</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Sparkline data={historyCloses} positive={isPositive} />
            {expanded ? (
              <ChevronUp size={16} className="text-steel/40" />
            ) : (
              <ChevronDown size={16} className="text-steel/40" />
            )}
          </div>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && metal.price !== null && (
        <div className="border-t border-border/20 px-5 lg:px-6 py-4 bg-sand">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <div className="text-steel/50 font-body text-xs uppercase tracking-wider mb-1">
                Day High
              </div>
              <div className="font-heading text-sm font-bold text-navy">
                ${formatPrice(metal.dayHigh, metal.unit)}
              </div>
            </div>
            <div>
              <div className="text-steel/50 font-body text-xs uppercase tracking-wider mb-1">
                Day Low
              </div>
              <div className="font-heading text-sm font-bold text-navy">
                ${formatPrice(metal.dayLow, metal.unit)}
              </div>
            </div>
            <div>
              <div className="text-steel/50 font-body text-xs uppercase tracking-wider mb-1">
                52W High
              </div>
              <div className="font-heading text-sm font-bold text-navy">
                ${formatPrice(metal.fiftyTwoWeekHigh, metal.unit)}
              </div>
            </div>
            <div>
              <div className="text-steel/50 font-body text-xs uppercase tracking-wider mb-1">
                52W Low
              </div>
              <div className="font-heading text-sm font-bold text-navy">
                ${formatPrice(metal.fiftyTwoWeekLow, metal.unit)}
              </div>
            </div>
          </div>
          {metal.lastUpdated && (
            <div className="mt-3 flex items-center gap-1.5 text-steel/40 font-body text-xs">
              <Clock size={12} />
              Last updated:{" "}
              {new Date(metal.lastUpdated).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function MetalPrices() {
  useSEO({
    title: "LME Metal Prices | Icobo Group — Live Commodity Rates",
    description: "Track live LME metal prices for aluminium, copper, zinc, nickel, lead and tin. Real-time commodity rates and market data from Icobo Group.",
    keywords: "LME prices, metal prices today, aluminium price, copper price, commodity rates, live metal market"
  });
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const {
    data,
    isLoading,
    error,
    refetch,
    isFetching,
  } = trpc.metalPrices.getAll.useQuery(undefined, {
    refetchInterval: 5 * 60 * 1000, // Auto-refresh every 5 minutes
    staleTime: 4 * 60 * 1000,
  });

  const categories = useMemo(() => {
    if (!data?.prices) return [];
    const cats = Array.from(new Set(data.prices.map((p) => p.category)));
    return ["all", ...cats];
  }, [data?.prices]);

  const filteredPrices = useMemo(() => {
    if (!data?.prices) return [];
    if (activeCategory === "all") return data.prices;
    return data.prices.filter((p) => p.category === activeCategory);
  }, [data?.prices, activeCategory]);

  const summaryStats = useMemo(() => {
    if (!data?.prices) return { up: 0, down: 0, unchanged: 0 };
    let up = 0,
      down = 0,
      unchanged = 0;
    for (const p of data.prices) {
      if (p.change === null) unchanged++;
      else if (p.change > 0) up++;
      else if (p.change < 0) down++;
      else unchanged++;
    }
    return { up, down, unchanged };
  }, [data?.prices]);

  return (
    <div className="min-h-screen">
      <SiteNavbar variant="transparent" />

      {/* Hero */}
      <section className="relative pt-24 lg:pt-32 pb-12 lg:pb-16 bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px)",
            }}
          />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <a
                href="/"
                className="text-steel hover:text-chlorophyll transition-colors font-body text-sm flex items-center gap-1"
              >
                <ArrowLeft size={14} /> Home
              </a>
              <span className="text-steel/30">/</span>
              <span className="text-chlorophyll font-body text-sm">
                LME Prices
              </span>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <BarChart3 className="text-chlorophyll" size={28} />
                  <span className="text-chlorophyll font-heading text-sm font-bold tracking-widest uppercase">
                    LME Market Data
                  </span>
                </div>
                <h1 className="font-heading text-4xl lg:text-6xl font-extrabold text-white leading-tight">
                  LME{" "}
                  <span className="text-chlorophyll">Metal Prices</span>
                </h1>
                <p className="text-steel font-body text-lg mt-3 max-w-2xl">
                  Live indicative prices for LME base metals, ferrous metals, coal, and precious metals. 
                  All base metal prices quoted in USD/MT following LME convention. 
                  Data updated every 5 minutes during trading hours.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  className="border-steel/30 text-white font-heading font-bold bg-transparent hover:bg-gray-100"
                  onClick={() => refetch()}
                  disabled={isFetching}
                >
                  <RefreshCw
                    size={16}
                    className={`mr-2 ${isFetching ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>
              </div>
            </motion.div>

            {/* Summary bar */}
            {data && (
              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20">
                  <TrendingUp size={14} className="text-emerald-400" />
                  <span className="font-heading text-sm font-bold text-emerald-400">
                    {summaryStats.up} Up
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20">
                  <TrendingDown size={14} className="text-red-400" />
                  <span className="font-heading text-sm font-bold text-red-400">
                    {summaryStats.down} Down
                  </span>
                </div>
                {data.lastFetched && (
                  <div className="flex items-center gap-1.5 text-steel/50 font-body text-xs ml-auto">
                    <Clock size={12} />
                    Updated:{" "}
                    {new Date(data.lastFetched).toLocaleString("en-US", {
                      timeStyle: "short",
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-gray-100 border-y border-border/20 sticky top-16 lg:top-20 z-40">
        <div className="container py-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 font-heading text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? "bg-chlorophyll text-navy"
                    : "bg-transparent text-steel hover:text-navy border border-stone hover:border-chlorophyll/30"
                }`}
              >
                {cat === "all" ? "All Metals" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Prices Grid */}
      <section className="py-12 lg:py-16 bg-sand">
        <div className="container">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 13 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-border/20 bg-gray-100/40 p-6"
                >
                  <div className="animate-pulse">
                    <div className="h-4 w-20 bg-border/30 mb-3" />
                    <div className="h-6 w-32 bg-border/30 mb-2" />
                    <div className="h-3 w-24 bg-border/20 mb-6" />
                    <div className="flex justify-between items-end">
                      <div className="h-8 w-28 bg-border/30" />
                      <div className="h-10 w-24 bg-border/20" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <Info className="text-red-400" size={28} />
              </div>
              <h3 className="font-heading text-xl font-bold text-navy mb-2">
                Unable to Load Prices
              </h3>
              <p className="text-steel font-body mb-6">
                There was an error fetching metal prices. Please try again.
              </p>
              <Button
                onClick={() => refetch()}
                className="bg-chlorophyll text-navy font-heading font-bold"
              >
                <RefreshCw size={16} className="mr-2" />
                Retry
              </Button>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredPrices.map((metal) => (
                <motion.div key={metal.symbol} variants={fadeUp}>
                  <MetalCard
                    metal={metal}
                    expanded={expandedCard === metal.symbol}
                    onToggle={() =>
                      setExpandedCard(
                        expandedCard === metal.symbol ? null : metal.symbol
                      )
                    }
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-navy border-t border-border/20">
        <div className="container">
          <div className="flex items-start gap-3 max-w-4xl">
            <Info size={16} className="text-steel/40 shrink-0 mt-0.5" />
            <div>
              <p className="text-steel/50 font-body text-xs leading-relaxed">
                <strong className="text-steel/70">Disclaimer:</strong>{" "}
                {data?.disclaimer ||
                  "Prices shown are indicative commodity futures and ETN prices that closely track LME (London Metal Exchange) settlement prices. Base metal prices are quoted in USD/MT following LME convention. For official LME settlement prices, please visit lme.com. Precious metals reference LBMA prices. Data refreshed every 5 minutes during trading hours."}
              </p>
              <p className="text-steel/40 font-body text-xs mt-2">
                Source: {data?.source || "LME & Global Commodity Exchanges"} | For official LME settlement prices visit{" "}
                <a
                  href="https://www.lme.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-chlorophyll/60 hover:text-chlorophyll underline"
                >
                  lme.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
