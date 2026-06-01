import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  Globe,
  Recycle,
  ShieldCheck,
  Leaf,
  ArrowRight,
  Award,
  Handshake,
  Lightbulb,
  MapPin,
  Linkedin,
  Shield,
  Zap,
  BarChart3,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

/* ═══════════════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════════════ */

const ICOBO_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/icobo_logo_cropped_ee707c2d.png";
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/nQQsdMLlmFOS_2d424bf7.jpg";
const FOUNDRY_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/about-foundry-molten-UHptAQoEPmQ5FaS9rzAVoj.webp";
const SUSTAINABILITY_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/sustainability-green-STLDYNQKbVQWgrcuu7mXU8.webp";
const CIRCULAR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/circular-economy-scrap-ky3sxeTfufWGUzrxUNtgdN.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};


/* ═══════════════════════════════════════════════════════════
   HERO — Full-bleed cinematic with editorial typography
   ═══════════════════════════════════════════════════════════ */

function HeroSection() {
  return (
    <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Global port operations"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30" />
      </div>

      <div className="container relative z-10 pb-16 lg:pb-24 pt-32">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-chlorophyll" />
            <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">
              About Icobo Group
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-editorial text-4xl sm:text-5xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6 max-w-4xl"
          >
            Building the World's Most Trusted{" "}
            <span className="text-chlorophyll italic">Circular Supply</span> Network
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-gray-600 font-body text-base sm:text-lg max-w-2xl leading-relaxed"
          >
            Headquartered in JAFZA, Dubai — procuring and delivering metals, recycled materials, and industrial commodities across 50+ countries on 6 continents.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   OUR STORY — Editorial split layout
   ═══════════════════════════════════════════════════════════ */

function OurStorySection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left — Text */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-px bg-chlorophyll" />
                <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">
                  Our Story
                </span>
              </div>

              <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight mb-8">
                From JAFZA to the World
              </h2>

              <div className="space-y-5 text-gray-600 font-body text-base leading-relaxed">
                <p>
                  Icobo Group is a global materials and circular supply company headquartered in <strong className="text-navy">JAFZA (Jebel Ali Free Zone), Dubai, UAE</strong>. We procure commodities globally and domestically from every country, and supply high-quality metals, recycled materials, ferro alloys, ores, chemicals, and industrial commodities directly to manufacturers and industries across 6 continents.
                </p>
                <p>
                  Founded with a vision to champion the circular economy, Icobo Group has rapidly grown into a trusted partner for steel mills, smelters, foundries, construction companies, and manufacturing plants worldwide. Our operations span procurement, quality assurance, logistics, and delivery — providing a seamless end-to-end supply chain experience.
                </p>
                <p>
                  With a product portfolio covering 10+ categories including ferrous scrap, non-ferrous metals, ferro alloys, ores, chemicals, coal, pig iron, sponge iron, bitumen, and fertilizers, we serve as a one-stop solution for industrial raw material needs.
                </p>
              </div>
            </motion.div>

            {/* Right — Key figures + image */}
            <motion.div variants={fadeUp}>
              <div className="aspect-[4/3] mb-8 overflow-hidden">
                <img
                  src={CIRCULAR_IMG}
                  alt="Molten metal processing"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-px bg-gray-200">
                {[
                  { value: "50+", label: "Countries Served" },
                  { value: "6", label: "Continents" },
                  { value: "10+", label: "Product Categories" },
                  { value: "24/7", label: "Global Operations" },
                ].map((s) => (
                  <div key={s.label} className="bg-sand p-6 text-center">
                    <div className="font-heading text-2xl lg:text-3xl font-extrabold text-chlorophyll mb-1">
                      {s.value}
                    </div>
                    <div className="text-gray-400 font-body text-[10px] tracking-[0.15em] uppercase">
                      {s.label}
                    </div>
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

/* ═══════════════════════════════════════════════════════════
   VISION & MISSION — Full-width editorial statement
   ═══════════════════════════════════════════════════════════ */

function VisionMissionSection() {
  return (
    <section className="bg-sand py-20 lg:py-28 relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          {/* Pull quote */}
          <motion.div variants={fadeUp} className="max-w-4xl mx-auto text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-8 h-px bg-chlorophyll" />
              <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">
                Vision & Mission
              </span>
              <div className="w-8 h-px bg-chlorophyll" />
            </div>

            <blockquote className="font-heading text-2xl sm:text-3xl lg:text-4xl text-navy leading-snug italic mb-8">
              "To champion the circular economy and sustainable energy for every country in the world — ensuring that every ton of metal waste is transformed into a valuable resource."
            </blockquote>

            <p className="text-gray-500 font-body text-base max-w-2xl mx-auto leading-relaxed">
              Our mission is to be the world's most trusted global materials and circular supply company — procuring, processing, and delivering high-quality metals, recycled materials, and industrial commodities to manufacturers across 6 continents with unmatched reliability and transparency.
            </p>
          </motion.div>

          {/* Values — horizontal strip */}
          <motion.div variants={fadeUp}>
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-px bg-gray-200">
              {[
                { icon: ShieldCheck, title: "Integrity" },
                { icon: Award, title: "Excellence" },
                { icon: Leaf, title: "Sustainability" },
                { icon: Handshake, title: "Reliability" },
                { icon: Lightbulb, title: "Innovation" },
                { icon: Globe, title: "Global Reach" },
              ].map((v) => (
                <div key={v.title} className="bg-sand p-6 lg:p-8 text-center group">
                  <v.icon className="text-chlorophyll/60 mx-auto mb-3 group-hover:text-chlorophyll transition-colors" size={24} />
                  <h4 className="font-heading text-sm font-bold text-navy/70 tracking-wide uppercase">
                    {v.title}
                  </h4>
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
   LEADERSHIP — Editorial grid, no avatar boxes
   ═══════════════════════════════════════════════════════════ */

const DIRECTORS = [
  {
    name: "Mohammed Anfas",
    role: "Co-Founder & Executive Leader",
    location: "London, United Kingdom",
    desc: "Driving international trade and sustainable recycling. Executive leadership with expertise in sales analytics and global market strategy. Mohammed Anfas has been instrumental in establishing Icobo Group's global presence across multiple continents.",
    linkedin: "https://www.linkedin.com/in/mohammed-anfas-a8a1a4254/",
  },
  {
    name: "Salman Faris",
    role: "CEO & Co-Founder",
    location: "United Arab Emirates",
    desc: "Research analyst driving the company's mission for circular economy and sustainable energy across global markets. As CEO, Salman Faris leads the strategic direction of Icobo Group, focusing on expanding into new markets and building long-term partnerships.",
    linkedin: "https://www.linkedin.com/in/salman-faris-icobo/",
  },
  {
    name: "Muhammed Fairoos",
    role: "Co-Founder & Managing Director",
    location: "London, United Kingdom",
    desc: "Sustainable recycling advocate and corporate leader. Managing global operations across Icobo Group and Icobo Marketing. Muhammed Fairoos oversees day-to-day operations and ensures quality standards are maintained across all supply chain activities.",
    linkedin: "https://www.linkedin.com/in/muhammed-fairoos-icobo/",
  },
  {
    name: "Muhammed Anas Ampalapalli",
    role: "CFO & Engineering Strategy Lead",
    location: "Dubai, United Arab Emirates",
    desc: "Senior Mechanical Engineer, Director & Chief Financial Officer. Muhammed Anas brings a unique blend of engineering expertise and financial acumen, driving sustainable industrial systems strategy while ensuring sound fiscal governance and strategic investment decisions.",
    linkedin: "https://www.linkedin.com/in/muhammed-anas-ampalapalli/",
  },
  {
    name: "Muhammed Riyas",
    role: "Director, Business Development",
    location: "Saudi Arabia",
    desc: "Expanding global partnerships and market penetration across continents. Muhammed Riyas identifies new business opportunities and builds strategic relationships with key industry players in emerging markets.",
    linkedin: "",
  },
  {
    name: "Sahla Jasmine",
    role: "Chief Operating Officer",
    location: "Kozhikode, Kerala, India",
    desc: "Leading operations, ESG compliance, sustainability strategy, and circular economy initiatives at Icobo Group. Sahla Jasmine ensures operational excellence while driving the company's environmental and social governance agenda.",
    linkedin: "https://www.linkedin.com/in/sahla-jasmine-icobo/",
  },
];

function LeadershipSection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-chlorophyll" />
              <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">
                Leadership
              </span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight mb-4">
              The Team Behind <span className="text-chlorophyll italic">Icobo Group</span>
            </h2>
            <p className="text-gray-500 font-body text-base max-w-2xl leading-relaxed">
              Our leadership team brings together diverse expertise in international trade, finance, operations, and sustainability to drive Icobo Group's global mission.
            </p>
          </motion.div>

          <div className="space-y-0">
            {DIRECTORS.map((d, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-12 py-8 border-t border-stone first:border-t-0"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy mb-1">{d.name}</h3>
                  <p className="text-chlorophyll font-body text-sm font-medium mb-2">{d.role}</p>
                  <div className="flex items-center gap-1.5 text-gray-400 font-body text-xs">
                    <MapPin size={12} />
                    <span>{d.location}</span>
                  </div>
                  {d.linkedin && (
                    <a
                      href={d.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-gray-400 hover:text-chlorophyll transition-colors font-body text-xs"
                    >
                      <Linkedin size={12} /> LinkedIn
                    </a>
                  )}
                </div>
                <p className="text-gray-600 font-body text-sm leading-relaxed lg:pt-1">
                  {d.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CAPABILITIES — What sets us apart
   ═══════════════════════════════════════════════════════════ */

function CapabilitiesSection() {
  const capabilities = [
    {
      icon: Globe,
      title: "Global Procurement",
      desc: "Sourcing raw materials from 50+ countries across 6 continents, giving clients access to the best prices and consistent supply.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      desc: "Every shipment undergoes rigorous quality inspection with complete documentation, photographic evidence, and third-party certification.",
    },
    {
      icon: Recycle,
      title: "Circular Economy",
      desc: "Transforming scrap and waste into valuable industrial feedstock, reducing environmental impact and powering sustainable manufacturing.",
    },
    {
      icon: Zap,
      title: "Digital Platform",
      desc: "Real-time market data, instant quotations, supply chain tracking, and secure transactions through our digital platform.",
    },
    {
      icon: Shield,
      title: "Safety & Compliance",
      desc: "Full compliance with IMDG Code, ADR, and local regulations. Strict safety protocols for handling, loading, and transporting materials.",
    },
    {
      icon: BarChart3,
      title: "Market Intelligence",
      desc: "Live LME prices, regional market insights, and data-driven analysis to help clients make informed procurement decisions.",
    },
  ];

  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-chlorophyll" />
            <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">
              Our Capabilities
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="grid lg:grid-cols-2 gap-12 items-start mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight">
              End-to-End Supply Chain <span className="text-chlorophyll italic">Excellence</span>
            </h2>
            <p className="text-gray-500 font-body text-base leading-relaxed">
              From procurement to delivery, we manage every aspect of the supply chain with precision, transparency, and a commitment to sustainability. Our integrated approach ensures consistent quality and reliable supply for manufacturers worldwide.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {capabilities.map((c) => (
              <motion.div
                key={c.title}
                variants={fadeUp}
                className="bg-sand p-8 lg:p-10 group"
              >
                <c.icon className="text-chlorophyll/50 mb-5 group-hover:text-chlorophyll transition-colors" size={28} />
                <h3 className="font-heading text-base font-bold text-navy mb-3">{c.title}</h3>
                <p className="text-gray-500 font-body text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   OUR PEOPLE — Clean editorial section
   ═══════════════════════════════════════════════════════════ */

function OurPeopleSection() {
  return (
    <section className="bg-cream py-20 lg:py-28 relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <motion.div variants={fadeUp}>
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={SUSTAINABILITY_IMG}
                  alt="Sustainable operations"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div variants={fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-px bg-chlorophyll" />
                <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">
                  Our People
                </span>
              </div>

              <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight mb-6">
                Powered by <span className="text-chlorophyll italic">People</span>
              </h2>

              <p className="text-gray-600 font-body text-base leading-relaxed mb-8">
                Our greatest asset is our people. Icobo Group is powered by a diverse, skilled workforce committed to excellence, integrity, and sustainable growth. Team members from multiple countries bring global perspectives to every challenge.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Users, title: "Diverse Workforce", desc: "Team members from multiple countries bringing global perspectives" },
                  { icon: Award, title: "Merit-Based Growth", desc: "Career advancement based on performance, skill, and dedication" },
                  { icon: Shield, title: "Safety First", desc: "Strict protocols for handling, loading, and transporting materials" },
                  { icon: Leaf, title: "Sustainability Champions", desc: "Driving circular economy initiatives and ESG compliance" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <item.icon className="text-chlorophyll/60 shrink-0 mt-0.5" size={18} />
                    <div>
                      <h4 className="font-heading text-sm font-bold text-navy mb-0.5">{item.title}</h4>
                      <p className="text-gray-400 font-body text-sm">{item.desc}</p>
                    </div>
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

/* ═══════════════════════════════════════════════════════════
   CTA — Explore platform
   ═══════════════════════════════════════════════════════════ */

function CTASection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img src={FOUNDRY_IMG} alt="Steel foundry" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
      </div>

      <div className="container relative z-10 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
        >
          <motion.h2
            variants={fadeUp}
            className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6 max-w-3xl mx-auto"
          >
            Ready to Partner With <span className="text-chlorophyll italic">Icobo Group</span>?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-600 font-body text-base mb-10 max-w-xl mx-auto">
            Whether you're a manufacturer seeking reliable supply or a recycler looking for global markets — we're ready to work with you.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
            <a href="/#contact">
              <Button size="lg" className="bg-chlorophyll text-navy font-heading font-bold text-sm px-8 h-12 hover:bg-chlorophyll/90">
                Contact Us <ArrowRight className="ml-2" size={16} />
              </Button>
            </a>
            <a href="/platform">
              <Button size="lg" variant="outline" className="border-white/20 text-white font-heading font-bold text-sm px-8 h-12 hover:bg-cream/5 bg-transparent">
                Explore Platform
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE EXPORT
   ═══════════════════════════════════════════════════════════ */

export default function AboutUs() {
  useSEO({
    title: "About Us | Icobo Group — Our Story, Vision & Leadership",
    description: "Learn about Icobo Group — championing the circular economy from JAFZA Dubai. Supplying metals and commodities to 50+ countries across 6 continents.",
    keywords: "about Icobo Group, circular economy company, JAFZA Dubai, global commodity trader, company leadership"
  });

  return (
    <div className="min-h-screen bg-cream text-navy">
      <SiteNavbar variant="transparent" />
      <HeroSection />
      <OurStorySection />
      <VisionMissionSection />
      <LeadershipSection />
      <CapabilitiesSection />
      <OurPeopleSection />
      <CTASection />
      <SiteFooter />
    </div>
  );
}
