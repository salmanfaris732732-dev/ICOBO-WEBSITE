import { useSEO } from "@/hooks/useSEO";
import { motion } from "framer-motion";
import {
  Recycle,
  ArrowRight,
  ArrowLeft,
  Leaf,
  Factory,
  Shield,
  Zap,
  Award,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

// Real company images
const SMARTCYCLE_HERO = "/manus-storage/1001588733_d293363f.jpg";
const SMARTCYCLE_OPS_1 = "/manus-storage/1001588734_292d1272.jpg";
const SMARTCYCLE_OPS_2 = "/manus-storage/1001588735_7c488c06.jpg";
const SMARTCYCLE_VIDEO = "/manus-storage/1001588727_9ea12d00.mp4";
const SMARTCYCLE_VIDEO_2 = "/manus-storage/1001588738_86dfabf6.mp4";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function SmartCycle() {
  useSEO({
    title: "SmartCycle | Circular Processing | Icobo Group",
    description: "SmartCycle — FTZ-based AI sorting grids and induction foundries transforming distressed global scrap into 99.9% pure CuproGen™ and AeroCore™ green ingots.",
    keywords: "SmartCycle, CuproGen, AeroCore, circular economy, recycled alloys, green ingots, CBAM, Icobo Group"
  });

  const products = [
    {
      name: "CuproGen™",
      grade: "99.9% Pure Copper",
      desc: "Premium recycled copper alloy derived from AI-sorted electronic and industrial scrap. Meets LME Grade A specifications.",
      specs: ["LME Grade A certified", "CBAM-exempt", "Carbon footprint: 0.8 tCO₂/t", "Available in cathode & wire rod"],
    },
    {
      name: "AeroCore™",
      grade: "Aerospace-Grade Aluminium",
      desc: "High-purity recycled aluminium alloy engineered for aerospace and automotive applications. Zero-virgin-content option available.",
      specs: ["6061/7075 equivalent", "CBAM-exempt", "Carbon footprint: 0.4 tCO₂/t", "Sheet, billet & extrusion"],
    },
  ];

  const process = [
    {
      icon: BarChart3,
      title: "AI Sorting Grid",
      desc: "Computer vision and spectroscopy classify incoming scrap by alloy composition in real time. 99.7% sorting accuracy.",
    },
    {
      icon: Factory,
      title: "Induction Foundry",
      desc: "Electric induction furnaces powered by renewable energy. Zero fossil fuel combustion in the melting process.",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      desc: "Every batch tested with XRF analysis and certified to international standards (ASTM, EN, JIS).",
    },
    {
      icon: Leaf,
      title: "Carbon Certification",
      desc: "Full lifecycle carbon accounting. Each shipment includes verified carbon credit documentation for CBAM compliance.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SiteNavbar />

      {/* Hero */}
      <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 text-sm font-medium rounded-full mb-6">
              <Recycle size={14} />
              The Circular Muscle
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
              Turning scrap into
              <br />
              <span className="text-emerald-600">sovereign-grade alloys</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-600 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              SmartCycle is our network of FTZ-based AI sorting grids and induction foundries. We transform distressed global scrap into 99.9% pure CuproGen™ and AeroCore™ green ingots — fully CBAM-exempt.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#products">
                <Button size="lg" className="bg-emerald-600 text-white font-medium px-8 py-5 hover:bg-emerald-700 rounded-sm">
                  View Products <ArrowRight className="ml-2" size={16} />
                </Button>
              </a>
              <a href="#process">
                <Button size="lg" variant="outline" className="border-gray-300 text-navy font-medium px-8 py-5 hover:bg-gray-50 bg-transparent rounded-sm">
                  Our Process
                </Button>
              </a>
            </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div variants={fadeUp} className="relative">
              <img
                src={SMARTCYCLE_HERO}
                alt="SmartCycle AI sorting facility"
                className="w-full h-[400px] object-cover shadow-xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Operations Videos */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="relative aspect-video overflow-hidden shadow-lg">
              <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                <source src={SMARTCYCLE_VIDEO} type="video/mp4" />
              </video>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-900/70 to-transparent p-4">
                <h3 className="font-heading text-sm font-bold text-white">AI Robotic Sorting</h3>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden shadow-lg">
              <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                <source src={SMARTCYCLE_VIDEO_2} type="video/mp4" />
              </video>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-900/70 to-transparent p-4">
                <h3 className="font-heading text-sm font-bold text-white">Conveyor Processing</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-14 bg-emerald-900">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "99.9%", label: "Purity Grade" },
              { value: "0.8", label: "tCO₂/t (CuproGen)" },
              { value: "100%", label: "CBAM Exempt" },
              { value: "99.7%", label: "Sorting Accuracy" },
            ].map((m) => (
              <div key={m.label}>
                <div className="font-heading text-3xl font-bold text-white">{m.value}</div>
                <div className="text-white/50 text-sm mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 lg:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-emerald-600 text-sm font-semibold tracking-wide uppercase mb-3 block">
                Proprietary Alloys
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                Premium circular materials
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Engineered from recycled feedstock to meet the highest industrial specifications.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-8">
              {products.map((prod) => (
                <motion.div
                  key={prod.name}
                  variants={fadeUp}
                  className="p-8 lg:p-10 border border-gray-100 hover:border-emerald-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Award className="text-emerald-600" size={24} />
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-navy">{prod.name}</h3>
                      <span className="text-emerald-600 text-sm font-medium">{prod.grade}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-6">{prod.desc}</p>
                  <ul className="space-y-2">
                    {prod.specs.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 lg:py-28 bg-gray-50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                From scrap to specification
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                A fully automated, zero-waste circular processing pipeline.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {process.map((p) => (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 bg-emerald-50 flex items-center justify-center shrink-0 rounded-sm">
                    <p.icon className="text-emerald-600" size={22} />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-navy mb-2">{p.title}</h4>
                    <p className="text-gray-600 text-[15px] leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CBAM Advantage */}
      <section className="py-20 lg:py-28 bg-navy">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Leaf className="text-emerald-400 mx-auto mb-6" size={40} />
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight mb-6">
              CBAM-exempt by design
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              Every kilogram of CuproGen™ and AeroCore™ comes with verified carbon lifecycle documentation. EU manufacturers importing SmartCycle alloys pay zero CBAM surcharges — saving an estimated €85–€120 per tonne compared to virgin alternatives.
            </p>
            <a href="/#contact">
              <Button size="lg" className="bg-emerald-600 text-white font-medium px-8 py-5 hover:bg-emerald-700 rounded-sm">
                Request Product Specs <ArrowRight className="ml-2" size={16} />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
