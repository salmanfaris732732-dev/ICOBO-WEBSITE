import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  Package, Plus, Loader2, Search, AlertTriangle, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const LOW_STOCK_THRESHOLD = 50;

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({
    commodityName: "", warehouse: "",
    quantity: "", unit: "MT", costPerUnit: "",
  });

  const { data: items, isLoading, refetch } = trpc.platform.inventory.list.useQuery({});

  const createMutation = trpc.platform.inventory.create.useMutation({
    onSuccess: () => { setShowCreate(false); resetForm(); refetch(); },
  });

  const resetForm = () => setForm({
    commodityName: "", warehouse: "",
    quantity: "", unit: "MT", costPerUnit: "",
  });

  const handleCreate = () => {
    if (!form.commodityName || !form.quantity) return;
    createMutation.mutate({
      commodityName: form.commodityName,
      warehouse: form.warehouse || undefined,
      quantity: form.quantity,
      unit: form.unit,
      costPerUnit: form.costPerUnit || undefined,
    });
  };

  const filtered = items?.filter((item) =>
    !search || item.commodityName.toLowerCase().includes(search.toLowerCase()) ||
    item.warehouse?.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockItems = items?.filter((i) => Number(i.quantity) < LOW_STOCK_THRESHOLD);
  const totalValue = items?.reduce((sum, i) => sum + Number(i.quantity) * Number(i.costPerUnit || 0), 0) ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Package size={24} className="text-orange-400" />
            Inventory Management
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Track stock levels, warehouse locations, and AI demand forecasting
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
        >
          <Plus size={16} className="mr-2" /> Add Item
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Total Items</p>
          <p className="text-2xl font-bold text-white mt-1">{items?.length ?? 0}</p>
        </div>
        <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Low Stock Alerts</p>
          <p className="text-2xl font-bold text-orange-400 mt-1">{lowStockItems?.length ?? 0}</p>
        </div>
        <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Total Est. Value</p>
          <p className="text-2xl font-bold text-[#00e676] mt-1">${totalValue.toLocaleString()}</p>
        </div>
        <div className="bg-[#0d1117] border border-[#1e2a3a] p-5">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Warehouses</p>
          <p className="text-2xl font-bold text-white mt-1">
            {new Set(items?.map(i => i.warehouse).filter(Boolean)).size || 0}
          </p>
        </div>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStockItems && lowStockItems.length > 0 && (
        <div className="bg-orange-500/10 border border-orange-500/30 p-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-orange-400 shrink-0" />
          <div>
            <p className="text-orange-400 font-medium text-sm">Low Stock Alert</p>
            <p className="text-gray-400 text-xs mt-0.5">
              {lowStockItems.length} item{lowStockItems.length > 1 ? "s" : ""} below {LOW_STOCK_THRESHOLD} units:{" "}
              {lowStockItems.map(i => i.commodityName).join(", ")}
            </p>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search inventory..."
          className="w-full bg-[#0d1117] border border-[#1e2a3a] text-white pl-10 pr-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
        />
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1117] border border-[#1e2a3a] w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-[#1e2a3a]">
              <h2 className="text-lg font-semibold text-white">Add Inventory Item</h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Commodity Name *</label>
                <input value={form.commodityName} onChange={(e) => setForm({ ...form, commodityName: e.target.value })} placeholder="e.g., HMS 1&2 Scrap" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Warehouse</label>
                <input value={form.warehouse} onChange={(e) => setForm({ ...form, warehouse: e.target.value })} placeholder="JAFZA Warehouse A" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Quantity *</label>
                  <input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="500" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Unit</label>
                  <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none">
                    <option value="MT">MT (Metric Ton)</option>
                    <option value="KG">KG</option>
                    <option value="LBS">LBS</option>
                    <option value="BBL">BBL (Barrel)</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Cost/Unit ($)</label>
                  <input type="number" value={form.costPerUnit} onChange={(e) => setForm({ ...form, costPerUnit: e.target.value })} placeholder="250" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#1e2a3a]">
              <Button variant="ghost" onClick={() => setShowCreate(false)} className="text-gray-400">Cancel</Button>
              <Button onClick={handleCreate} disabled={!form.commodityName || !form.quantity || createMutation.isPending} className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
                {createMutation.isPending ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
                Add Item
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Inventory Table */}
      <div className="bg-[#0d1117] border border-[#1e2a3a] overflow-x-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-[#00e676] animate-spin" />
          </div>
        ) : filtered && filtered.length > 0 ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1e2a3a] text-gray-400 text-xs uppercase tracking-wider">
                <th className="text-left p-4">Commodity</th>
                <th className="text-left p-4">Warehouse</th>
                <th className="text-right p-4">Quantity</th>
                <th className="text-right p-4">Cost/Unit</th>
                <th className="text-right p-4">Total Value</th>
                <th className="text-center p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const isLow = Number(item.quantity) < LOW_STOCK_THRESHOLD;
                const itemValue = Number(item.quantity) * Number(item.costPerUnit || 0);
                return (
                  <tr key={item.id} className="border-b border-[#1e2a3a]/50 hover:bg-[#1e2a3a]/20">
                    <td className="p-4 text-white font-medium">{item.commodityName}</td>
                    <td className="p-4 text-gray-400">{item.warehouse || "—"}</td>
                    <td className="p-4 text-right text-white font-mono">
                      {Number(item.quantity).toLocaleString()} {item.unit}
                    </td>
                    <td className="p-4 text-right text-gray-400 font-mono">
                      {item.costPerUnit ? `$${Number(item.costPerUnit).toLocaleString()}` : "—"}
                    </td>
                    <td className="p-4 text-right text-[#00e676] font-mono">
                      {itemValue > 0 ? `$${itemValue.toLocaleString()}` : "—"}
                    </td>
                    <td className="p-4 text-center">
                      {isLow ? (
                        <span className="px-2 py-0.5 text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/30">
                          Low Stock
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 text-xs font-medium bg-[#00e676]/10 text-[#00e676] border border-[#00e676]/30">
                          {item.status === "available" ? "In Stock" : item.status.replace(/_/g, " ")}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-16">
            <Package size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No inventory items</p>
            <p className="text-gray-500 text-sm mt-1">Add your first inventory item to start tracking</p>
            <Button onClick={() => setShowCreate(true)} className="mt-4 bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
              <Plus size={16} className="mr-2" /> Add Item
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
