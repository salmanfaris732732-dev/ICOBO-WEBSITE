import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  BarChart3, Package, Users, Truck, FileText, TrendingUp,
  ArrowUpRight, ArrowDownRight, Activity, Clock, Zap,
  Globe, AlertTriangle, CheckCircle2, Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

function StatCard({
  title, value, subtitle, icon: Icon, trend, trendValue, color,
}: {
  title: string; value: string | number; subtitle?: string;
  icon: any; trend?: "up" | "down" | "neutral"; trendValue?: string; color: string;
}) {
  return (
    <div className="bg-[#0d1117] border border-[#1e2a3a] p-6 hover:border-[#00e676]/30 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium ${
            trend === "up" ? "text-[#00e676]" : trend === "down" ? "text-red-400" : "text-gray-400"
          }`}>
            {trend === "up" ? <ArrowUpRight size={14} /> : trend === "down" ? <ArrowDownRight size={14} /> : null}
            {trendValue}
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm text-gray-400">{title}</div>
      {subtitle && <div className="text-xs text-gray-500 mt-1">{subtitle}</div>}
    </div>
  );
}

function ActivityItem({ action, description, time }: { action: string; description: string; time: string }) {
  const getIcon = () => {
    if (action.includes("order")) return <Package size={14} className="text-blue-400" />;
    if (action.includes("rfq")) return <FileText size={14} className="text-[#00e676]" />;
    if (action.includes("supplier")) return <Users size={14} className="text-purple-400" />;
    if (action.includes("shipment")) return <Truck size={14} className="text-orange-400" />;
    if (action.includes("document")) return <FileText size={14} className="text-cyan-400" />;
    if (action.includes("ai")) return <Zap size={14} className="text-yellow-400" />;
    return <Activity size={14} className="text-gray-400" />;
  };

  return (
    <div className="flex items-start gap-3 py-3 border-b border-[#1e2a3a] last:border-0">
      <div className="w-7 h-7 bg-[#1e2a3a] flex items-center justify-center shrink-0 mt-0.5">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-200 truncate">{description}</p>
        <p className="text-xs text-gray-500 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, href, color }: { icon: any; label: string; href: string; color: string }) {
  return (
    <Link href={href}>
      <button className="flex items-center gap-3 w-full p-3 bg-[#0d1117] border border-[#1e2a3a] hover:border-[#00e676]/30 transition-all text-left">
        <div className={`w-8 h-8 flex items-center justify-center ${color}`}>
          <Icon size={16} />
        </div>
        <span className="text-sm text-gray-200 font-medium">{label}</span>
      </button>
    </Link>
  );
}

export default function PlatformDashboard() {
  const { user } = useAuth();
  const { data: stats, isLoading } = trpc.platform.dashboard.stats.useQuery();
  const { data: activity } = trpc.platform.dashboard.recentActivity.useQuery({ limit: 10 });

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {greeting()}, {user?.name?.split(" ")[0] || "there"}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Here's what's happening across your supply chain today
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/platform/ai">
            <Button className="bg-[#00e676] text-[#0a0e14] font-semibold hover:bg-[#00e676]/90">
              <Zap size={16} className="mr-2" /> Ask Icobo AI
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-[#0d1117] border border-[#1e2a3a] p-6 animate-pulse">
              <div className="w-10 h-10 bg-[#1e2a3a] mb-4" />
              <div className="h-6 bg-[#1e2a3a] w-16 mb-2" />
              <div className="h-4 bg-[#1e2a3a] w-24" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard
            title="Total Orders"
            value={stats?.totalOrders ?? 0}
            icon={Package}
            color="bg-blue-500/10 text-blue-400"
            trend="up"
            trendValue="+12%"
          />
          <StatCard
            title="Active RFQs"
            value={stats?.activeRfqs ?? 0}
            icon={FileText}
            color="bg-[#00e676]/10 text-[#00e676]"
            trend="up"
            trendValue="+5"
          />
          <StatCard
            title="Suppliers"
            value={stats?.totalSuppliers ?? 0}
            icon={Users}
            color="bg-purple-500/10 text-purple-400"
          />
          <StatCard
            title="Buyers"
            value={stats?.totalBuyers ?? 0}
            icon={Globe}
            color="bg-cyan-500/10 text-cyan-400"
          />
          <StatCard
            title="In Transit"
            value={stats?.pendingShipments ?? 0}
            icon={Truck}
            color="bg-orange-500/10 text-orange-400"
          />
          <StatCard
            title="Inventory"
            value={`${stats?.totalInventory ?? 0} MT`}
            icon={BarChart3}
            color="bg-yellow-500/10 text-yellow-400"
          />
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2 bg-[#0d1117] border border-[#1e2a3a] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Activity size={18} className="text-[#00e676]" />
              Recent Activity
            </h2>
            <span className="text-xs text-gray-500">Last 24 hours</span>
          </div>
          {activity && activity.length > 0 ? (
            <div>
              {activity.map((item, i) => (
                <ActivityItem
                  key={i}
                  action={item.action}
                  description={item.description || item.action}
                  time={new Date(item.createdAt).toLocaleString()}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Activity size={40} className="text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No recent activity</p>
              <p className="text-gray-500 text-xs mt-1">
                Start by creating an RFQ or adding a supplier
              </p>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Zap size={18} className="text-[#00e676]" />
              Quick Actions
            </h2>
            <div className="space-y-2">
              <QuickAction icon={FileText} label="Create New RFQ" href="/platform/procurement" color="bg-[#00e676]/10 text-[#00e676]" />
              <QuickAction icon={Package} label="New Order" href="/platform/orders" color="bg-blue-500/10 text-blue-400" />
              <QuickAction icon={Users} label="Add Supplier" href="/platform/suppliers" color="bg-purple-500/10 text-purple-400" />
              <QuickAction icon={TrendingUp} label="Market Analysis" href="/platform/intelligence" color="bg-cyan-500/10 text-cyan-400" />
              <QuickAction icon={FileText} label="Upload Document" href="/platform/documents" color="bg-orange-500/10 text-orange-400" />
              <QuickAction icon={BarChart3} label="Generate Report" href="/platform/analytics" color="bg-yellow-500/10 text-yellow-400" />
            </div>
          </div>

          {/* AI Insights Preview */}
          <div className="bg-[#0d1117] border border-[#1e2a3a] p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Zap size={18} className="text-yellow-400" />
              AI Insights
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-[#1e2a3a]/50 border border-[#1e2a3a]">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle size={12} className="text-yellow-400" />
                  <span className="text-xs font-medium text-yellow-400">Market Alert</span>
                </div>
                <p className="text-xs text-gray-300">
                  LME Copper prices showing upward momentum. Consider locking in procurement contracts.
                </p>
              </div>
              <div className="p-3 bg-[#1e2a3a]/50 border border-[#1e2a3a]">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 size={12} className="text-[#00e676]" />
                  <span className="text-xs font-medium text-[#00e676]">Recommendation</span>
                </div>
                <p className="text-xs text-gray-300">
                  Aluminium scrap inventory is below optimal levels. AI recommends restocking 500 MT.
                </p>
              </div>
            </div>
            <Link href="/platform/intelligence">
              <Button variant="ghost" size="sm" className="w-full mt-3 text-[#00e676] hover:bg-[#00e676]/10">
                View All Insights
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
