import { useSEO } from "@/hooks/useSEO";
import { motion } from "framer-motion";
import {
  Mountain,
  ArrowRight,
  ArrowLeft,
  Globe,
  Truck,
  Shield,
  MapPin,
  Pickaxe,
  Gem,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

// Real company images
const MANTLE_HERO = "/manus-storage/1001588729_a6ef807c.jpg";
const MANTLE_OPS_1 = "/manus-storage/1001588736_201e3db6.jpg";
const MANTLE_OPS_2 = "/manus-storage/1001588737_bfbe275e.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Mantle() {
  useSEO({
    title: "Mantle | Virgin Extraction | Icobo Group",
    description: "Mantle — direct-to-source frontier extraction of bulk iron, copper, and critical earth elements feeding the global industrial baseline.",
    keywords: "Mantle, virgin extraction, iron ore, copper, critical minerals, bulk commodities, Icobo Group"
  });

  const commodities = [
    {
      name: "Iron Ore",
      grade: "Fe 62%+ Fines & Lump",
      origins: ["Australia", "Brazil", "India", "South Africa"],
      applications: "Steelmaking, construction, infrastructure",
    },
    {
      name: "Copper Concentrate",
      grade: "Cu 25-30%",
      origins: ["Chile", "Peru", "DRC", "Zambia"],
      applications: "Electrical, electronics, renewable energy",
    },
    {
      name: "Manganese Ore",
      grade: "Mn 36-44%",
      origins: ["South Africa", "Gabon", "Ghana"],
      applications: "Steel alloys, batteries, chemicals",
    },
    {
      name: "Chrome Ore",
      grade: "Cr₂O₃ 40-46%",
      origins: ["South Africa", "Turkey", "India"],
      applications: "Stainless steel, ferrochrome, refractories",
    },
    {
      name: "Bauxite",
      grade: "Al₂O₃ 45-55%",
      origins: ["Guinea", "Australia", "India"],
      applications: "Aluminium smelting, refractories, chemicals",
    },
    {
      name: "Critical Minerals",
      grade: "Lithium, Cobalt, REE",
      origins: ["DRC", "Australia", "Chile", "China"],
      applications: "EV batteries, semiconductors, defence",
    },
  ];

  const advantages = [
    {
      icon: MapPin,
      title: "Direct-to-Source",
      desc: "Relationships with mine operators and government concessions across 4 continents. No intermediary markups.",
    },
    {
      icon: Globe,
      title: "Multi-Origin Diversification",
      desc: "Never dependent on a single source. Geopolitical risk managed through diversified procurement across 20+ countries.",
    },
    {
      icon: Truck,
      title: "Integrated Logistics",
      desc: "From pit to port to factory. Full supply chain management including bulk carrier chartering and port operations.",
    },
    {
      icon: Shield,
      title: "Compliance & Traceability",
      desc: "Full chain-of-custody documentation. Conflict mineral compliance, ESG audits, and origin certification.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SiteNavbar />

      {/* Hero */}
      <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-b from-amber-50 to-white">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-1.5 text-sm font-medium rounded-full mb-6">
              <Mountain size={14} />
              The Virgin Extraction
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
              Feeding the global
              <br />
              <span className="text-amber-600">industrial baseline</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-600 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              Mantle is our direct-to-source frontier extraction division. Bulk iron, copper, critical earth elements, and industrial minerals — procured at origin and delivered at scale to manufacturers worldwide.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#commodities">
                <Button size="lg" className="bg-amber-600 text-white font-medium px-8 py-5 hover:bg-amber-700 rounded-sm">
                  View Commodities <ArrowRight className="ml-2" size={16} />
                </Button>
              </a>
              <a href="/#contact">
                <Button size="lg" variant="outline" className="border-gray-300 text-navy font-medium px-8 py-5 hover:bg-gray-50 bg-transparent rounded-sm">
                  Request Quote
                </Button>
              </a>
            </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div variants={fadeUp} className="relative">
              <img
                src={MANTLE_HERO}
                alt="Mantle extraction operations - mining and raw materials"
                className="w-full h-[400px] object-cover shadow-xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Operations Gallery */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="relative h-64 overflow-hidden shadow-lg">
              <img src={MANTLE_OPS_1} alt="Mantle mining operations" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-900/70 to-transparent p-4">
                <h3 className="font-heading text-sm font-bold text-white">Extraction Operations</h3>
              </div>
            </div>
            <div className="relative h-64 overflow-hidden shadow-lg">
              <img src={MANTLE_OPS_2} alt="Mantle raw materials processing" className="w-full h-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-900/70 to-transparent p-4">
                <h3 className="font-heading text-sm font-bold text-white">Raw Materials Processing</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-14 bg-amber-900">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "20+", label: "Source Countries" },
              { value: "6", label: "Commodity Classes" },
              { value: "Direct", label: "Mine-to-Factory" },
              { value: "4", label: "Continents" },
            ].map((m) => (
              <div key={m.label}>
                <div className="font-heading text-3xl font-bold text-white">{m.value}</div>
                <div className="text-white/50 text-sm mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commodities */}
      <section id="commodities" className="py-20 lg:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-amber-600 text-sm font-semibold tracking-wide uppercase mb-3 block">
                Commodity Portfolio
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                The raw materials that build the world
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Bulk commodities and critical minerals sourced directly from frontier extraction sites.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {commodities.map((c) => (
                <motion.div
                  key={c.name}
                  variants={fadeUp}
                  className="p-6 border border-gray-100 hover:border-amber-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Gem className="text-amber-600" size={20} />
                    <h3 className="font-heading text-lg font-bold text-navy">{c.name}</h3>
                  </div>
                  <span className="text-amber-600 text-sm font-medium block mb-3">{c.grade}</span>
                  <p className="text-gray-500 text-sm mb-3">{c.applications}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.origins.map((o) => (
                      <span key={o} className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5">
                        {o}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                The Mantle advantage
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {advantages.map((a) => (
                <motion.div
                  key={a.title}
                  variants={fadeUp}
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 bg-amber-50 flex items-center justify-center shrink-0 rounded-sm">
                    <a.icon className="text-amber-600" size={22} />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-navy mb-2">{a.title}</h4>
                    <p className="text-gray-600 text-[15px] leading-relaxed">{a.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-navy">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Pickaxe className="text-amber-400 mx-auto mb-6" size={40} />
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight mb-6">
              Secure your supply baseline
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Whether you need 10,000 tonnes of iron ore or a strategic allocation of critical minerals, Mantle delivers direct-to-source procurement at sovereign scale.
            </p>
            <a href="/#contact">
              <Button size="lg" className="bg-amber-600 text-white font-medium px-8 py-5 hover:bg-amber-700 rounded-sm">
                Request a Quote <ArrowRight className="ml-2" size={16} />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
