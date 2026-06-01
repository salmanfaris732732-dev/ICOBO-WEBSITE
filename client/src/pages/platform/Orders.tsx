import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  Package, Plus, Loader2, ChevronRight, X, Truck,
  CheckCircle2, Clock, AlertCircle, DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  confirmed: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  processing: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  shipped: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  in_transit: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  delivered: "bg-[#00e676]/10 text-[#00e676] border-[#00e676]/30",
  completed: "bg-[#00e676]/10 text-[#00e676] border-[#00e676]/30",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/30",
};

const PAYMENT_COLORS: Record<string, string> = {
  unpaid: "text-red-400",
  partial: "text-yellow-400",
  paid: "text-[#00e676]",
  overdue: "text-red-500",
};

export default function Orders() {
  const [showCreate, setShowCreate] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string | undefined>();
  const [selectedOrder, setSelectedOrder] = useState<number | null>(null);

  const [form, setForm] = useState({
    commodityName: "", quantity: "", unit: "MT", pricePerUnit: "",
    currency: "USD", totalAmount: "", deliveryTerms: "CIF",
    originPort: "", destinationPort: "", paymentTerms: "", notes: "",
  });

  const { data: orders, isLoading, refetch } = trpc.platform.orders.list.useQuery(
    filterStatus ? { status: filterStatus } : {}
  );

  const createMutation = trpc.platform.orders.create.useMutation({
    onSuccess: () => {
      setShowCreate(false);
      setForm({ commodityName: "", quantity: "", unit: "MT", pricePerUnit: "", currency: "USD", totalAmount: "", deliveryTerms: "CIF", originPort: "", destinationPort: "", paymentTerms: "", notes: "" });
      refetch();
    },
  });

  const handleCreate = () => {
    if (!form.commodityName || !form.quantity || !form.pricePerUnit || !form.totalAmount) return;
    createMutation.mutate(form);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Package size={24} className="text-blue-400" />
            Orders & Trade Management
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Track orders, shipments, and contracts from inquiry to delivery
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
        >
          <Plus size={16} className="mr-2" /> New Order
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {["all", "pending", "confirmed", "processing", "shipped", "in_transit", "delivered", "completed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status === "all" ? undefined : status)}
            className={`px-3 py-1.5 text-xs font-medium border transition-all ${
              (status === "all" && !filterStatus) || filterStatus === status
                ? "bg-[#00e676]/10 text-[#00e676] border-[#00e676]/30"
                : "bg-[#0d1117] text-gray-400 border-[#1e2a3a] hover:border-[#1e2a3a]/80"
            }`}
          >
            {status.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {/* Create Order Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1117] border border-[#1e2a3a] w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#1e2a3a]">
              <h2 className="text-lg font-semibold text-white">Create New Order</h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Commodity *</label>
                <input value={form.commodityName} onChange={(e) => setForm({ ...form, commodityName: e.target.value })} placeholder="e.g., Copper Cathode Grade A" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Quantity *</label>
                  <input value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="5000" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Price/Unit *</label>
                  <input value={form.pricePerUnit} onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })} placeholder="8500" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Total *</label>
                  <input value={form.totalAmount} onChange={(e) => setForm({ ...form, totalAmount: e.target.value })} placeholder="42500000" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Origin Port</label>
                  <input value={form.originPort} onChange={(e) => setForm({ ...form, originPort: e.target.value })} placeholder="e.g., Felixstowe, UK" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Destination Port</label>
                  <input value={form.destinationPort} onChange={(e) => setForm({ ...form, destinationPort: e.target.value })} placeholder="e.g., Jebel Ali, Dubai" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Payment Terms</label>
                <input value={form.paymentTerms} onChange={(e) => setForm({ ...form, paymentTerms: e.target.value })} placeholder="e.g., LC at sight, TT 30 days" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#1e2a3a]">
              <Button variant="ghost" onClick={() => setShowCreate(false)} className="text-gray-400">Cancel</Button>
              <Button onClick={handleCreate} disabled={createMutation.isPending || !form.commodityName || !form.quantity || !form.pricePerUnit || !form.totalAmount} className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
                {createMutation.isPending ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
                Create Order
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="bg-[#0d1117] border border-[#1e2a3a]">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-[#00e676] animate-spin" />
          </div>
        ) : orders && orders.length > 0 ? (
          <div className="divide-y divide-[#1e2a3a]">
            {orders.map((order) => (
              <div key={order.id} className="p-5 hover:bg-[#1e2a3a]/20 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-gray-500">{order.orderNumber}</span>
                      <span className={`px-2 py-0.5 text-xs font-medium border ${STATUS_COLORS[order.status] || STATUS_COLORS.pending}`}>
                        {order.status.replace(/_/g, " ")}
                      </span>
                      <span className={`text-xs font-medium ${PAYMENT_COLORS[order.paymentStatus || "unpaid"]}`}>
                        <DollarSign size={10} className="inline" /> {order.paymentStatus || "unpaid"}
                      </span>
                    </div>
                    <h3 className="text-white font-medium">{order.commodityName}</h3>
                    <p className="text-sm text-gray-400 mt-0.5">
                      {order.quantity} {order.unit} · {order.currency} {order.pricePerUnit}/MT · Total: {order.currency} {order.totalAmount}
                    </p>
                    {order.originPort && order.destinationPort && (
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <Truck size={12} /> {order.originPort} → {order.destinationPort}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Package size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No orders found</p>
            <p className="text-gray-500 text-sm mt-1">Create your first trade order</p>
            <Button onClick={() => setShowCreate(true)} className="mt-4 bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
              <Plus size={16} className="mr-2" /> Create Order
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
