import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  Globe,
  TrendingUp,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Recycle,
  ShieldCheck,
  Leaf,
  BarChart3,
  Building2,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  ExternalLink,
  Target,
  Zap,
  Users,
  Factory,
  Truck,
  FileText,
  Download,
  Calendar,
  DollarSign,
  PieChart,
  Briefcase,
  Award,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Shield,
  Handshake,
  CircleDot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/investor-dubai-skyline-N5zPoq2EMpM3nsVqtmiA9n.webp";
const PORT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/hero-shipping-port-JpGvMckRqZFZUfaXwT4fz8.webp";
const JAFZA_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/divisions-port-operations-KQjH7hams5RHRoqvQ4higP.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as const } },
};
const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Navbar ─── */

/* ─── Section Navigation ─── */
function SectionNav() {
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "highlights", label: "Investment Highlights" },
    { id: "factsheet", label: "Factsheet" },
    { id: "market", label: "Market Opportunity" },
    { id: "strategy", label: "Growth Strategy" },
    { id: "esg", label: "ESG & Sustainability" },
    { id: "governance", label: "Governance" },
    { id: "publications", label: "Publications" },
    { id: "contact-ir", label: "Investor Contact" },
    { id: "faq-ir", label: "FAQ" },
  ];
  return (
    <div className="sticky top-16 lg:top-20 z-40 bg-gray-100/95 backdrop-blur-sm border-b border-border/20">
      <div className="container overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-1 py-2 min-w-max">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-4 py-2 text-sm font-body font-medium text-steel hover:text-chlorophyll hover:bg-chlorophyll/5 transition-all whitespace-nowrap"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section id="overview" className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={HERO_BG} alt="Global investment skyline" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/50" />
      </div>
      <div className="container relative z-10 pt-24 pb-16">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-block px-4 py-1.5 bg-chlorophyll/10 border border-chlorophyll/30 text-chlorophyll text-sm font-body font-medium tracking-widest uppercase">
              Investor Relations
            </span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="font-heading text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[0.95] tracking-tight mb-6">
            Invest in the Future of the{" "}
            <span className="text-chlorophyll">Circular Economy</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg sm:text-xl text-steel font-body leading-relaxed max-w-xl mb-8">
            Icobo Group is building the next generation of global materials supply — powering sustainable manufacturing across 50+ countries with a circular-first approach.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <a href="#highlights">
              <Button size="lg" className="bg-chlorophyll text-navy font-heading font-bold text-base px-8 py-6 hover:bg-chlorophyll/90">
                Investment Highlights <ArrowRight className="ml-2" size={18} />
              </Button>
            </a>
            <a href="#contact-ir">
              <Button size="lg" variant="outline" className="border-steel/40 text-white font-heading font-bold text-base px-8 py-6 hover:bg-gray-100 bg-transparent">
                Contact Investor Relations
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ChevronDown className="text-chlorophyll" size={32} />
      </motion.div>
    </section>
  );
}

