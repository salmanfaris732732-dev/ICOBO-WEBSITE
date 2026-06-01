import { useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  Users, Plus, Loader2, Search, Globe, Mail, Phone,
  MapPin, Star, ChevronRight, X, Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const RATING_COLORS = ["", "text-red-400", "text-orange-400", "text-yellow-400", "text-[#00e676]", "text-[#00e676]"];

export default function Suppliers() {
  const [tab, setTab] = useState<"suppliers" | "buyers">("suppliers");
  const [showCreate, setShowCreate] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    companyName: "", contactPerson: "", email: "", phone: "",
    country: "", city: "", address: "", commodities: "",
    rating: "3", notes: "",
  });

  const { data: suppliers, isLoading: suppliersLoading, refetch: refetchSuppliers } =
    trpc.platform.suppliers.list.useQuery({});
  const { data: buyers, isLoading: buyersLoading, refetch: refetchBuyers } =
    trpc.platform.buyers.list.useQuery({});

  const createSupplierMutation = trpc.platform.suppliers.create.useMutation({
    onSuccess: () => { setShowCreate(false); resetForm(); refetchSuppliers(); },
  });
  const createBuyerMutation = trpc.platform.buyers.create.useMutation({
    onSuccess: () => { setShowCreate(false); resetForm(); refetchBuyers(); },
  });

  const resetForm = () => setForm({
    companyName: "", contactPerson: "", email: "", phone: "",
    country: "", city: "", address: "", commodities: "",
    rating: "3", notes: "",
  });

  const handleCreate = () => {
    if (!form.companyName) return;
    const data = {
      companyName: form.companyName,
      contactName: form.contactPerson || undefined,
      email: form.email || undefined,
      phone: form.phone || undefined,
      country: form.country || undefined,
      city: form.city || undefined,
      address: form.address || undefined,
      commodities: form.commodities ? form.commodities.split(",").map(s => s.trim()) : undefined,
      rating: parseInt(form.rating),
      notes: form.notes || undefined,
    };
    if (tab === "suppliers") {
      createSupplierMutation.mutate(data);
    } else {
      createBuyerMutation.mutate(data);
    }
  };

  const isLoading = tab === "suppliers" ? suppliersLoading : buyersLoading;
  const items = tab === "suppliers" ? suppliers : buyers;
  const filtered = items?.filter((item) =>
    !search || item.companyName.toLowerCase().includes(search.toLowerCase()) ||
    item.country?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users size={24} className="text-purple-400" />
            Suppliers & Buyers
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage your global network of suppliers and buyers
          </p>
        </div>
        <Button
          onClick={() => setShowCreate(true)}
          className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90"
        >
          <Plus size={16} className="mr-2" /> Add {tab === "suppliers" ? "Supplier" : "Buyer"}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 border-b border-[#1e2a3a]">
        <button
          onClick={() => setTab("suppliers")}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-all ${
            tab === "suppliers"
              ? "border-[#00e676] text-[#00e676]"
              : "border-transparent text-gray-400 hover:text-white"
          }`}
        >
          Suppliers ({suppliers?.length ?? 0})
        </button>
        <button
          onClick={() => setTab("buyers")}
          className={`pb-3 px-1 text-sm font-medium border-b-2 transition-all ${
            tab === "buyers"
              ? "border-[#00e676] text-[#00e676]"
              : "border-transparent text-gray-400 hover:text-white"
          }`}
        >
          Buyers ({buyers?.length ?? 0})
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${tab}...`}
          className="w-full bg-[#0d1117] border border-[#1e2a3a] text-white pl-10 pr-4 py-2.5 text-sm focus:border-[#00e676] outline-none"
        />
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#0d1117] border border-[#1e2a3a] w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#1e2a3a]">
              <h2 className="text-lg font-semibold text-white">
                Add New {tab === "suppliers" ? "Supplier" : "Buyer"}
              </h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Company Name *</label>
                <input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} placeholder="e.g., Global Metals Ltd" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Contact Person</label>
                  <input value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} placeholder="John Smith" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Email</label>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Phone</label>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+44 20 1234 5678" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Country</label>
                  <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="United Kingdom" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Commodities (comma-separated)</label>
                <input value={form.commodities} onChange={(e) => setForm({ ...form, commodities: e.target.value })} placeholder="Copper, Aluminium, HMS 1&2" className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none" />
              </div>
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Rating</label>
                <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="w-full bg-[#1e2a3a] border border-[#2d3a4a] text-white px-4 py-2.5 text-sm focus:border-[#00e676] outline-none">
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Below Average</option>
                  <option value="3">3 - Average</option>
                  <option value="4">4 - Good</option>
                  <option value="5">5 - Excellent</option>
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[#1e2a3a]">
              <Button variant="ghost" onClick={() => setShowCreate(false)} className="text-gray-400">Cancel</Button>
              <Button onClick={handleCreate} disabled={!form.companyName || createSupplierMutation.isPending || createBuyerMutation.isPending} className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
                {(createSupplierMutation.isPending || createBuyerMutation.isPending) ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
                Add {tab === "suppliers" ? "Supplier" : "Buyer"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      <div className="bg-[#0d1117] border border-[#1e2a3a]">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-[#00e676] animate-spin" />
          </div>
        ) : filtered && filtered.length > 0 ? (
          <div className="divide-y divide-[#1e2a3a]">
            {filtered.map((item) => (
              <div key={item.id} className="p-5 hover:bg-[#1e2a3a]/20 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-500/10 flex items-center justify-center shrink-0">
                      <Building2 size={20} className="text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{item.companyName}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        {item.country && (
                          <span className="flex items-center gap-1">
                            <Globe size={12} /> {item.country}
                          </span>
                        )}
                        {item.contactName && (
                          <span className="flex items-center gap-1">
                            <Users size={12} /> {item.contactName}
                          </span>
                        )}
                        {item.email && (
                          <span className="flex items-center gap-1">
                            <Mail size={12} /> {item.email}
                          </span>
                        )}
                      </div>
                      {('commodities' in item && item.commodities != null) ? (
                        <div className="flex items-center gap-1 mt-2 flex-wrap">
                          {(item.commodities as string[]).map((c: string, i: number) => (
                            <span key={i} className="px-2 py-0.5 text-xs bg-[#1e2a3a] text-gray-300 border border-[#2d3a4a]">
                              {c}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Number('rating' in item ? item.rating : 0) ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Users size={40} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No {tab} found</p>
            <p className="text-gray-500 text-sm mt-1">Add your first {tab === "suppliers" ? "supplier" : "buyer"}</p>
            <Button onClick={() => setShowCreate(true)} className="mt-4 bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
              <Plus size={16} className="mr-2" /> Add {tab === "suppliers" ? "Supplier" : "Buyer"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
