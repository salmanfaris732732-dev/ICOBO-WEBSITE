import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion } from "framer-motion";
import {
  Globe,
  Recycle,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  ChevronUp,
  Linkedin,
  Instagram,
  Facebook,
  Quote,
  Leaf,
  TrendingDown,
  DollarSign,
  Mountain,
  Cpu,
  Factory,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

/* ═══════════════════════════════════════════════════════════
   CONSTANTS & ASSETS
   ═══════════════════════════════════════════════════════════ */

const ICOBO_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/icobo_logo_cropped_ee707c2d.png";
const HERO_IMG = "/manus-storage/OlUjJqs5uvcB_ce4321fe.jpg";
const HERO_VIDEO = "/manus-storage/molten-steel-hero_e1d91072.mp4";
const SMELTER_IMG = "/manus-storage/1T30HL3pFuBZ_33fcde58.jpg";
const GLOBAL_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/global-trade-map-GMrSUDRDUdeMPx5g3rkWvz.webp";
const BG_DIVISIONS = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/divisions-port-operations-KQjH7hams5RHRoqvQ4higP.webp";

const ASSOCIATION_LOGOS = [
  { name: "BIR", full: "Bureau of International Recycling", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/88309412/dYMgSuaQCajFVswx.jpg" },
  { name: "BMRA", full: "British Metals Recycling Association", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/88309412/hVDwYVDtgULTOHyk.png" },
  { name: "BMR", full: "Bureau of Middle East Recycling", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/88309412/jkEfqnfITsTWrLGQ.jpg" },
  { name: "MRAI", full: "Material Recycling Association of India", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/88309412/cREjZEyrPuWxEqUr.jpg" },
  { name: "ReMA", full: "Recycled Materials Association", logo: "https://files.manuscdn.com/user_upload_by_module/session_file/88309412/todeBKZCpRNKlEuI.webp" },
];

const PARTNER_LOGOS = [
  { name: "Maersk", logo: "/manus-storage/partner-logo-maersk_e64fd8ea.png" },
  { name: "Bureau Veritas", logo: "/manus-storage/partner-logo-bureau-veritas_e0693db2.png" },
  { name: "DP World", logo: "/manus-storage/partner-logo-dp-world_4f5719d8.png" },
  { name: "SGS", logo: "/manus-storage/partner-logo-sgs_9188d76d.png" },
  { name: "LME", logo: "/manus-storage/partner-logo-lme_0a3b5f29.png" },
];

const BRAND_SHOWREEL = "/manus-storage/brand-showreel_84064ee5.mp4";

// Real company media
const ICOBO_BRAND_IMG = "/manus-storage/1001588740_e7e2d449.jpg";
const DIVISIONS_OVERVIEW_IMG = "/manus-storage/1001588726_5c6e5aec.jpg";
const MANTLE_IMG = "/manus-storage/1001588729_a6ef807c.jpg";
const OMNIWORKS_IMG = "/manus-storage/1001588730_98bb0d55.jpg";
const SMARTCYCLE_IMG = "/manus-storage/1001588733_d293363f.jpg";
const VIDEO_SMARTCYCLE_SORTING = "/manus-storage/1001588727_9ea12d00.mp4";
const VIDEO_COREGRID_HUB = "/manus-storage/1001588728_de02bdc0.mp4";
const VIDEO_RECYCLING_OPS = "/manus-storage/1001588738_86dfabf6.mp4";

/* ═══════════════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ═══════════════════════════════════════════════════════════
   1. NAVBAR — Clean, professional, like Glencore/BHP

/* ═══════════════════════════════════════════════════════════
   2. HERO — World-class animated hero like BlackRock/Glencore
   ═══════════════════════════════════════════════════════════ */

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden">
      {/* Full-bleed cinematic video background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_IMG}
          className="w-full h-full object-cover"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/70 to-navy/90" />
      </div>

      <div className="container relative z-10 pt-24 lg:pt-0">
        <div className="max-w-4xl">
          {/* Animated line accent */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="h-[2px] bg-copper mb-8"
          />

          {/* Main headline - premium static editorial style */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-heading text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6"
          >
            Securing the Core <br className="hidden sm:inline" />
            <span className="text-chlorophyll italic font-editorial font-normal">Resources</span> of Progress
          </motion.h1>

          {/* Subtitle with improved copy and soft fade-in */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white/70 text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-2xl mb-10 font-light"
          >
            Headquartered in JAFZA, Dubai, we route critical virgin ores and premium circular alloys to manufacturers across 50+ nations—combining deep industry relationships with end-to-end logistics.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#divisions">
              <Button
                size="lg"
                className="bg-copper text-white font-bold text-sm px-8 py-6 hover:bg-copper/90 rounded-sm group border-0"
              >
                Explore Our Divisions
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
              </Button>
            </a>
            <a href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white font-medium text-sm px-8 py-6 hover:bg-white/5 bg-transparent rounded-sm"
              >
                Get in Touch
              </Button>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Sleek Mouse/Pill Style Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-[24px] h-[40px] border-2 border-white/20 rounded-full flex justify-center p-1.5 opacity-60">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   3. STATS BAR — Clean, light, confident numbers
   ═══════════════════════════════════════════════════════════ */

function StatsBar() {
  const stats = [
    { value: "50+", label: "Countries" },
    { value: "6", label: "Continents" },
    { value: "3", label: "Divisions" },
    { value: "JAFZA", label: "Dubai HQ" },
  ];

  return (
    <section className="bg-sand border-b border-stone">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-stone">
          {stats.map((s) => (
            <div key={s.label} className="py-8 lg:py-10 text-center">
              <div className="font-heading text-3xl sm:text-4xl font-bold text-navy">
                {s.value}
              </div>
              <div className="text-steel text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   VIDEO SHOWREEL — Cinematic brand video section
   ═══════════════════════════════════════════════════════════ */

function VideoShowreel() {
  const [activeVideo, setActiveVideo] = useState(0);

  const videos = [
    { src: VIDEO_SMARTCYCLE_SORTING, title: "SmartCycle Sorting", desc: "AI-powered robotic sorting of copper, aluminium, and plastics" },
    { src: VIDEO_COREGRID_HUB, title: "CoreGrid Hub", desc: "OmniWorks logistics center with automated material handling" },
    { src: VIDEO_RECYCLING_OPS, title: "Recycling Operations", desc: "Icobo workers operating AI sorting on conveyor systems" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-gradient-deep relative overflow-hidden">
      {/* Subtle copper accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-copper to-transparent" />

      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center mb-12"
        >
          <motion.span variants={fadeUp} className="text-copper text-sm font-semibold tracking-widest uppercase mb-3 block">
            Our Operations
          </motion.span>
          <motion.h2 variants={fadeUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            See How We Power the <span className="text-shimmer">Circular Economy</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/60 text-lg max-w-2xl mx-auto">
            From sourcing raw materials across 50+ nations to delivering premium alloys — watch our global operations in action.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Main video player */}
          <div className="relative aspect-video border border-copper/20 overflow-hidden mb-4">
            <video
              key={videos[activeVideo].src}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={videos[activeVideo].src} type="video/mp4" />
            </video>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/80 to-transparent p-6">
              <h3 className="font-heading text-xl font-bold text-white">{videos[activeVideo].title}</h3>
              <p className="text-white/60 text-sm">{videos[activeVideo].desc}</p>
            </div>
          </div>

          {/* Video thumbnails */}
          <div className="grid grid-cols-3 gap-3">
            {videos.map((v, i) => (
              <button
                key={i}
                onClick={() => setActiveVideo(i)}
                className={`relative aspect-video overflow-hidden border-2 transition-all ${
                  i === activeVideo ? "border-copper" : "border-white/10 hover:border-white/30"
                }`}
              >
                <video muted playsInline className="w-full h-full object-cover pointer-events-none">
                  <source src={v.src} type="video/mp4" />
                </video>
                <div className={`absolute inset-0 flex items-center justify-center ${
                  i === activeVideo ? "bg-copper/20" : "bg-navy/50"
                }`}>
                  <span className="text-white text-xs font-medium px-2 text-center">{v.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom stats strip */}
          <div className="grid grid-cols-3 mt-6 gap-4">
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-copper">24/7</div>
              <div className="text-white/50 text-sm">Operations</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-copper">ISO 9001</div>
              <div className="text-white/50 text-sm">Certified</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-2xl font-bold text-copper">Zero Waste</div>
              <div className="text-white/50 text-sm">Philosophy</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   4. ABOUT — Purpose-driven, editorial, like BHP
   ═══════════════════════════════════════════════════════════ */

function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-8 lg:space-y-12"
        >
          {/* Brand Image - Full width, edge-to-edge on mobile */}
          <motion.div variants={fadeUp} className="-mx-4 sm:-mx-6 lg:mx-0">
            <img
              src={ICOBO_BRAND_IMG}
              alt="Icobo Group — Connecting Resources, Creating Circular Value, Building a Better Tomorrow"
              className="w-full h-auto object-contain lg:rounded-sm lg:shadow-lg"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-4 block">
              About Icobo Group
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-navy leading-tight mb-6">
              Responsibly sourcing the commodities that advance everyday life
            </h2>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-6">
              Headquartered in JAFZA (Jebel Ali Free Zone), Dubai, UAE, Icobo Group is a global materials and circular supply company. We procure and supply metals, recycled materials, ferro alloys, ores, chemicals, and industrial commodities to manufacturers and industries across 6 continents.
            </p>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-6">
              With physical hubs in Dubai, London, and Singapore, we combine deep market relationships, rigorous quality assurance, and end-to-end logistics expertise to deliver reliably at scale.
            </p>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-8">
              Our technology platform, OmniWorks, enhances our operations with intelligent routing and real-time market analytics — but at our core, we are built on people, partnerships, and physical infrastructure.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, text: "Global Network" },
                { icon: Recycle, text: "Circular Economy" },
                { icon: Leaf, text: "ESG Compliant" },
                { icon: Factory, text: "Direct to Manufacturer" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-chlorophyll/10 flex items-center justify-center rounded-sm">
                    <item.icon className="text-chlorophyll" size={18} />
                  </div>
                  <span className="text-navy font-medium text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-6">
              Our vision is to champion the circular economy and sustainable energy for every country in the world — ensuring that every ton of metal waste is transformed into a valuable resource, reducing environmental impact and powering a sustainable future.
            </p>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
              With a team of experienced professionals across Dubai, London, Singapore, India, and the USA, we deliver consistent quality, competitive pricing, and reliable logistics to manufacturers worldwide.
            </p>
          </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   5. THREE PILLARS — The Architecture (clean, premium tiles)
   ═══════════════════════════════════════════════════════════ */

function ThreePillarsSection() {
  const pillars = [
    {
      icon: Cpu,
      name: "OmniWorks",
      subtitle: "Intelligent Logistics",
      description: "Our technology platform that optimizes supply chain routing, real-time pricing, and compliance documentation — making global trade faster and more efficient.",
      features: ["Supply chain optimization", "Real-time LME pricing", "Automated documentation", "Market intelligence"],
      color: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100",
      link: "/omniworks",
      image: OMNIWORKS_IMG,
    },
    {
      icon: Recycle,
      name: "SmartCycle",
      subtitle: "Circular Processing",
      description: "Our network of FTZ-based sorting facilities and induction foundries. Transforming global scrap into 99.9% pure CuproGen™ and AeroCore™ green ingots.",
      features: ["Advanced sorting facilities", "Induction foundries", "99.9% purity grade", "CBAM-exempt output"],
      color: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100",
      link: "/smartcycle",
      image: SMARTCYCLE_IMG,
    },
    {
      icon: Mountain,
      name: "Mantle",
      subtitle: "Virgin Extraction & Supply",
      description: "Direct-to-source procurement of bulk iron ore, copper, and critical minerals from frontier extraction sites worldwide.",
      features: ["Direct mine relationships", "Bulk commodities", "Critical minerals", "Consistent supply"],
      color: "bg-amber-50",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100",
      link: "/mantle",
      image: MANTLE_IMG,
    },
  ];

  return (
    <section id="divisions" className="py-20 lg:py-28 bg-stone">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-3 block">
              What We Do
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-navy leading-tight mb-4">
              Three integrated divisions
            </h2>
            <p className="text-gray-500 text-base lg:text-lg max-w-2xl mx-auto">
              From intelligent logistics and circular processing to direct-source extraction — our divisions work together to deliver complete supply chain solutions.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.name}
                variants={fadeUp}
                className={`bg-cream border ${pillar.borderColor} overflow-hidden hover:shadow-lg hover:border-copper/30 transition-all duration-300`}
              >
                {/* Division Image */}
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={`${pillar.name} operations`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 lg:p-10">
                <div className={`w-14 h-14 ${pillar.color} flex items-center justify-center rounded-sm mb-6`}>
                  <pillar.icon className={pillar.iconColor} size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-1">{pillar.name}</h3>
                <span className="text-gray-400 text-sm font-medium block mb-4">{pillar.subtitle}</span>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-6">{pillar.description}</p>
                <ul className="space-y-2 mb-6">
                  {pillar.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="w-1.5 h-1.5 bg-chlorophyll rounded-full shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={pillar.link} className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-chlorophyll transition-colors">
                  Learn more <ArrowRight size={14} />
                </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   6. RESOURCE SLIDER — Premium configurator style
   ═══════════════════════════════════════════════════════════ */

function ResourceSlider() {
  const [blend, setBlend] = useState(50);

  const recycledPct = blend;
  const virginPct = 100 - blend;
  const carbonSaved = Math.round(recycledPct * 0.85);
  const creditsEarned = Math.round(recycledPct * 12.5);
  const estimatedPrice = Math.round(2400 + (virginPct * 18));

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <span className="text-copper text-sm font-semibold tracking-wide uppercase mb-3 block">
              Blend Configurator
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
              Configure your material blend
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Adjust the ratio between virgin ore and recycled alloy to see the impact on cost, carbon savings, and ESG compliance.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-sand border border-stone p-8 lg:p-12">
            {/* Slider */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-700">
                  <Mountain size={14} className="inline mr-1.5 text-amber-600" />
                  Mantle Virgin Ore — {virginPct}%
                </span>
                <span className="text-sm font-medium text-gray-700">
                  <Recycle size={14} className="inline mr-1.5 text-emerald-600" />
                  SmartCycle Recycled — {recycledPct}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={blend}
                onChange={(e) => setBlend(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-full cursor-pointer accent-chlorophyll"
                style={{ background: `linear-gradient(to right, #059669 0%, #059669 ${blend}%, #d97706 ${blend}%, #d97706 100%)` }}
              />
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-cream border border-stone">
                <TrendingDown className="mx-auto text-chlorophyll mb-3" size={24} />
                <div className="font-heading text-3xl font-bold text-navy">{carbonSaved}%</div>
                <div className="text-steel text-sm mt-1">Carbon Reduction</div>
              </div>
              <div className="text-center p-6 bg-cream border border-stone">
                <Leaf className="mx-auto text-chlorophyll mb-3" size={24} />
                <div className="font-heading text-3xl font-bold text-navy">{creditsEarned}</div>
                <div className="text-steel text-sm mt-1">Carbon Credits / 1000 MT</div>
              </div>
              <div className="text-center p-6 bg-cream border border-stone">
                <DollarSign className="mx-auto text-copper mb-3" size={24} />
                <div className="font-heading text-3xl font-bold text-navy">${estimatedPrice}</div>
                <div className="text-steel text-sm mt-1">Est. Price / MT</div>
              </div>
            </div>

            <p className="text-center text-gray-400 text-xs mt-6">
              Estimates based on current LME benchmarks. Contact us for a precise quotation.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   7. ESG & CARBON COMPLIANCE — Weaponized sales pitch
   ═══════════════════════════════════════════════════════════ */

function ESGComplianceSection() {
  return (
    <section id="esg" className="py-20 lg:py-28 bg-navy">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={fadeUp}>
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-4 block">
              ESG & Carbon Compliance
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-white leading-tight mb-6">
              Bypass CBAM.
              <br />
              <span className="text-chlorophyll">Save millions.</span>
            </h2>
            <p className="text-white/70 text-base lg:text-lg leading-relaxed mb-6">
              The European Carbon Border Adjustment Mechanism (CBAM) imposes carbon taxes of €50–100 per ton of CO₂ on imported materials. Manufacturers importing conventional metals face millions in additional costs.
            </p>
            <p className="text-white/70 text-base lg:text-lg leading-relaxed mb-8">
              By sourcing SmartCycle CuproGen™ and AeroCore™ alloys — produced from recycled feedstock using 74–95% less energy than virgin production — your imports automatically qualify for CBAM exemption. This is not just sustainability. It is a competitive financial advantage.
            </p>
            <div className="space-y-4">
              {[
                { stat: "74–95%", desc: "Less energy than virgin production" },
                { stat: "€50–100", desc: "Per ton CO₂ tax avoided" },
                { stat: "99.9%", desc: "Purity — identical to virgin grade" },
              ].map((item) => (
                <div key={item.stat} className="flex items-center gap-4">
                  <span className="font-heading text-xl font-bold text-chlorophyll min-w-[100px]">{item.stat}</span>
                  <span className="text-white/50 text-sm">{item.desc}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-6">
            <div className="bg-white/5 border border-white/10 p-8">
              <h3 className="font-heading text-lg font-bold text-white mb-4">For EU Manufacturers</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                If you are an automaker, construction firm, or industrial manufacturer importing metals into the EU — CBAM compliance is now mandatory. Non-compliance means paying carbon taxes that erode your margins.
              </p>
              <p className="text-white/50 text-sm leading-relaxed">
                Our SmartCycle alloys come with full lifecycle carbon documentation, third-party verified emissions data, and automatic CBAM qualification certificates.
              </p>
            </div>
            <div className="bg-chlorophyll/10 border border-chlorophyll/20 p-8">
              <h3 className="font-heading text-lg font-bold text-chlorophyll mb-2">Ready to reduce your carbon liability?</h3>
              <p className="text-white/50 text-sm mb-4">
                Contact our ESG team for a compliance assessment and pricing.
              </p>
              <a href="#contact">
                <Button className="bg-chlorophyll text-navy font-bold text-sm px-6 rounded-sm hover:bg-chlorophyll/90">
                  Request ESG Assessment <ArrowRight className="ml-2" size={14} />
                </Button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   8. GLOBAL REACH — Clean, map-inspired
   ═══════════════════════════════════════════════════════════ */

function GlobalSection() {
  const regions = [
    { name: "Middle East", flag: "🇦🇪", detail: "UAE, Saudi Arabia, Oman, Kuwait, Qatar, Turkey", role: "Global HQ" },
    { name: "South Asia", flag: "🇮🇳", detail: "India, Bangladesh, Pakistan, Sri Lanka", role: "Major Market" },
    { name: "East Asia", flag: "🇨🇳", detail: "China, South Korea, Japan, Taiwan", role: "Key Buyer" },
    { name: "Southeast Asia", flag: "🇸🇬", detail: "Singapore, Malaysia, Vietnam, Indonesia, Thailand", role: "Growth Market" },
    { name: "Europe", flag: "🇪🇺", detail: "UK, Germany, Netherlands, Italy, Spain, France", role: "Premium Market" },
    { name: "Americas", flag: "🇺🇸", detail: "USA, Canada, Brazil, Paraguay, Chile, Argentina", role: "Supply & Trade" },
    { name: "Africa", flag: "🇿🇦", detail: "South Africa, Nigeria, Egypt, Kenya, Ghana", role: "Growth Engine" },
    { name: "Oceania", flag: "🇦🇺", detail: "Australia, New Zealand", role: "Strategic Supply" },
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-stone">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-3 block">
              Global Reach
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-navy leading-tight mb-4">
              Operating across 6 continents
            </h2>
            <p className="text-gray-500 text-base lg:text-lg max-w-2xl mx-auto">
              From our JAFZA headquarters, we connect frontier extraction sites to advanced manufacturing hubs worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {regions.map((r) => (
              <motion.div key={r.name} variants={fadeUp} className="group">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{r.flag}</span>
                  <h3 className="font-heading text-base font-bold text-navy">{r.name}</h3>
                </div>
                <span className="text-chlorophyll text-xs font-semibold uppercase block mb-1.5">
                  {r.role}
                </span>
                <p className="text-gray-400 text-xs leading-relaxed">{r.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   9. ASSOCIATIONS — Clean logo strip
   ═══════════════════════════════════════════════════════════ */

function AssociationsStrip() {
  return (
    <section className="py-14 lg:py-16 bg-stone border-y border-stone">
      <div className="container">
        <p className="text-center text-gray-400 text-sm mb-8">
          Member of Leading Industry Associations
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
          {ASSOCIATION_LOGOS.map((a) => (
            <div key={a.name} className="group flex flex-col items-center gap-2">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white border border-gray-100 flex items-center justify-center p-3 rounded-sm">
                <img src={a.logo} alt={a.full} className="w-full h-full object-contain" />
              </div>
              <span className="text-gray-500 text-[11px] font-medium">{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   9B. TRUSTED BY — Industry sectors we serve
   ═══════════════════════════════════════════════════════════ */

function TrustedBySection() {
  const industries = [
    { name: "Automotive", desc: "OEMs & Tier-1 suppliers" },
    { name: "Aerospace", desc: "Airframe & engine manufacturers" },
    { name: "Construction", desc: "Infrastructure & development" },
    { name: "Energy", desc: "Renewables & power generation" },
    { name: "Shipbuilding", desc: "Naval & commercial marine" },
    { name: "Electronics", desc: "Semiconductor & PCB" },
  ];

  return (
    <section className="py-16 lg:py-24 bg-navy">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="text-center text-white/50 text-sm tracking-wide uppercase mb-3">
            Trusted Across Industries
          </motion.p>
          <motion.h3 variants={fadeUp} className="text-center font-heading text-2xl sm:text-3xl font-bold text-white mb-12">
            Supplying the world's leading manufacturers
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
            {industries.map((ind) => (
              <motion.div
                key={ind.name}
                variants={fadeUp}
                className="text-center p-6 border border-white/10 hover:border-chlorophyll/30 transition-colors"
              >
                <div className="font-heading text-lg font-bold text-white mb-1">{ind.name}</div>
                <div className="text-white/40 text-xs">{ind.desc}</div>
              </motion.div>
            ))}
          </div>

          {/* Partner Logos */}
          <motion.div variants={fadeUp}>
            <p className="text-center text-copper text-sm font-semibold tracking-widest uppercase mb-8">
              Our Partners & Certifiers
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-14">
              {PARTNER_LOGOS.map((partner) => (
                <div
                  key={partner.name}
                  className="w-28 h-16 lg:w-36 lg:h-20 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-300"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain filter brightness-0 invert"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   10. TEAM — Leadership, clean and professional
   ═══════════════════════════════════════════════════════════ */

function TeamSection() {
  const team = [
    { name: "Mohammed Anfas", role: "Co-Founder & Executive Leader", desc: "Driving international trade and sustainable recycling. Executive leadership with expertise in sales analytics and global market strategy.", location: "London, United Kingdom", linkedin: "https://www.linkedin.com/in/mohammed-anfas-6ab3541b4" },
    { name: "Salman Faris", role: "CEO & Co-Founder", desc: "Research analyst driving the company's mission for circular economy and sustainable energy across global markets.", location: "United Arab Emirates", linkedin: "https://www.linkedin.com/in/salmanfaris-c-80275b1b5" },
    { name: "Muhammed Fairoos", role: "Co-Founder & Managing Director", desc: "Sustainable recycling advocate and corporate leader. Managing global operations across Icobo Group and Icobo Marketing.", location: "London, United Kingdom", linkedin: "https://www.linkedin.com/in/muhammed-fairoos-1240722a3" },
    { name: "Muhammed Anas Ampalapalli", role: "Chief Financial Officer", desc: "Senior MEP Engineer with expertise in financial strategy, investor relations, and fiscal governance.", location: "Dubai, United Arab Emirates", linkedin: "https://www.linkedin.com/in/muhammed-anas-ampalapalli-269691b0" },
    { name: "Muhammed Riyas", role: "Director, Business Development", desc: "Expanding global partnerships and market penetration across continents.", location: "United Arab Emirates", linkedin: "" },
    { name: "Sahla Jasmine", role: "Chief Operating Officer", desc: "Leading operations, ESG compliance, sustainability strategy, and circular economy initiatives at Icobo Group.", location: "Kozhikode, Kerala, India", linkedin: "https://www.linkedin.com/in/sahla-jasmine-306784264" },
  ];

  return (
    <section id="team" className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-3 block">
              Leadership
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-navy leading-tight mb-4">
              Our leadership team
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Six directors with a shared vision — building sovereign-grade infrastructure for the global circular economy.
            </p>
            <div className="flex justify-center gap-4 mt-6">
              {[
                { href: "https://www.linkedin.com/company/icobo-group/", icon: Linkedin, label: "LinkedIn" },
                { href: "https://www.instagram.com/icobogroup", icon: Instagram, label: "Instagram" },
                { href: "https://www.facebook.com/share/18fnyF9PPJ/", icon: Facebook, label: "Facebook" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 hover:border-chlorophyll/50 transition-all text-gray-500 hover:text-navy rounded-sm text-xs"
                >
                  <social.icon size={14} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                className="group border border-stone bg-sand p-6 hover:border-copper/40 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy group-hover:text-chlorophyll transition-colors">{member.name}</h3>
                    <p className="text-chlorophyll text-xs font-semibold uppercase mt-1">
                      {member.role}
                    </p>
                  </div>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 flex items-center justify-center text-gray-300 hover:text-[#0A66C2] transition-colors shrink-0"
                    >
                      <Linkedin size={16} />
                    </a>
                  )}
                </div>
                <p className="text-gray-400 text-xs flex items-center gap-1.5 mb-3">
                  <MapPin size={10} />
                  {member.location}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   11. TESTIMONIALS — Clean, editorial quotes
   ═══════════════════════════════════════════════════════════ */

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonials = [
    {
      quote: "We have been sourcing HMS 1&2 and shredded steel scrap from Icobo Group for our induction furnaces. Every shipment arrives on specification — correct composition, proper documentation, and on-time delivery.",
      name: "Rajesh Mehta",
      role: "Director of Procurement, Steel Foundry",
      region: "Gujarat, India",
    },
    {
      quote: "Finding consistent quality copper scrap at competitive LME-linked pricing is critical. Icobo Group delivers Birch/Cliff and Millberry copper with full SGS inspection reports. They have become our preferred supplier.",
      name: "Hans Keller",
      role: "Head of Raw Materials, Non-Ferrous Smelter",
      region: "Dortmund, Germany",
    },
    {
      quote: "What impressed us most is their complete supply chain management — from sourcing aluminium scrap in the UK to CIF delivery at Jebel Ali. The documentation, LC handling, and customs coordination were seamless.",
      name: "Ahmed Al-Rashid",
      role: "VP Supply Chain, Industrial Manufacturing",
      region: "Riyadh, Saudi Arabia",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-20 lg:py-28 bg-sand">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-3 block">
              Client Testimonials
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Trusted by industries worldwide
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-3xl mx-auto text-center">
            <Quote className="text-chlorophyll/30 mx-auto mb-6" size={36} />
            <div className="relative min-h-[280px] sm:min-h-[200px] lg:min-h-[180px]">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="absolute inset-0 transition-all duration-700 flex flex-col items-center justify-center"
                  style={{ opacity: activeIndex === i ? 1 : 0, transform: activeIndex === i ? "translateY(0)" : "translateY(10px)" }}
                >
                  <p className="text-gray-600 text-lg sm:text-xl leading-relaxed mb-8 italic">
                    "{t.quote}"
                  </p>
                  <div>
                    <div className="font-heading text-sm font-bold text-navy">{t.name}</div>
                    <div className="text-gray-400 text-xs mt-1">{t.role}</div>
                    <div className="text-chlorophyll text-xs mt-0.5">{t.region}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`transition-all duration-300 rounded-full ${
                    activeIndex === i ? "w-8 h-2 bg-chlorophyll" : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   12. CTA — Clean, confident
   ═══════════════════════════════════════════════════════════ */

function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={BG_DIVISIONS} alt="Port operations" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
      </div>

      <div className="container relative z-10 py-20 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.h2 variants={fadeUp} className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Ready to build a stronger supply chain?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/60 text-base lg:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Whether you need virgin ores, recycled alloys, or a custom blend — our three divisions deliver end-to-end with quality, reliability, and global reach.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact">
              <Button
                size="lg"
                className="bg-chlorophyll text-navy font-bold text-sm px-8 py-5 hover:bg-chlorophyll/90 rounded-sm"
              >
                Contact Us <ArrowRight className="ml-2" size={16} />
              </Button>
            </a>
            <a href="/app">
              <Button
                size="lg"
                className="bg-white/10 border border-white/20 text-white font-medium text-sm px-8 py-5 hover:bg-white/15 rounded-sm"
              >
                Access Client Portal
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   13. CONTACT — Professional form
   ═══════════════════════════════════════════════════════════ */

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid lg:grid-cols-2 gap-16"
        >
          <motion.div variants={fadeUp}>
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-4 block">
              Get in Touch
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-6">
              Let's discuss your requirements
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-lg">
              Whether you're a manufacturer seeking raw materials, a sovereign fund exploring the circular economy, or a giga-project requiring bulk supply — we'd love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-chlorophyll/10 flex items-center justify-center rounded-sm shrink-0">
                  <Mail className="text-chlorophyll" size={16} />
                </div>
                <div>
                  <div className="text-navy font-heading font-bold text-sm mb-1">Email</div>
                  <a href="mailto:info@icobogroup.com" className="text-gray-500 text-sm hover:text-chlorophyll transition-colors block">info@icobogroup.com</a>
                  <a href="mailto:sales@icobogroup.com" className="text-gray-500 text-sm hover:text-chlorophyll transition-colors block">sales@icobogroup.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-chlorophyll/10 flex items-center justify-center rounded-sm shrink-0">
                  <Phone className="text-chlorophyll" size={16} />
                </div>
                <div>
                  <div className="text-navy font-heading font-bold text-sm mb-1">Phone</div>
                  <a href="tel:+971526263107" className="text-gray-500 text-sm hover:text-chlorophyll transition-colors block">+971 526263107 (UAE)</a>
                  <a href="tel:+447459532189" className="text-gray-500 text-sm hover:text-chlorophyll transition-colors block">+44 7459532189 (UK)</a>
                  <a href="tel:+918136970738" className="text-gray-500 text-sm hover:text-chlorophyll transition-colors block">+91 8136970738 (India)</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 bg-chlorophyll/10 flex items-center justify-center rounded-sm shrink-0">
                  <MapPin className="text-chlorophyll" size={16} />
                </div>
                <div>
                  <div className="text-navy font-heading font-bold text-sm mb-1">Headquarters</div>
                  <div className="text-gray-500 text-sm">
                    JAFZA (Jebel Ali Free Zone)<br />Dubai, United Arab Emirates
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="text-gray-400 text-xs uppercase tracking-wide mb-3">Global Offices</div>
                <div className="grid grid-cols-3 gap-2 text-gray-500 text-xs">
                  <span>🇦🇪 Dubai (HQ)</span>
                  <span>🇬🇧 London</span>
                  <span>🇮🇳 Kerala</span>
                  <span>🇮🇳 Tamil Nadu</span>
                  <span>🇸🇬 Singapore</span>
                  <span>🇺🇸 United States</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <form
              onSubmit={handleSubmit}
              className="bg-sand border border-stone p-8 lg:p-10"
            >
              <div className="space-y-5">
                <div>
                  <label className="block text-navy font-heading text-sm font-bold mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-cream border border-stone text-navy px-4 py-3 focus:border-copper focus:outline-none transition-colors placeholder:text-gray-400 text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-navy font-heading text-sm font-bold mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-cream border border-stone text-navy px-4 py-3 focus:border-copper focus:outline-none transition-colors placeholder:text-gray-400 text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-navy font-heading text-sm font-bold mb-2">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-cream border border-stone text-navy px-4 py-3 focus:border-copper focus:outline-none transition-colors placeholder:text-gray-400 text-sm"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label className="block text-navy font-heading text-sm font-bold mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-cream border border-stone text-navy px-4 py-3 focus:border-copper focus:outline-none transition-colors resize-none placeholder:text-gray-400 text-sm"
                    placeholder="How can we help you?"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-navy text-white font-heading font-bold text-base py-5 hover:bg-navy/90 rounded-sm"
                >
                  Send Message <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   14. FAQ — Clean accordion
   ═══════════════════════════════════════════════════════════ */

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: "What is OmniWorks?", a: "OmniWorks is our technology platform that optimizes supply chain logistics, real-time pricing, and trade documentation. It helps us route materials more efficiently, track LME benchmarks, and streamline customs clearance across our global network." },
    { q: "What are CuproGen™ and AeroCore™?", a: "CuproGen™ is our 99.9% pure copper alloy produced from recycled feedstock through SmartCycle's advanced sorting facilities and induction foundries. AeroCore™ is our premium aluminium green ingot with identical purity — both qualify for CBAM exemption." },
    { q: "Which countries does Icobo Group operate in?", a: "We are headquartered in JAFZA, Dubai, UAE. We procure globally and supply to buyers across the Middle East, South Asia, East Asia, Southeast Asia, Europe, Africa, and the Americas — covering 50+ countries across 6 continents." },
    { q: "How does buying from ICOBO help with CBAM compliance?", a: "The European CBAM taxes carbon-intensive imports at €50-100 per ton of CO₂. SmartCycle alloys are produced from recycled feedstock using 74-95% less energy than virgin production, automatically qualifying for CBAM exemption." },
    { q: "What is the minimum order quantity?", a: "Our minimum order typically starts from one 20ft container (approximately 20-25 MT for ferrous scrap). For non-ferrous metals and custom blends, we can accommodate smaller quantities depending on grade and destination." },
    { q: "How do I access the Client Portal?", a: "Click the 'Client Portal' button in the navigation bar or visit the platform section. The portal provides access to real-time market intelligence, procurement tools, and custom blend configuration." },
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-gray-50">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="max-w-3xl mx-auto"
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <span className="text-chlorophyll text-sm font-semibold tracking-wide uppercase mb-3 block">
              FAQ
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Frequently asked questions
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`border transition-all duration-300 bg-cream ${
                  openIndex === i
                    ? "border-copper/40"
                    : "border-stone hover:border-copper/20"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
                >
                  <span className="font-heading text-[15px] font-bold text-navy pr-4">{faq.q}</span>
                  <span className="shrink-0">
                    {openIndex === i ? (
                      <ChevronUp className="text-copper" size={18} />
                    ) : (
                      <ChevronDown className="text-gray-300" size={18} />
                    )}
                  </span>
                </button>
                {openIndex === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 lg:px-6 pb-5 lg:pb-6"
                  >
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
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

/* ═══════════════════════════════════════════════════════════
   15. FOOTER — Clean, professional
   ═══════════════════════════════════════════════════════════ */


/* ═══════════════════════════════════════════════════════════
   PAGE EXPORT
   ═══════════════════════════════════════════════════════════ */

export default function Home() {
  useSEO({
    title: "Icobo Group | Global Materials & Circular Supply",
    description: "Global materials and circular supply company headquartered in JAFZA, Dubai. Sourcing, processing, and delivering metals, alloys, and industrial commodities across 50+ nations and 6 continents.",
    keywords: "Icobo Group, global materials supply, circular economy, metal trading Dubai, CuproGen, AeroCore, CBAM compliance, ferro alloys, recycled metals, industrial commodities"
  });

  return (
    <div className="min-h-screen bg-cream">
      <SiteNavbar variant="transparent" />
      <HeroSection />
      <StatsBar />
      <VideoShowreel />
      <AboutSection />
      <ThreePillarsSection />
      <ResourceSlider />
      <ESGComplianceSection />
      <GlobalSection />
      <AssociationsStrip />
      <TrustedBySection />
      <TeamSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
      <FAQSection />
      <SiteFooter />
    </div>
  );
}