/* ─── Key Metrics Bar ─── */
function MetricsBar() {
  const metrics = [
    { value: "$682B+", label: "Global Metal Recycling Market (2025)", source: "Yahoo Finance / ResearchAndMarkets" },
    { value: "6-7%", label: "Industry CAGR Growth Rate", source: "Grand View Research" },
    { value: "50+", label: "Countries We Operate In", source: "Icobo Group" },
    { value: "6", label: "Continents Covered", source: "Icobo Group" },
  ];
  return (
    <section className="relative z-20 bg-gray-100 border-y border-stone">
      <div className="container py-8 lg:py-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((m) => (
            <motion.div key={m.label} variants={fadeUp} className="text-center">
              <div className="font-heading text-3xl lg:text-4xl font-extrabold text-chlorophyll mb-1">{m.value}</div>
              <div className="text-sm text-steel font-body mb-1">{m.label}</div>
              <div className="text-xs text-steel/50 font-body italic">{m.source}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Investment Highlights ─── */
function InvestmentHighlights() {
  const highlights = [
    {
      icon: TrendingUp,
      title: "Trillion-Dollar Market Opportunity",
      desc: "The global metal recycling market is valued at $682 billion in 2025 and projected to exceed $1 trillion by 2030, growing at 6-7% CAGR. Icobo Group is positioned at the center of this massive growth trajectory.",
      stat: "$1T+",
      statLabel: "Market by 2030",
    },
    {
      icon: Globe,
      title: "Global Procurement Network",
      desc: "We procure raw materials from every major producing country and supply to manufacturers across 50+ countries on 6 continents — a network that provides unmatched pricing power and supply reliability.",
      stat: "50+",
      statLabel: "Countries",
    },
    {
      icon: Recycle,
      title: "Circular Economy Leader",
      desc: "As the world transitions from linear to circular supply chains, Icobo Group is leading the transformation — converting scrap and waste into valuable industrial feedstock, reducing carbon footprint by millions of tons.",
      stat: "543M+",
      statLabel: "MT Steel Scrap/Year Globally",
    },
    {
      icon: MapPin,
      title: "Strategic JAFZA Location",
      desc: "Headquartered in Jebel Ali Free Zone (JAFZA), Dubai — the world's largest free trade zone with $190 billion in annual trade. Zero corporate tax, 100% foreign ownership, and direct access to Jebel Ali Port.",
      stat: "$190B",
      statLabel: "JAFZA Annual Trade",
    },
    {
      icon: Layers,
      title: "Five Integrated Divisions",
      desc: "Icobo Scrap, Icobo Recycling, Icobo Metals, Icobo Logistics, and Icobo Commodities — each division is a specialized profit center, creating multiple revenue streams and reducing concentration risk.",
      stat: "5",
      statLabel: "Business Divisions",
    },
    {
      icon: Zap,
      title: "Technology-Driven Platform",
      desc: "Icobo Flow — our proprietary digital platform — brings real-time pricing, inventory management, logistics tracking, and AI-powered market intelligence to the traditionally opaque commodity trading industry.",
      stat: "Icobo Flow",
      statLabel: "Digital Platform",
    },
  ];

  return (
    <section id="highlights" className="py-24 lg:py-32 bg-sand">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
          <motion.span variants={fadeUp} className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">
            Why Invest in Icobo Group
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            Investment <span className="text-chlorophyll">Highlights</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl mx-auto">
            Six compelling reasons why Icobo Group represents a high-growth investment opportunity in the global circular economy.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div key={i} variants={fadeUp} className="group relative p-8 bg-gray-100/50 border border-border/20 hover:border-chlorophyll/40 transition-all duration-500">
              <div className="flex items-end gap-2 mb-4">
                <span className="font-heading text-4xl font-extrabold text-chlorophyll leading-none">{h.stat}</span>
                <span className="font-body text-xs text-steel pb-1">{h.statLabel}</span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <h.icon className="text-chlorophyll shrink-0" size={20} />
                <h3 className="font-heading text-lg font-bold text-white">{h.title}</h3>
              </div>
              <p className="text-steel font-body text-sm leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Company Factsheet ─── */
function FactsheetSection() {
  const facts = [
    { label: "Company Name", value: "Icobo Group" },
    { label: "Headquarters", value: "JAFZA (Jebel Ali Free Zone), Dubai, UAE" },
    { label: "Founded", value: "2019" },
    { label: "Type", value: "Private — Global Materials & Circular Supply" },
    { label: "Sectors", value: "Metals, Recycled Materials, Chemicals, Ores, Ferro Alloys, Industrial Commodities" },
    { label: "Operations", value: "50+ Countries, 6 Continents" },
    { label: "Business Divisions", value: "Icobo Scrap, Icobo Recycling, Icobo Metals, Icobo Logistics, Icobo Commodities" },
    { label: "Leadership", value: "6 Directors — Co-Founders, CEO, CFO, Managing Director" },
    { label: "Global Offices", value: "Dubai (HQ), Kerala, Tamil Nadu, Singapore, United Kingdom, United States" },
    { label: "Digital Platform", value: "Icobo Flow — Real-time pricing, logistics, market intelligence" },
    { label: "Key Markets", value: "Middle East, South Asia, East Asia, Southeast Asia, Europe, Africa" },
    { label: "Certifications", value: "JAFZA Licensed, UAE Trade License, BMRA Affiliated" },
  ];

  return (
    <section id="factsheet" className="py-24 lg:py-32 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px)' }} />
      <div className="container relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">At a Glance</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Company <span className="text-chlorophyll">Factsheet</span>
            </h2>
            <p className="text-steel font-body text-lg max-w-2xl mx-auto">
              Key facts and figures about Icobo Group — your comprehensive overview of our operations, structure, and global reach.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {facts.map((f, i) => (
                <div key={i} className={`flex flex-col p-5 border-b border-border/15 ${i % 2 === 0 ? "md:border-r" : ""}`}>
                  <span className="text-chlorophyll font-body text-xs font-semibold tracking-widest uppercase mb-1">{f.label}</span>
                  <span className="text-white font-body text-sm leading-relaxed">{f.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Market Opportunity ─── */
function MarketOpportunity() {
  const opportunities = [
    {
      title: "Metal Recycling Market Boom",
      desc: "The global metal recycling market was valued at $682.7 billion in 2025 and is projected to reach $914.3 billion by 2030, growing at a 6.02% CAGR. The Asia Pacific region alone is expected to grow from $248.5 billion to $482.6 billion by 2034.",
      source: "Yahoo Finance / GlobeNewsWire, 2025",
      icon: BarChart3,
    },
    {
      title: "Scrap Metal Demand Surge",
      desc: "Global steel scrap volume reached 543.2 million metric tons in 2024 and is projected to reach 727.1 million MT by 2030. Growing urbanization, infrastructure development, and the shift to electric arc furnaces are driving unprecedented demand.",
      source: "BusinessWire / ResearchAndMarkets, 2025",
      icon: TrendingUp,
    },
    {
      title: "Circular Economy Transition",
      desc: "Governments worldwide are mandating circular economy practices. The EU's Circular Economy Action Plan, China's dual-carbon strategy, and India's scrap import policies are creating massive opportunities for companies like Icobo Group.",
      source: "Ellen MacArthur Foundation / Goldman Sachs, 2025",
      icon: Recycle,
    },
    {
      title: "UAE as Global Trade Hub",
      desc: "Dubai's JAFZA recorded $190 billion in annual trade. The UAE's strategic location between East and West, zero corporate tax regime, and world-class port infrastructure make it the ideal headquarters for global commodity trading.",
      source: "Gulf News / JAFZA, 2025",
      icon: Globe,
    },
  ];

  return (
    <section id="market" className="py-24 lg:py-32 bg-sand relative">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
          <motion.span variants={fadeUp} className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">
            The Opportunity
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            Market <span className="text-chlorophyll">Opportunity</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl mx-auto">
            The global materials and recycling industry is entering a decade of unprecedented growth — and Icobo Group is positioned to capture a significant share.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {opportunities.map((o, i) => (
            <motion.div key={i} variants={fadeUp} className="p-8 bg-gray-100/30 border border-border/15">
              <div className="flex items-center gap-3 mb-4">
                <o.icon className="text-chlorophyll shrink-0" size={24} />
                <h3 className="font-heading text-xl font-bold text-white">{o.title}</h3>
              </div>
              <p className="text-steel font-body text-sm leading-relaxed mb-4">{o.desc}</p>
              <p className="text-chlorophyll/70 font-body text-xs italic">Source: {o.source}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Market size visual */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-16 relative overflow-hidden">
          <div className="relative h-64 lg:h-80">
            <img src={PORT_IMG} alt="Global shipping port at sunset" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-lg">
                  <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-2">Projected Market Size</span>
                  <div className="font-heading text-5xl lg:text-7xl font-extrabold text-white mb-2">$1 Trillion+</div>
                  <p className="text-steel font-body text-lg">Global metal recycling market by 2030</p>
                  <p className="text-steel/60 font-body text-xs mt-2">Source: Grand View Research, Fortune Business Insights, 2025</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Growth Strategy ─── */
function GrowthStrategy() {
  const strategies = [
    {
      phase: "Phase 1",
      title: "Foundation & Market Entry",
      period: "2024 – 2025",
      items: [
        "Establish JAFZA headquarters and UAE trade license",
        "Build initial procurement network across 50+ countries",
        "Launch 5 integrated business divisions",
        "Develop Icobo Flow digital platform",
        "Secure key supplier and buyer relationships",
      ],
      status: "Active",
    },
    {
      phase: "Phase 2",
      title: "Scale & Expansion",
      period: "2025 – 2027",
      items: [
        "Expand to 80+ countries with regional offices",
        "Launch Icobo Flow marketplace for B2B transactions",
        "Establish warehousing and logistics hubs in key ports",
        "Build strategic partnerships with steel mills and manufacturers",
        "Target $100M+ annual trading volume",
      ],
      status: "Planned",
    },
    {
      phase: "Phase 3",
      title: "Market Leadership",
      period: "2027 – 2030",
      items: [
        "Become a top-10 global circular materials supplier",
        "IPO readiness and institutional investor engagement",
        "Vertical integration into recycling and processing",
        "AI-powered supply chain optimization at scale",
        "Carbon credit trading and ESG leadership",
      ],
      status: "Vision",
    },
  ];

  return (
    <section id="strategy" className="py-24 lg:py-32 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 80px)' }} />
      <div className="container relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
          <motion.span variants={fadeUp} className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">
            Strategic Roadmap
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
            Growth <span className="text-chlorophyll">Strategy</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl mx-auto">
            A three-phase roadmap to becoming a global leader in circular materials supply.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {strategies.map((s, i) => (
            <motion.div key={i} variants={fadeUp} className="relative p-8 bg-gray-100/40 border border-border/20 hover:border-chlorophyll/30 transition-all">
              <div className="flex items-center justify-between mb-6">
                <span className="text-chlorophyll font-heading text-sm font-bold tracking-widest uppercase">{s.phase}</span>
                <span className={`px-3 py-1 text-xs font-body font-medium ${
                  s.status === "Active" ? "bg-chlorophyll/20 text-chlorophyll border border-chlorophyll/30" :
                  s.status === "Planned" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" :
                  "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                }`}>
                  {s.status}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-2">{s.title}</h3>
              <p className="text-steel/70 font-body text-sm mb-6">{s.period}</p>
              <ul className="space-y-3">
                {s.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <CheckCircle2 className={`shrink-0 mt-0.5 ${s.status === "Active" ? "text-chlorophyll" : "text-steel/40"}`} size={14} />
                    <span className="text-steel font-body text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ESG & Sustainability ─── */
function ESGSection() {
  const pillars = [
    {
      icon: Recycle,
      title: "Circular Economy",
      desc: "Every ton of metal we recycle saves 1.5 tons of CO₂ emissions. We transform industrial waste into valuable raw materials, closing the loop on the global materials supply chain.",
    },
    {
      icon: Leaf,
      title: "Environmental Impact",
      desc: "Metal recycling uses 74% less energy than primary production. Our operations directly contribute to reducing mining, preserving natural resources, and lowering global carbon emissions.",
    },
    {
      icon: ShieldCheck,
      title: "Responsible Sourcing",
      desc: "We maintain strict due diligence on all suppliers, ensuring materials are ethically sourced, conflict-free, and compliant with international regulations including EU REACH and RoHS.",
    },
    {
      icon: Users,
      title: "Social Responsibility",
      desc: "We create employment across developing economies, support local recycling ecosystems, and invest in community development programs in our operating regions.",
    },
  ];

  return (
    <section id="esg" className="py-24 lg:py-32 bg-sand relative">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">Environmental, Social & Governance</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              ESG & <span className="text-chlorophyll">Sustainability</span>
            </h2>
            <p className="text-steel font-body text-lg max-w-2xl mx-auto">
              Sustainability is not just a commitment — it is the foundation of our entire business model. Every transaction we facilitate contributes to a more sustainable world.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {pillars.map((p, i) => (
              <div key={i} className="p-6 bg-gray-100/30 border border-border/15 text-center">
                <p.icon className="text-chlorophyll mx-auto mb-4" size={32} />
                <h3 className="font-heading text-lg font-bold text-white mb-3">{p.title}</h3>
                <p className="text-steel font-body text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Impact Quote */}
          <motion.div variants={fadeUp} className="relative overflow-hidden">
            <div className="relative min-h-[280px] lg:min-h-[300px]">
              <img src={JAFZA_IMG} alt="JAFZA aerial view" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-navy/80" />
              <div className="relative flex items-center justify-center py-12 px-6 lg:py-16 lg:px-12 min-h-[280px] lg:min-h-[300px]">
                <div className="text-center max-w-3xl">
                  <p className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase mb-4">Our Commitment</p>
                  <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-snug">
                    &ldquo;Every ton of metal waste transformed into a valuable resource — reducing environmental impact and powering a sustainable future.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Governance ─── */
function GovernanceSection() {
  const directors = [
    { name: "Mohammed Anfas", role: "Co-Founder & Executive Leader", location: "London, UK" },
    { name: "Salman Faris", role: "CEO & Co-Founder", location: "UAE" },
    { name: "Muhammed Fairoos", role: "Co-Founder & Managing Director", location: "London, UK" },
    { name: "Muhammed Anas Ampalapalli", role: "Chief Financial Officer", location: "Dubai, UAE" },
    { name: "Muhammed Riyas", role: "Director, Business Development", location: "Saudi Arabia" },
    { name: "Sahla Jasmine", role: "Director, Administration & Compliance", location: "India" },
  ];

  return (
    <section id="governance" className="py-24 lg:py-32 bg-navy">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">Corporate Structure</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Corporate <span className="text-chlorophyll">Governance</span>
            </h2>
            <p className="text-steel font-body text-lg max-w-2xl mx-auto">
              Icobo Group is led by a diverse, experienced board of directors with deep expertise in global trade, finance, and sustainable operations.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {directors.map((d, i) => (
                <div key={i} className="p-6 bg-gray-100/40 border border-border/15">
                  <div className="w-12 h-12 bg-chlorophyll/10 border border-chlorophyll/20 flex items-center justify-center mb-4">
                    <span className="font-heading text-lg font-bold text-chlorophyll">{d.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-white mb-1">{d.name}</h3>
                  <p className="text-chlorophyll font-body text-xs font-medium mb-2">{d.role}</p>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="text-steel/50" size={12} />
                    <span className="text-steel/70 font-body text-xs">{d.location}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a href="/about">
                <Button variant="outline" className="border-steel/30 text-white hover:bg-gray-100 bg-transparent font-heading font-bold">
                  View Full Leadership Profiles <ArrowUpRight className="ml-2" size={16} />
                </Button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Publications & Reports ─── */
function PublicationsSection() {
  const publications = [
    {
      icon: FileText,
      title: "Company Profile",
      desc: "Comprehensive overview of Icobo Group — our business model, operations, market position, and strategic vision.",
      type: "PDF",
      status: "Available",
    },
    {
      icon: BarChart3,
      title: "Investor Presentation",
      desc: "Detailed investment thesis, market opportunity analysis, financial projections, and growth strategy for potential investors.",
      type: "PDF",
      status: "Available on Request",
    },
    {
      icon: PieChart,
      title: "Annual Report 2025",
      desc: "Full annual report covering financial performance, operational highlights, ESG metrics, and outlook for the year ahead.",
      type: "PDF",
      status: "Coming Soon",
    },
    {
      icon: Calendar,
      title: "Quarterly Market Insights",
      desc: "Regular market intelligence reports covering global scrap prices, trade flows, regulatory changes, and industry trends.",
      type: "Newsletter",
      status: "Subscribe",
    },
  ];

  return (
    <section id="publications" className="py-24 lg:py-32 bg-sand">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">Resources</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Publications & <span className="text-chlorophyll">Reports</span>
            </h2>
            <p className="text-steel font-body text-lg max-w-2xl mx-auto">
              Access our corporate publications, investor materials, and market intelligence reports.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {publications.map((p, i) => (
              <div key={i} className="p-6 bg-gray-100/30 border border-border/15 flex gap-5">
                <div className="w-12 h-12 bg-chlorophyll/10 border border-chlorophyll/20 flex items-center justify-center shrink-0">
                  <p.icon className="text-chlorophyll" size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-heading text-base font-bold text-white">{p.title}</h3>
                    <span className={`px-2 py-0.5 text-xs font-body ${
                      p.status === "Available" ? "bg-chlorophyll/20 text-chlorophyll" :
                      p.status === "Coming Soon" ? "bg-amber-500/20 text-amber-400" :
                      p.status === "Subscribe" ? "bg-blue-500/20 text-blue-400" :
                      "bg-steel/20 text-steel"
                    }`}>
                      {p.status}
                    </span>
                  </div>
                  <p className="text-steel font-body text-sm leading-relaxed mb-3">{p.desc}</p>
                  {p.status === "Available" ? (
                    <a href="#contact-ir" className="inline-flex items-center gap-1.5 text-chlorophyll font-body text-sm font-medium hover:underline">
                      <Download size={14} /> Request Download
                    </a>
                  ) : p.status === "Subscribe" ? (
                    <a href="/insights" className="inline-flex items-center gap-1.5 text-chlorophyll font-body text-sm font-medium hover:underline">
                      <ArrowRight size={14} /> Subscribe to Insights
                    </a>
                  ) : p.status === "Available on Request" ? (
                    <a href="#contact-ir" className="inline-flex items-center gap-1.5 text-chlorophyll font-body text-sm font-medium hover:underline">
                      <Mail size={14} /> Contact IR Team
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Investor Contact ─── */
function InvestorContact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact-ir" className="py-24 lg:py-32 bg-navy">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">Get in Touch</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Investor <span className="text-chlorophyll">Contact</span>
            </h2>
            <p className="text-steel font-body text-lg max-w-2xl mx-auto">
              Interested in investing in Icobo Group? Our investor relations team is ready to discuss opportunities, share materials, and schedule meetings.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 bg-gray-100/40 border border-border/15">
                <h3 className="font-heading text-lg font-bold text-white mb-4">Investor Relations</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="text-chlorophyll shrink-0 mt-1" size={16} />
                    <div>
                      <p className="text-white font-body text-sm font-medium">Email</p>
                      <a href="mailto:invest@icobogroup.com" className="text-chlorophyll font-body text-sm hover:underline">invest@icobogroup.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="text-chlorophyll shrink-0 mt-1" size={16} />
                    <div>
                      <p className="text-white font-body text-sm font-medium">Phone</p>
                      <a href="tel:+971526263107" className="text-steel font-body text-sm hover:text-chlorophyll">+971 526263107</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-chlorophyll shrink-0 mt-1" size={16} />
                    <div>
                      <p className="text-white font-body text-sm font-medium">Office</p>
                      <p className="text-steel font-body text-sm">JAFZA, Dubai, UAE</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Linkedin className="text-chlorophyll shrink-0 mt-1" size={16} />
                    <div>
                      <p className="text-white font-body text-sm font-medium">LinkedIn</p>
                      <a href="https://www.linkedin.com/company/icobo-group/" target="_blank" rel="noopener noreferrer" className="text-steel font-body text-sm hover:text-chlorophyll">Icobo Group</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-chlorophyll/5 border border-chlorophyll/20">
                <h4 className="font-heading text-sm font-bold text-chlorophyll mb-2">Schedule a Meeting</h4>
                <p className="text-steel font-body text-sm leading-relaxed">
                  Our IR team is available for virtual or in-person meetings at our JAFZA headquarters in Dubai. Contact us to schedule a presentation.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="h-full flex items-center justify-center p-8 bg-gray-100/40 border border-chlorophyll/30">
                  <div className="text-center">
                    <CheckCircle2 className="text-chlorophyll mx-auto mb-4" size={48} />
                    <h3 className="font-heading text-2xl font-bold text-white mb-2">Thank You</h3>
                    <p className="text-steel font-body">Our investor relations team will respond within 24 hours.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-8 bg-gray-100/40 border border-border/15 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-white font-body text-sm font-medium block mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-navy/50 border border-stone text-white font-body text-sm px-4 py-3 focus:border-chlorophyll/50 focus:outline-none transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="text-white font-body text-sm font-medium block mb-1.5">Email *</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-navy/50 border border-stone text-white font-body text-sm px-4 py-3 focus:border-chlorophyll/50 focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-white font-body text-sm font-medium block mb-1.5">Company / Organization</label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full bg-navy/50 border border-stone text-white font-body text-sm px-4 py-3 focus:border-chlorophyll/50 focus:outline-none transition-colors"
                        placeholder="Your company name"
                      />
                    </div>
                    <div>
                      <label className="text-white font-body text-sm font-medium block mb-1.5">Investor Type</label>
                      <select
                        value={formState.type}
                        onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                        className="w-full bg-navy/50 border border-stone text-white font-body text-sm px-4 py-3 focus:border-chlorophyll/50 focus:outline-none transition-colors"
                      >
                        <option value="">Select type</option>
                        <option value="institutional">Institutional Investor</option>
                        <option value="private-equity">Private Equity</option>
                        <option value="venture-capital">Venture Capital</option>
                        <option value="angel">Angel Investor</option>
                        <option value="family-office">Family Office</option>
                        <option value="strategic">Strategic Partner</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-white font-body text-sm font-medium block mb-1.5">Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-navy/50 border border-stone text-white font-body text-sm px-4 py-3 focus:border-chlorophyll/50 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your investment interest..."
                    />
                  </div>
                  <Button type="submit" className="w-full bg-chlorophyll text-navy font-heading font-bold py-6 hover:bg-chlorophyll/90">
                    Submit Inquiry <ArrowRight className="ml-2" size={16} />
                  </Button>
                  <p className="text-steel/50 font-body text-xs text-center">
                    Your information is confidential and will only be used by our investor relations team.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Investor FAQ ─── */
function InvestorFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    {
      q: "What is Icobo Group's business model?",
      a: "Icobo Group is a global materials and circular supply company. We procure metals, recycled materials, chemicals, ores, ferro alloys, and industrial commodities from producers worldwide and supply them directly to manufacturers and industries across 50+ countries on 6 continents. Our revenue comes from trading margins, logistics services, and our digital platform (Icobo Flow).",
    },
    {
      q: "Is Icobo Group publicly listed?",
      a: "Icobo Group is currently a private company. We are building towards institutional readiness and exploring options for future public listing or strategic investment rounds. Interested investors are welcome to contact our IR team to discuss current investment opportunities.",
    },
    {
      q: "What makes Icobo Group different from other commodity traders?",
      a: "Unlike traditional commodity traders, Icobo Group is built around the circular economy model with five integrated business divisions. Our technology platform (Icobo Flow), global procurement network spanning 50+ countries, strategic JAFZA headquarters, and commitment to sustainability set us apart from conventional trading houses.",
    },
    {
      q: "What is the market opportunity for metal recycling?",
      a: "The global metal recycling market was valued at $682.7 billion in 2025 and is projected to exceed $1 trillion by 2030, growing at 6-7% CAGR. Key drivers include urbanization, infrastructure development, the shift to electric arc furnaces, and government mandates for circular economy practices worldwide.",
    },
    {
      q: "How can I invest in Icobo Group?",
      a: "We welcome discussions with institutional investors, private equity firms, venture capital, angel investors, family offices, and strategic partners. Please contact our investor relations team at invest@icobogroup.com or use the contact form above to express your interest. We will share our investor presentation and discuss available opportunities.",
    },
    {
      q: "What are Icobo Group's growth targets?",
      a: "Our three-phase growth strategy targets expanding to 80+ countries by 2027, launching the Icobo Flow marketplace for B2B transactions, establishing logistics hubs in key global ports, and achieving market leadership in circular materials supply by 2030.",
    },
    {
      q: "Does Icobo Group have ESG commitments?",
      a: "Sustainability is the foundation of our business model. Every transaction we facilitate contributes to the circular economy — transforming waste into valuable resources. We maintain strict responsible sourcing policies, support local recycling ecosystems, and are committed to reducing the global carbon footprint through metal recycling.",
    },
    {
      q: "Where are Icobo Group's offices located?",
      a: "Our global headquarters is in JAFZA (Jebel Ali Free Zone), Dubai, UAE. We also have offices in Kerala (India), Tamil Nadu (India), Singapore, United Kingdom, and United States — providing local presence across our key operating regions.",
    },
  ];

  return (
    <section id="faq-ir" className="py-24 lg:py-32 bg-sand">
      <div className="container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">Questions & Answers</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Investor <span className="text-chlorophyll">FAQ</span>
            </h2>
            <p className="text-steel font-body text-lg max-w-2xl mx-auto">
              Common questions from potential investors about Icobo Group's business, market opportunity, and investment process.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border/20 bg-gray-100/20">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-heading text-base font-bold text-white pr-4">{faq.q}</span>
                  {openIndex === i ? (
                    <ChevronUp className="text-chlorophyll shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-steel shrink-0" size={20} />
                  )}
                </button>
                {openIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-5 pb-5"
                  >
                    <p className="text-steel font-body text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */

/* ─── Main Investors Page ─── */
export default function Investors() {
  useSEO({
    title: "Investors | Icobo Group — Invest in the Circular Economy",
    description: "Invest in the circular economy with Icobo Group. $682B+ metal recycling market, 50+ countries, 5 divisions. Contact our investor relations team.",
    keywords: "invest Icobo Group, circular economy investment, metal recycling market, commodity trading investment, JAFZA Dubai, investor relations"
  });

  return (
    <div className="min-h-screen bg-sand text-white">
      <SiteNavbar variant="transparent" />
      <HeroSection />
      <MetricsBar />
      <SectionNav />
      <InvestmentHighlights />
      <FactsheetSection />
      <MarketOpportunity />
      <GrowthStrategy />
      <ESGSection />
      <GovernanceSection />
      <PublicationsSection />
      <InvestorContact />
      <InvestorFAQ />
      <SiteFooter />
    </div>
  );
}
