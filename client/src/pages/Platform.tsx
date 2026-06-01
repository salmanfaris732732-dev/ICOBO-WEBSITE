import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  Globe,
  Recycle,
  ArrowRight,
  ChevronDown,
  Zap,
  BarChart3,
  Shield,
  FileText,
  TrendingUp,
  Search,
  MessageSquare,
  Truck,
  Layers,
  Activity,
  Target,
  Network,
  CircleDot,
  ArrowUpRight,
  Check,
  XCircle,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

/*
 * DESIGN: "The Flow" — Fluid Kinetic Design
 * Philosophy: "Control the flow, the profit follows"
 * Colors: Charcoal (#1A1A2E) + chrome/silver gradients + emerald (#10B981)
 * Typography: Space Grotesk (headlines) + DM Sans (body)
 * Signature: Flowing connection lines, liquid metal gradients, platform mockups
 */

const PLATFORM_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/hero-shipping-port-JpGvMckRqZFZUfaXwT4fz8.webp";
const PLATFORM_DASHBOARD = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/platform-dashboard-mockup-CpGDRHZJTQ8SKjPVjt6rBa.webp";
const PLATFORM_FLOW = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/global-trade-map-GMrSUDRDUdeMPx5g3rkWvz.webp";
const PLATFORM_MARKETPLACE = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/products-recycled-metals-DgpHDXTPRo3wrQVujY52Ho.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};


/* ─── Hero Section ─── */
function PlatformHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={PLATFORM_HERO}
          alt="Global materials supply platform"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d1a]/98 via-[#0d0d1a]/90 to-[#0d0d1a]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-transparent to-transparent" />
      </div>

      <div className="container relative z-10 pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-body font-medium tracking-widest uppercase">
              <Activity size={14} />
              Coming Soon
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-5xl sm:text-6xl lg:text-[5.5rem] font-extrabold text-white leading-[0.95] tracking-tight mb-8"
          >
            Control the
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
              Flow
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-gray-400 font-body leading-relaxed max-w-xl mb-4"
          >
            The world's first integrated platform for global metal scrap trading.
            Manage procurement. Track shipments. Deliver to buyers.
            Control the flow — domestically and internationally.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base text-gray-500 font-body italic mb-10 max-w-lg"
          >
            "Don't chase profit. Control the flow. The profit will come."
            <span className="text-emerald-400 not-italic"> — Salman Faris, CEO</span>
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <a href="/app">
              <Button
                size="lg"
                className="bg-emerald-500 text-white font-heading font-bold text-base px-8 py-6 hover:bg-emerald-400"
              >
                Explore Platform <ArrowRight className="ml-2" size={18} />
              </Button>
            </a>
            <a href="#features">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 text-white font-heading font-bold text-base px-8 py-6 hover:bg-cream/5 bg-transparent"
              >
                See Features
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="text-emerald-400" size={32} />
      </motion.div>
    </section>
  );
}

