import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  TrendingUp, Zap, Globe, AlertTriangle, BarChart3,
  ArrowRight, Loader2, RefreshCw, ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Streamdown } from "streamdown";

const COMMODITIES = [
  "Copper", "Aluminium", "Steel Scrap", "Zinc", "Nickel", "Lead",
  "Tin", "Iron Ore", "Ferro Silicon", "Ferro Manganese",
  "Stainless Steel Scrap", "Bitumen", "Caustic Soda", "Sulphur",
];

const ANALYSIS_TYPES = [
  { id: "price_forecast", label: "Price Forecast", icon: TrendingUp, color: "text-[#00e676]" },
  { id: "market_overview", label: "Market Overview", icon: Globe, color: "text-blue-400" },
  { id: "supply_chain_risk", label: "Supply Chain Risk", icon: AlertTriangle, color: "text-yellow-400" },
  { id: "trade_flow", label: "Trade Flow Analysis", icon: BarChart3, color: "text-purple-400" },
] as const;

export default function MarketIntelligence() {
  const [selectedCommodity, setSelectedCommodity] = useState("Copper");
  const [selectedType, setSelectedType] = useState<typeof ANALYSIS_TYPES[number]["id"]>("price_forecast");
  const [analysis, setAnalysis] = useState<string | null>(null);

  const { data: insights, isLoading: insightsLoading } = trpc.platform.marketIntelligence.insights.useQuery({});

  const analyzeMutation = trpc.platform.marketIntelligence.analyze.useMutation({
    onSuccess: (data) => {
      setAnalysis(data.analysis);
    },
  });

  const handleAnalyze = () => {
    setAnalysis(null);
    analyzeMutation.mutate({
      commodity: selectedCommodity,
      analysisType: selectedType,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <TrendingUp size={24} className="text-[#00e676]" />
          AI Market Intelligence
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          AI-powered market analysis, price forecasting, and trade insights
        </p>
      </div>

      {/* Analysis Controls */}
      <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Generate Analysis</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {/* Commodity Select */}
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Commodity</label>
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
            >
              {COMMODITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Analysis Type */}
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Analysis Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
            >
              {ANALYSIS_TYPES.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Generate Button */}
          <div className="flex items-end">
            <Button
              onClick={handleAnalyze}
              disabled={analyzeMutation.isPending}
              className="w-full bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90 py-2.5"
            >
              {analyzeMutation.isPending ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" /> Analyzing...
                </>
              ) : (
                <>
                  <Zap size={16} className="mr-2" /> Generate Analysis
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Analysis Result */}
      {(analysis || analyzeMutation.isPending) && (
        <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Zap size={18} className="text-[#00e676]" />
              {selectedCommodity} — {ANALYSIS_TYPES.find(t => t.id === selectedType)?.label}
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAnalyze}
              disabled={analyzeMutation.isPending}
              className="text-gray-400 hover:text-white"
            >
              <RefreshCw size={14} className="mr-1" /> Regenerate
            </Button>
          </div>
          {analyzeMutation.isPending ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <Loader2 size={32} className="text-[#00e676] animate-spin mx-auto mb-3" />
                <p className="text-gray-400 text-sm">AI is analyzing market data...</p>
                <p className="text-gray-500 text-xs mt-1">This may take 10-20 seconds</p>
              </div>
            </div>
          ) : analysis ? (
            <div className="prose prose-invert prose-sm max-w-none prose-headings:text-white prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-[#00e676]">
              <Streamdown>{analysis}</Streamdown>
            </div>
          ) : null}
        </div>
      )}

      {/* Analysis Type Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {ANALYSIS_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => {
              setSelectedType(type.id);
              setAnalysis(null);
            }}
            className={`p-5 bg-[#0d1117] border text-left transition-all ${
              selectedType === type.id
                ? "border-[#00e676]/50 bg-[#00e676]/5"
                : "border-[#1e2a3a] hover:border-[#1e2a3a]/80"
            }`}
          >
            <type.icon size={24} className={type.color + " mb-3"} />
            <h3 className="text-white font-semibold text-sm mb-1">{type.label}</h3>
            <p className="text-gray-500 text-xs">
              {type.id === "price_forecast" && "AI-powered price predictions with confidence levels"}
              {type.id === "market_overview" && "Comprehensive supply/demand dynamics analysis"}
              {type.id === "supply_chain_risk" && "Risk assessment with mitigation strategies"}
              {type.id === "trade_flow" && "Global trade routes and emerging opportunities"}
            </p>
          </button>
        ))}
      </div>

      {/* Recent Insights */}
      <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent AI Insights</h2>
        {insightsLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 size={24} className="text-[#00e676] animate-spin" />
          </div>
        ) : insights && insights.length > 0 ? (
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div key={i} className="p-4 bg-[#1e2a3a]/30 border border-[#1e2a3a] hover:border-[#1e2a3a]/80 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#00e676] uppercase tracking-wider">
                    {insight.type.replace(/_/g, " ")}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(insight.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-white mb-1">{insight.title}</h3>
                <p className="text-xs text-gray-400 line-clamp-2">{insight.content.substring(0, 200)}...</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <TrendingUp size={32} className="text-gray-600 mx-auto mb-2" />
            <p className="text-gray-400 text-sm">No insights yet</p>
            <p className="text-gray-500 text-xs mt-1">Generate your first market analysis above</p>
          </div>
        )}
      </div>
    </div>
  );
}
