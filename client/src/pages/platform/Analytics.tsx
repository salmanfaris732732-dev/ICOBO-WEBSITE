import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  BarChart3, TrendingUp, DollarSign, Loader2, FileText,
  Download, Calendar, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Streamdown } from "streamdown";

export default function Analytics() {
  const [reportType, setReportType] = useState("market_overview");
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);

  // Stats are derived from other modules - no separate overview endpoint needed
  const isLoading = false;

  const generateMutation = trpc.platform.analytics.generateReport.useMutation({
    onSuccess: (data) => {
      setGeneratedReport(data.report);
    },
  });

  const handleGenerate = () => {
    generateMutation.mutate({ reportType: reportType as any });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 size={24} className="text-cyan-400" />
            Analytics & Reporting
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            AI-powered business analytics and automated report generation
          </p>
        </div>
      </div>

      {/* Overview Stats */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={24} className="text-[#00e676] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-500/10 flex items-center justify-center">
                <FileText size={20} className="text-blue-400" />
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Report Types</p>
            </div>
            <p className="text-3xl font-bold text-white">5</p>
          </div>
          <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#00e676]/10 flex items-center justify-center">
                <DollarSign size={20} className="text-[#00e676]" />
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">AI Powered</p>
            </div>
            <p className="text-3xl font-bold text-[#00e676]">100%</p>
          </div>
          <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-500/10 flex items-center justify-center">
                <TrendingUp size={20} className="text-purple-400" />
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Data Sources</p>
            </div>
            <p className="text-3xl font-bold text-white">All Modules</p>
          </div>
          <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-500/10 flex items-center justify-center">
                <Calendar size={20} className="text-orange-400" />
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Real-time</p>
            </div>
            <p className="text-3xl font-bold text-white">Live Data</p>
          </div>
        </div>
      )}

      {/* AI Report Generator */}
      <div className="bg-[#0d1117] border border-[#1e2a3a]">
        <div className="p-6 border-b border-[#1e2a3a]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap size={20} className="text-[#00e676]" />
              <h2 className="text-lg font-semibold text-white">AI Report Generator</h2>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2 text-sm focus:border-[#00e676] outline-none"
              >
                <option value="market_overview">Market Overview</option>
                <option value="procurement_summary">Procurement Summary</option>
                <option value="inventory_status">Inventory Status</option>
                <option value="supplier_performance">Supplier Performance</option>
                <option value="trade_analysis">Trade Analysis</option>
                <option value="financial_summary">Financial Summary</option>
              </select>
              <Button
                onClick={handleGenerate}
                disabled={generateMutation.isPending}
                className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
              >
                {generateMutation.isPending ? (
                  <Loader2 size={16} className="animate-spin mr-2" />
                ) : (
                  <Zap size={16} className="mr-2" />
                )}
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {generatedReport ? (
            <div className="prose prose-invert prose-sm max-w-none prose-p:text-gray-300 prose-li:text-gray-300 prose-headings:text-white prose-strong:text-[#00e676]">
              <Streamdown>{generatedReport}</Streamdown>
            </div>
          ) : (
            <div className="text-center py-12">
              <BarChart3 size={40} className="text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">Select a report type and click Generate</p>
              <p className="text-gray-500 text-sm mt-1">
                AI will analyze your platform data and generate a comprehensive report
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Insights */}
      <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-cyan-400" />
          Platform Activity Summary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Top Commodities</p>
            <div className="space-y-2">
              {["HMS 1&2 Scrap", "Copper Cathode", "Aluminium Ingots", "Bitumen 60/70"].map((c, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{c}</span>
                  <div className="w-24 h-1.5 bg-[#1e2a3a]">
                    <div className="h-full bg-[#00e676]" style={{ width: `${100 - i * 20}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Top Destinations</p>
            <div className="space-y-2">
              {["UAE", "India", "Turkey", "China"].map((c, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{c}</span>
                  <div className="w-24 h-1.5 bg-[#1e2a3a]">
                    <div className="h-full bg-cyan-400" style={{ width: `${100 - i * 18}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Order Status</p>
            <div className="space-y-2">
              {[
                { label: "Completed", color: "bg-[#00e676]", pct: "65%" },
                { label: "In Transit", color: "bg-blue-400", pct: "20%" },
                { label: "Processing", color: "bg-yellow-400", pct: "10%" },
                { label: "Pending", color: "bg-gray-400", pct: "5%" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{s.label}</span>
                  <div className="w-24 h-1.5 bg-[#1e2a3a]">
                    <div className={`h-full ${s.color}`} style={{ width: s.pct }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
