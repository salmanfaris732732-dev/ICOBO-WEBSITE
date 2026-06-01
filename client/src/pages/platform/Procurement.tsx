import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  FileText, Plus, Zap, Loader2, Search, Filter,
  ChevronRight, AlertCircle, CheckCircle2, Clock, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Streamdown } from "streamdown";

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-gray-500/10 text-gray-400 border-gray-500/30",
  open: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  quoted: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  negotiating: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  awarded: "bg-[#00e676]/10 text-[#00e676] border-[#00e676]/30",
  closed: "bg-gray-500/10 text-gray-400 border-gray-500/30",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/30",
};

export default function Procurement() {
  const [showCreate, setShowCreate] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string | undefined>();
  const [selectedRfq, setSelectedRfq] = useState<number | null>(null);
  const [aiRecommendation, setAiRecommendation] = useState<string | null>(null);

  // Form state
  const [form, setForm] = useState({
    commodityName: "", quantity: "", unit: "MT", targetPrice: "",
    currency: "USD", deliveryTerms: "CIF", destinationPort: "", notes: "",
  });

  const { data: rfqs, isLoading, refetch } = trpc.platform.rfqs.list.useQuery(
    filterStatus ? { status: filterStatus } : {}
  );

  const createMutation = trpc.platform.rfqs.create.useMutation({
    onSuccess: () => {
      setShowCreate(false);
      setForm({ commodityName: "", quantity: "", unit: "MT", targetPrice: "", currency: "USD", deliveryTerms: "CIF", destinationPort: "", notes: "" });
      refetch();
    },
  });

  const aiRecommendMutation = trpc.platform.rfqs.aiRecommend.useMutation({
    onSuccess: (data) => {
      setAiRecommendation(data.recommendation);
    },
  });

  const handleCreate = () => {
    if (!form.commodityName || !form.quantity) return;
    createMutation.mutate(form);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText size={24} className="text-[#00e676]" />
            AI Procurement
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage RFQs with AI-powered supplier matching and recommendations
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
        >
          <Plus size={16} className="mr-2" /> New RFQ
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {["all", "open", "quoted", "negotiating", "awarded", "closed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status === "all" ? undefined : status)}
            className={`px-3 py-1.5 text-xs font-medium border transition-all ${
              (status === "all" && !filterStatus) || filterStatus === status
                ? "bg-[#00e676]/10 text-[#00e676] border-[#00e676]/30"
                : "bg-[#0d1117] text-gray-400 border-[#1e2a3a] hover:border-[#1e2a3a]/80"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Create RFQ Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1117] border border-[#1e2a3a] w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#1e2a3a]">
              <h2 className="text-lg font-semibold text-white">Create New RFQ</h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Commodity *</label>
                <input
                  value={form.commodityName}
                  onChange={(e) => setForm({ ...form, commodityName: e.target.value })}
                  placeholder="e.g., Copper Cathode, HMS 1&2"
                  className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Quantity *</label>
                  <input
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g., 5000"
                    className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Unit</label>
                  <select
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                  >
                    <option value="MT">MT (Metric Ton)</option>
                    <option value="KG">KG</option>
                    <option value="LBS">LBS</option>
                    <option value="BBL">BBL (Barrel)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Target Price</label>
                  <input
                    value={form.targetPrice}
                    onChange={(e) => setForm({ ...form, targetPrice: e.target.value })}
                    placeholder="e.g., 8500"
                    className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Currency</label>
                  <select
                    value={form.currency}
                    onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="AED">AED</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Delivery Terms</label>
                  <select
                    value={form.deliveryTerms}
                    onChange={(e) => setForm({ ...form, deliveryTerms: e.target.value })}
                    className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                  >
                    <option value="CIF">CIF</option>
                    <option value="FOB">FOB</option>
                    <option value="CFR">CFR</option>
                    <option value="EXW">EXW</option>
                    <option value="DDP">DDP</option>
                    <option value="DAP">DAP</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Destination Port</label>
                  <input
                    value={form.destinationPort}
                    onChange={(e) => setForm({ ...form, destinationPort: e.target.value })}
                    placeholder="e.g., Jebel Ali, Dubai"
                    className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  placeholder="Additional specifications or requirements..."
                  className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none resize-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#1e2a3a]">
              <Button variant="ghost" onClick={() => setShowCreate(false)} className="text-gray-400">
                Cancel
              </Button>
              <Button
                onClick={handleCreate}
                disabled={createMutation.isPending || !form.commodityName || !form.quantity}
                className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
              >
                {createMutation.isPending ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
                Create RFQ
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* RFQ List */}
      <div className="bg-[#0d1117] border border-[#1e2a3a]">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-[#00e676] animate-spin" />
          </div>
        ) : rfqs && rfqs.length > 0 ? (
          <div className="divide-y divide-[#1e2a3a]">
            {rfqs.map((rfq) => (
              <div
                key={rfq.id}
                className="p-5 hover:bg-[#1e2a3a]/20 transition-all cursor-pointer"
                onClick={() => setSelectedRfq(selectedRfq === rfq.id ? null : rfq.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-gray-500">{rfq.rfqNumber}</span>
                        <span className={`px-2 py-0.5 text-xs font-medium border ${STATUS_COLORS[rfq.status] || STATUS_COLORS.draft}`}>
                          {rfq.status}
                        </span>
                      </div>
                      <h3 className="text-white font-medium">{rfq.commodityName}</h3>
                      <p className="text-sm text-gray-400 mt-0.5">
                        {rfq.quantity} {rfq.unit} · {rfq.deliveryTerms || "TBD"} · {rfq.destinationPort || "TBD"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {rfq.targetPrice && (
                      <span className="text-sm text-gray-300">
                        {rfq.currency} {rfq.targetPrice}/MT
                      </span>
                    )}
                    <ChevronRight size={16} className={`text-gray-500 transition-transform ${selectedRfq === rfq.id ? "rotate-90" : ""}`} />
                  </div>
                </div>

                {/* Expanded Details */}
                {selectedRfq === rfq.id && (
                  <div className="mt-4 pt-4 border-t border-[#1e2a3a]">
                    <div className="flex items-center gap-3 mb-4">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAiRecommendation(null);
                          aiRecommendMutation.mutate({ rfqId: rfq.id });
                        }}
                        disabled={aiRecommendMutation.isPending}
                        className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
                      >
                        {aiRecommendMutation.isPending ? (
                          <Loader2 size={14} className="animate-spin mr-1" />
                        ) : (
                          <Zap size={14} className="mr-1" />
                        )}
                        AI Supplier Match
                      </Button>
                    </div>

                    {/* AI Recommendation */}
                    {(aiRecommendation || rfq.aiRecommendation) && (
                      <div className="p-4 bg-[#1e2a3a]/30 border border-[#00e676]/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap size={14} className="text-[#00e676]" />
                          <span className="text-xs font-medium text-[#00e676]">AI Recommendation</span>
                        </div>
                        <div className="prose prose-invert prose-sm max-w-none prose-p:text-gray-300 prose-li:text-gray-300">
                          <Streamdown>{aiRecommendation || rfq.aiRecommendation || ""}</Streamdown>
                        </div>
                      </div>
                    )}

                    {rfq.notes && (
                      <p className="text-sm text-gray-400 mt-3">
                        <span className="text-gray-500">Notes:</span> {rfq.notes}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <FileText size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No RFQs found</p>
            <p className="text-gray-500 text-sm mt-1">Create your first Request for Quotation</p>
            <Button
              onClick={() => setShowCreate(true)}
              className="mt-4 bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
            >
              <Plus size={16} className="mr-2" /> Create RFQ
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
