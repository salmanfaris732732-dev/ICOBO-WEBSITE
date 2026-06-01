import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion } from "framer-motion";
import {
  Cpu,
  ArrowRight,
  BarChart3,
  Globe,
  Shield,
  Zap,
  Clock,
  TrendingUp,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

// Real company images
const OMNIWORKS_HERO = "/manus-storage/1001588730_98bb0d55.jpg";
const OMNIWORKS_OPS_1 = "/manus-storage/1001588731_2249cb8d.jpg";
const OMNIWORKS_OPS_2 = "/manus-storage/1001588732_b1fe9558.jpg";
const OMNIWORKS_VIDEO = "/manus-storage/1001588728_de02bdc0.mp4";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function OmniWorks() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useSEO({
    title: "OmniWorks | AI Routing Engine | Icobo Group",
    description: "OmniWorks — our proprietary AI routing engine connecting global supply to manufacturing demand with millisecond LME hedging and automated customs clearance.",
    keywords: "OmniWorks, AI routing, LME hedging, automated customs, supply chain AI, Icobo Group"
  });

  const capabilities = [
    {
      icon: Zap,
      title: "Millisecond LME Hedging",
      desc: "Real-time price locking against London Metal Exchange fluctuations. Protect margins automatically on every transaction.",
    },
    {
      icon: Globe,
      title: "Global Route Optimization",
      desc: "AI calculates the optimal shipping route, port, and carrier combination across 50+ nations in real time.",
    },
    {
      icon: Shield,
      title: "Automated Compliance",
      desc: "Customs documentation, CBAM certificates, and trade sanctions screening — all generated and verified automatically.",
    },
    {
      icon: BarChart3,
      title: "Demand Forecasting",
      desc: "Predictive models analyze manufacturing demand signals across automotive, aerospace, and construction sectors.",
    },
    {
      icon: Clock,
      title: "Real-Time Tracking",
      desc: "End-to-end shipment visibility from source to factory floor. Predictive ETA with 98.5% accuracy.",
    },
    {
      icon: TrendingUp,
      title: "Market Intelligence",
      desc: "Proprietary data feeds from 200+ global commodity exchanges, port authorities, and manufacturing indices.",
    },
  ];

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <SiteNavbar />

      {/* Hero */}
      <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 text-sm font-medium rounded-full mb-6">
              <Cpu size={14} />
              The Digital Matrix
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
              Intelligence that moves
              <br />
              <span className="text-blue-600">the global supply chain</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-600 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              OmniWorks is our proprietary AI routing engine. It connects global raw material supply to manufacturing demand with millisecond LME hedging, automated customs clearance, and predictive logistics optimization.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#waitlist">
                <Button size="lg" className="bg-blue-600 text-white font-medium px-8 py-5 hover:bg-blue-700 rounded-sm">
                  Request Access <ArrowRight className="ml-2" size={16} />
                </Button>
              </a>
              <a href="#capabilities">
                <Button size="lg" variant="outline" className="border-gray-300 text-navy font-medium px-8 py-5 hover:bg-gray-50 bg-transparent rounded-sm">
                  View Capabilities
                </Button>
              </a>
            </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div variants={fadeUp} className="relative">
              <img
                src={OMNIWORKS_HERO}
                alt="OmniWorks logistics hub with automated systems"
                className="w-full h-[400px] object-cover shadow-xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Operations Video */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video overflow-hidden shadow-lg">
              <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                <source src={OMNIWORKS_VIDEO} type="video/mp4" />
              </video>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/70 to-transparent p-6">
                <h3 className="font-heading text-lg font-bold text-white">CoreGrid Hub Operations</h3>
                <p className="text-white/70 text-sm">Automated material handling and logistics coordination</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-14 bg-navy">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "<50ms", label: "Hedging Latency" },
              { value: "200+", label: "Data Feeds" },
              { value: "98.5%", label: "ETA Accuracy" },
              { value: "50+", label: "Nations Covered" },
            ].map((m) => (
              <div key={m.label}>
                <div className="font-heading text-3xl font-bold text-white">{m.value}</div>
                <div className="text-white/50 text-sm mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-20 lg:py-28 bg-white">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <span className="text-blue-600 text-sm font-semibold tracking-wide uppercase mb-3 block">
                Platform Capabilities
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                End-to-end supply chain intelligence
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Every capability designed to reduce cost, eliminate risk, and accelerate delivery.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((cap) => (
                <motion.div
                  key={cap.title}
                  variants={fadeUp}
                  className="p-8 border border-gray-100 hover:border-blue-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-sm mb-5">
                    <cap.icon className="text-blue-600" size={24} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy mb-3">{cap.title}</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed">{cap.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
                How OmniWorks operates
              </h2>
            </motion.div>

            <div className="space-y-8">
              {[
                { step: "01", title: "Demand Signal Ingestion", desc: "Manufacturer submits material requirements — grade, quantity, delivery window, ESG preferences." },
                { step: "02", title: "Global Source Matching", desc: "AI scans Mantle extraction sites and SmartCycle recycling facilities for optimal supply match." },
                { step: "03", title: "Price Lock & Hedge", desc: "Millisecond LME hedging locks in price at the moment of confirmation — eliminating volatility risk." },
                { step: "04", title: "Route & Compliance", desc: "Optimal shipping route calculated. Customs documentation, CBAM certificates, and sanctions screening auto-generated." },
                { step: "05", title: "Delivery & Tracking", desc: "Real-time shipment tracking with predictive ETA. Quality inspection reports delivered digitally." },
              ].map((item) => (
                <motion.div key={item.step} variants={fadeUp} className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-blue-600 flex items-center justify-center shrink-0">
                    <span className="text-white font-heading font-bold text-sm">{item.step}</span>
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-navy mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-[15px] leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-20 lg:py-28 bg-navy">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              Request early access
            </h2>
            <p className="text-white/60 text-lg mb-10">
              OmniWorks is currently available to enterprise clients. Join the waitlist for priority access.
            </p>

            {submitted ? (
              <div className="flex items-center justify-center gap-3 text-chlorophyll">
                <CheckCircle size={24} />
                <span className="font-medium text-lg">You're on the list. We'll be in touch.</span>
              </div>
            ) : (
              <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-blue-400"
                />
                <Button type="submit" className="bg-blue-600 text-white font-medium px-6 py-3 hover:bg-blue-700 rounded-sm whitespace-nowrap">
                  Join Waitlist
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