/* ─── Vision Section ─── */
function VisionSection() {
  return (
    <section id="vision" className="py-24 lg:py-32 bg-[#0d0d1a] relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-6 block"
          >
            Our Philosophy
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="font-heading text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-8"
          >
            In Metal Scrap, the{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Flow Is Everything
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-400 font-body text-lg lg:text-xl leading-relaxed mb-12 max-w-3xl mx-auto"
          >
            The metal scrap industry moves over $435 billion globally every year. But the real value
            isn't in individual transactions — it's in controlling the flow of materials from source
            to destination, across every country, every port, every smelter. When you control the
            flow, you control the market.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="relative aspect-[16/9] max-w-4xl mx-auto overflow-hidden border border-white/10"
          >
            <img
              src={PLATFORM_FLOW}
              alt="Global metal scrap flow visualization"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-heading text-lg font-bold">Global Flow Visualization</p>
              <p className="text-gray-400 font-body text-sm">Real-time tracking of metal scrap movement across 5 continents</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Flow Pipeline Section ─── */
function FlowPipeline() {
  const steps = [
    { icon: Search, title: "Source", desc: "Procure quality scrap metal globally and domestically", color: "from-emerald-500 to-emerald-600" },
    { icon: FileText, title: "Document", desc: "Automated LC, B/L, PSI, and trade documentation", color: "from-teal-500 to-teal-600" },
    { icon: Truck, title: "Ship", desc: "Track containerized cargo across international routes", color: "from-cyan-500 to-cyan-600" },
    { icon: Target, title: "Deliver", desc: "Verified delivery to smelters, foundries, and mills", color: "from-emerald-500 to-emerald-600" },
    { icon: Recycle, title: "Recycle", desc: "Close the loop — waste becomes resource", color: "from-green-500 to-green-600" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#111122] relative">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
            The Flow Pipeline
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-6">
            From Source to <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Recycling</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 font-body text-lg max-w-2xl mx-auto">
            Our platform manages the entire lifecycle of metal scrap — from sourcing to final recycling — in one unified system.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-0"
        >
          {steps.map((step, i) => (
            <motion.div key={step.title} variants={fadeUp} className="flex-1 relative">
              <div className="bg-[#0d0d1a] border border-white/10 p-6 lg:p-8 h-full hover:border-emerald-500/40 transition-all duration-300 group">
                <div className={`w-14 h-14 bg-gradient-to-br ${step.color} flex items-center justify-center mb-5`}>
                  <step.icon className="text-white" size={24} />
                </div>
                <div className="text-gray-500 font-heading text-xs font-bold tracking-widest uppercase mb-2">
                  Step {i + 1}
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 font-body text-sm leading-relaxed">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2">
                  <ArrowRight className="text-emerald-500" size={24} />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Platform Showcase Section ─── */
function PlatformShowcase() {
  return (
    <section id="platform" className="py-24 lg:py-32 bg-[#0d0d1a] relative overflow-hidden">
      <div className="container">
        {/* Dashboard Showcase */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="mb-32"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <span className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
                Command Center
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                Your Global{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Flow Dashboard
                </span>
              </h2>
              <p className="text-gray-400 font-body text-lg leading-relaxed mb-8">
                A real-time command center showing every trade, every shipment, every flow of metal
                scrap across the globe. Live LME prices, active trade routes, transaction history,
                and flow analytics — all in one view.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Globe, text: "Live world map with active trade routes" },
                  { icon: TrendingUp, text: "Real-time LME price ticker for all metals" },
                  { icon: BarChart3, text: "Flow analytics by region and commodity" },
                  { icon: Activity, text: "Transaction feed with status tracking" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <item.icon className="text-emerald-400" size={16} />
                    </div>
                    <span className="text-gray-300 font-body text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <div className="relative overflow-hidden border border-white/10 shadow-2xl shadow-emerald-500/5">
                <img
                  src={PLATFORM_DASHBOARD}
                  alt="Icobo Flow Platform Dashboard"
                  className="w-full h-auto object-contain"
                />
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-emerald-500/5 blur-3xl -z-10" />
            </motion.div>
          </div>
        </motion.div>

        {/* Marketplace Showcase */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp} className="relative order-2 lg:order-1">
              <div className="relative overflow-hidden border border-white/10 shadow-2xl shadow-emerald-500/5">
                <img
                  src={PLATFORM_MARKETPLACE}
                  alt="Icobo Flow Platform Marketplace"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="absolute -inset-4 bg-teal-500/5 blur-3xl -z-10" />
            </motion.div>

            <motion.div variants={fadeUp} className="order-1 lg:order-2">
              <span className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
                Global Marketplace
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                Buy & Sell{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Metal Scrap
                </span>
              </h2>
              <p className="text-gray-400 font-body text-lg leading-relaxed mb-8">
                A global marketplace for our buyers to browse and procure scrap metal directly from Icobo Group. Browse
                listings by metal type, ISRI grade, quantity, and location. Request quotes, negotiate
                terms, and place orders — all through one platform.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Layers, text: "Listings for HMS, copper, aluminum, stainless, and more" },
                  { icon: Search, text: "Advanced filters by grade, location, and quantity" },
                  { icon: MessageSquare, text: "Direct communication between buyers and sellers" },
                  { icon: Shield, text: "Verified sellers with quality ratings" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <item.icon className="text-emerald-400" size={16} />
                    </div>
                    <span className="text-gray-300 font-body text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Features Grid ─── */
function FeaturesSection() {
  const features = [
    {
      icon: Globe,
      title: "Global Trade Network",
      desc: "Connect with verified suppliers and buyers across 50+ countries. Build your network, control your flow.",
    },
    {
      icon: TrendingUp,
      title: "Live Market Prices",
      desc: "Real-time LME prices, regional indices, and historical trends for all ferrous and non-ferrous metals.",
    },
    {
      icon: Truck,
      title: "Shipment Tracking",
      desc: "Track every container from loading port to discharge. Real-time GPS, ETA updates, and milestone alerts.",
    },
    {
      icon: FileText,
      title: "Document Management",
      desc: "Automated LC processing, B/L generation, PSI certificates, and full trade documentation workflow.",
    },
    {
      icon: BarChart3,
      title: "Flow Analytics",
      desc: "Visualize your trade flows by region, commodity, and time. Identify patterns and optimize routes.",
    },
    {
      icon: Shield,
      title: "Risk Management",
      desc: "Credit scoring, counterparty verification, price hedging tools, and compliance monitoring.",
    },
    {
      icon: MessageSquare,
      title: "Trade Communication",
      desc: "Built-in messaging, negotiation tools, and contract management. All trade communication in one place.",
    },
    {
      icon: Network,
      title: "Supply Chain Visibility",
      desc: "End-to-end visibility from scrap yard to smelter. Track material origin, quality, and sustainability metrics.",
    },
  ];

  return (
    <section id="features" className="py-24 lg:py-32 bg-[#111122]">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
            Platform Features
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-6">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Control the Flow
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 font-body text-lg max-w-2xl mx-auto">
            A comprehensive suite of tools designed for the metal scrap industry — from sourcing to delivery, from pricing to compliance.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              className="bg-[#0d0d1a] border border-white/5 p-6 hover:border-emerald-500/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-5 group-hover:from-emerald-500/30 group-hover:to-teal-500/30 transition-all">
                <f.icon className="text-emerald-400" size={22} />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-gray-500 font-body text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Flow Control Section ─── */
function FlowControlSection() {
  const flows = [
    { from: "USA / Europe", to: "Turkey", material: "HMS 1&2", volume: "20-25M MT/year" },
    { from: "USA / UK / EU", to: "India", material: "Ferrous & Non-Ferrous", volume: "8-10M MT/year" },
    { from: "Global Sources", to: "UAE Hub", material: "All Grades", volume: "Strategic Hub" },
    { from: "Japan / Korea", to: "Southeast Asia", material: "Mixed Scrap", volume: "Growing Market" },
    { from: "Europe / USA", to: "Africa", material: "Steel & Copper", volume: "Emerging Market" },
  ];

  return (
    <section id="flow" className="py-24 lg:py-32 bg-[#0d0d1a] relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <span className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
                Global Flow Control
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                Track Every{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Trade Route
                </span>
              </h2>
              <p className="text-gray-400 font-body text-lg leading-relaxed mb-10">
                The platform maps and monitors the major global trade routes for metal scrap.
                Icobo Group's UAE hub sits at the center — procuring from every country globally and domestically,
                and supplying directly to buyers across every corridor.
              </p>

              <div className="space-y-3">
                {flows.map((f) => (
                  <div
                    key={f.from + f.to}
                    className="flex items-center gap-3 bg-[#111122] border border-white/5 p-4 hover:border-emerald-500/20 transition-all"
                  >
                    <CircleDot className="text-emerald-400 shrink-0" size={16} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-white font-heading text-sm font-bold">
                        {f.from}
                        <ArrowRight className="text-emerald-500" size={14} />
                        {f.to}
                      </div>
                      <div className="text-gray-500 font-body text-xs">
                        {f.material} · {f.volume}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <div className="relative overflow-hidden border border-white/10">
                <img
                  src={PLATFORM_FLOW}
                  alt="Global metal scrap flow routes"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="absolute -inset-4 bg-emerald-500/5 blur-3xl -z-10" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Market Opportunity Section ─── */
function MarketSection() {
  const stats = [
    { value: "$435B+", label: "Global Market Size", sub: "2025 Estimate" },
    { value: "$652B", label: "Projected by 2034", sub: "4.34% CAGR" },
    { value: "90%", label: "Metals Recyclable", sub: "Infinite Loop" },
    { value: "74%", label: "Energy Saved", sub: "Steel Recycling" },
  ];

  return (
    <section id="market" className="py-24 lg:py-32 bg-[#111122]">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
            Market Opportunity
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-6">
            A <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">$435 Billion</span> Industry
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 font-body text-lg max-w-2xl mx-auto">
            The global metal scrap recycling market is massive and growing. Yet it remains one of the
            least digitized industries in the world. Icobo Flow is changing that.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="bg-[#0d0d1a] border border-white/5 p-6 text-center hover:border-emerald-500/20 transition-all"
            >
              <div className="font-heading text-3xl lg:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">
                {s.value}
              </div>
              <div className="text-white font-heading text-sm font-bold mb-1">{s.label}</div>
              <div className="text-gray-500 font-body text-xs">{s.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why Now */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-emerald-500/10 border border-emerald-500/20 p-8 lg:p-12"
        >
          <motion.h3 variants={fadeUp} className="font-heading text-2xl lg:text-3xl font-extrabold text-white mb-6 text-center">
            Why Now?
          </motion.h3>
          <motion.div variants={fadeUp} className="grid md:grid-cols-3 gap-8">
            {[
              { title: "EU Circular Economy Act 2026", desc: "New regulations mandating higher recycling rates create massive demand for efficient scrap trading infrastructure." },
              { title: "ESG Investment Surge", desc: "Goldman Sachs, Morgan Stanley, and IFC are pouring billions into circular economy ventures. Metal recycling is a top target." },
              { title: "Digital Gap", desc: "While other commodity markets have gone digital, metal scrap trading still relies on phone calls, emails, and spreadsheets." },
            ].map((item) => (
              <div key={item.title}>
                <h4 className="font-heading text-lg font-bold text-emerald-400 mb-2">{item.title}</h4>
                <p className="text-gray-400 font-body text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Traditional vs. Icobo Flow Comparison ─── */
function ComparisonSection() {
  const rows = [
    { aspect: "Finding Buyers", traditional: "Phone calls, emails, personal contacts", icobo: "Global digital marketplace for direct procurement" },
    { aspect: "Price Discovery", traditional: "Manual calls to agents, outdated spreadsheets", icobo: "Real-time LME prices and market analytics" },
    { aspect: "Quality Verification", traditional: "Trust-based, inconsistent inspection", icobo: "Standardized ISRI grading with PSI integration" },
    { aspect: "Trade Documentation", traditional: "Manual paperwork, fax, email chains", icobo: "Automated LC, B/L, and certificate workflows" },
    { aspect: "Shipment Tracking", traditional: "Call shipping agent, wait for updates", icobo: "Real-time GPS tracking with milestone alerts" },
    { aspect: "Payment Security", traditional: "High counterparty risk, slow LC processing", icobo: "Verified traders, integrated payment workflows" },
    { aspect: "Market Intelligence", traditional: "Word of mouth, fragmented data", icobo: "Flow analytics, trade volume data, trend reports" },
    { aspect: "Sustainability Tracking", traditional: "No tracking, no reporting", icobo: "CO₂ savings, energy metrics, ESG compliance reports" },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#111122]">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-emerald-400 font-heading text-sm font-bold tracking-widest uppercase mb-4 block">
              Why Icobo Flow?
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-6">
              Traditional Trading vs.{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Icobo Flow
              </span>
            </h2>
            <p className="text-gray-400 font-body text-lg max-w-2xl mx-auto">
              The metal scrap industry has been trading the same way for decades. Icobo Flow brings it into the digital age.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr>
                  <th className="text-left p-4 font-heading text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-white/10 w-1/4">
                    Aspect
                  </th>
                  <th className="text-left p-4 font-heading text-sm font-bold text-red-400 uppercase tracking-wider border-b border-white/10 w-[37.5%]">
                    <div className="flex items-center gap-2">
                      <XCircle size={16} />
                      Traditional Trading
                    </div>
                  </th>
                  <th className="text-left p-4 font-heading text-sm font-bold text-emerald-400 uppercase tracking-wider border-b border-white/10 w-[37.5%]">
                    <div className="flex items-center gap-2">
                      <Check size={16} />
                      Icobo Flow Platform
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.aspect}
                    className={`${
                      i % 2 === 0 ? "bg-[#0d0d1a]/50" : "bg-transparent"
                    } hover:bg-emerald-500/5 transition-colors`}
                  >
                    <td className="p-4 font-heading text-sm font-bold text-white border-b border-white/5">
                      {row.aspect}
                    </td>
                    <td className="p-4 font-body text-sm text-gray-500 border-b border-white/5">
                      <div className="flex items-start gap-2">
                        <XCircle className="text-red-400/60 shrink-0 mt-0.5" size={14} />
                        {row.traditional}
                      </div>
                    </td>
                    <td className="p-4 font-body text-sm text-gray-300 border-b border-white/5">
                      <div className="flex items-start gap-2">
                        <Check className="text-emerald-400 shrink-0 mt-0.5" size={14} />
                        {row.icobo}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 text-center">
            <p className="text-gray-500 font-body text-sm mb-6">
              The industry is ready for transformation. Be part of the change.
            </p>
            <a href="/app">
              <Button className="bg-emerald-500 text-white font-heading font-bold px-8 py-6 hover:bg-emerald-400">
                Launch Platform <ArrowRight className="ml-2" size={18} />
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


/* ─── CTA Section ─── */
function PlatformCTA() {
  return (
    <section id="cta" className="py-24 lg:py-32 bg-[#0d0d1a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px]" />

      <div className="container relative z-10 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-body font-medium tracking-widest uppercase">
              <Zap size={14} />
              Early Access
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-heading text-4xl lg:text-6xl font-extrabold text-white mb-6"
          >
            Ready to Control{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              the Flow
            </span>?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-gray-400 font-body text-lg max-w-2xl mx-auto mb-10"
          >
            Whether you're a scrap metal trader, a steel mill, a recycling company, or an investor
            looking to back the future of circular economy — we want to hear from you.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a href="/app">
              <Button
                size="lg"
                className="bg-emerald-500 text-white font-heading font-bold text-lg px-10 py-7 hover:bg-emerald-400"
              >
                Launch Platform <ArrowUpRight className="ml-2" size={20} />
              </Button>
            </a>
            <a href="/">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 text-white font-heading font-bold text-lg px-10 py-7 hover:bg-cream/5 bg-transparent"
              >
                Visit Icobo Group
              </Button>
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-8 justify-center items-center text-gray-500 font-body text-sm">
            <a href="mailto:info@icobogroup.com" className="hover:text-emerald-400 transition-colors">
              info@icobogroup.com
            </a>
            <span className="hidden sm:block">·</span>
            <a href="tel:+918136970738" className="hover:text-emerald-400 transition-colors">
              +91 8136970738
            </a>
            <span className="hidden sm:block">·</span>
            <a href="tel:+447459532189" className="hover:text-emerald-400 transition-colors">
              +44 7459532189
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


/* ─── Main Page ─── */
export default function Platform() {
  useSEO({
    title: "Trading Platform | Icobo Group — Digital Commodity Trading",
    description: "Discover Icobo Group's digital trading platform for streamlined commodity procurement, real-time pricing, and end-to-end supply chain management.",
    keywords: "commodity trading platform, digital metal trading, supply chain platform, Icobo Group platform"
  });
  return (
    <div className="min-h-screen bg-[#0d0d1a]">
      <SiteNavbar variant="transparent" />
      <PlatformHero />
      <VisionSection />
      <FlowPipeline />
      <PlatformShowcase />
      <FeaturesSection />
      <FlowControlSection />
      <MarketSection />
      <ComparisonSection />
      <PlatformCTA />
      <SiteFooter />
    </div>
  );
}
