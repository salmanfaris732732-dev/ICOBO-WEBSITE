import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  Briefcase,
  Users,
  Globe,
  Heart,
  Lightbulb,
  TrendingUp,
  MapPin,
  Clock,
  ArrowRight,
  Mail,
  Phone,
  Upload,
  CheckCircle,
  MessageCircle,
  Recycle,
  Shield,
  GraduationCap,
  Target,
  Star,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";
import { trpc } from "@/lib/trpc";

const CAREERS_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/careers-team-warehouse-7EufvbaQC2afry5uPsEfAb.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Navbar ───

// ─── Why Work With Us ───
const whyWorkWithUs = [
  {
    icon: Globe,
    title: "Global Exposure",
    desc: "Work across 50+ countries and 6 continents. Gain international trade experience with diverse markets from the Middle East to East Asia, Europe, and beyond.",
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunities",
    desc: "We are a fast-growing company with expanding operations. Your career grows as we grow — with clear paths for advancement and leadership roles.",
  },
  {
    icon: Recycle,
    title: "Meaningful Impact",
    desc: "Be part of the circular economy revolution. Every day, your work contributes to reducing waste, recycling materials, and building a sustainable future.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    desc: "Join a close-knit team of passionate professionals. We value teamwork, open communication, and mutual respect across all levels of the organization.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    desc: "Continuous learning is at our core. We invest in training programs, industry conferences, and mentorship to help you develop your skills and expertise.",
  },
  {
    icon: Heart,
    title: "Work-Life Balance",
    desc: "We believe in sustainable work practices — not just in business, but for our people. Flexible arrangements and supportive policies for all team members.",
  },
];

// ─── Open Positions ───
const openPositions = [
  {
    title: "International Trader — Metal Scrap",
    department: "Trading",
    location: "Dubai, UAE (JAFZA)",
    type: "Full-time",
    experience: "3-5 years",
    desc: "Manage procurement and sales of ferrous and non-ferrous metal scrap across international markets. Build and maintain relationships with suppliers and buyers globally.",
  },
  {
    title: "Logistics Coordinator",
    department: "Operations",
    location: "London, United Kingdom",
    type: "Full-time",
    experience: "2-4 years",
    desc: "Coordinate ocean freight, container shipments, and multimodal logistics for global commodity shipments. Manage documentation, customs clearance, and delivery tracking.",
  },
  {
    title: "Business Development Executive",
    department: "Sales & Marketing",
    location: "Houston, USA",
    type: "Full-time",
    experience: "2-5 years",
    desc: "Identify and develop new business opportunities in target markets. Build partnerships with manufacturers, recyclers, and industrial buyers across continents.",
  },
  {
    title: "Quality Assurance Inspector",
    department: "Quality",
    location: "Dubai, UAE (JAFZA)",
    type: "Full-time",
    experience: "2-3 years",
    desc: "Inspect and verify quality of incoming and outgoing shipments. Ensure materials meet international standards and client specifications. Prepare quality documentation.",
  },
  {
    title: "Finance & Accounts Executive",
    department: "Finance",
    location: "Dubai, UAE / India",
    type: "Full-time",
    experience: "2-4 years",
    desc: "Handle trade finance, LC documentation, accounts payable/receivable, and financial reporting for international commodity transactions.",
  },
];

// ─── Application Form ───
function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    message: "",
    linkedinUrl: "",
  });

  const applyMutation = trpc.careers.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: (err) => {
      setError(err.message || "Failed to submit application. Please try again.");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    let resumeBase64: string | undefined;
    let resumeFileName: string | undefined;

    if (resumeFile) {
      if (resumeFile.size > 5 * 1024 * 1024) {
        setError("Resume file must be under 5MB.");
        return;
      }
      const buffer = await resumeFile.arrayBuffer();
      resumeBase64 = btoa(Array.from(new Uint8Array(buffer), b => String.fromCharCode(b)).join(''));
      resumeFileName = resumeFile.name;
    }

    applyMutation.mutate({
      fullName: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      position: formData.position || "General Application",
      experience: formData.experience || undefined,
      coverLetter: formData.message || undefined,
      resumeBase64,
      resumeFileName,
      linkedinUrl: formData.linkedinUrl || undefined,
    });
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <CheckCircle className="text-chlorophyll mx-auto mb-6" size={64} />
        <h3 className="font-heading text-3xl font-bold text-navy mb-4">
          Application Received!
        </h3>
        <p className="text-steel font-body text-lg max-w-md mx-auto mb-6">
          Thank you for your interest in joining Icobo Group. Our HR team will review your application and get back to you within 5-7 business days.
        </p>
        <p className="text-steel/60 font-body text-sm">
          You can also reach us at{" "}
          <a href="mailto:info@icobogroup.com" className="text-chlorophyll hover:underline">
            info@icobogroup.com
          </a>
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-body font-medium text-steel mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className="w-full px-4 py-3 bg-cream border border-stone text-navy font-body placeholder:text-steel/40 focus:outline-none focus:border-chlorophyll/50 transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-body font-medium text-steel mb-2">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="your@email.com"
            className="w-full px-4 py-3 bg-cream border border-stone text-navy font-body placeholder:text-steel/40 focus:outline-none focus:border-chlorophyll/50 transition-colors"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-body font-medium text-steel mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+971 XXX XXXXXXX"
            className="w-full px-4 py-3 bg-cream border border-stone text-navy font-body placeholder:text-steel/40 focus:outline-none focus:border-chlorophyll/50 transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-body font-medium text-steel mb-2">
            Position Applying For
          </label>
          <select
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            className="w-full px-4 py-3 bg-cream border border-stone text-navy font-body focus:outline-none focus:border-chlorophyll/50 transition-colors"
          >
            <option value="">Select a position</option>
            {openPositions.map((p) => (
              <option key={p.title} value={p.title}>
                {p.title}
              </option>
            ))}
            <option value="other">Other / General Application</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-body font-medium text-steel mb-2">
          Years of Experience
        </label>
        <select
          value={formData.experience}
          onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
          className="w-full px-4 py-3 bg-cream border border-stone text-navy font-body focus:outline-none focus:border-chlorophyll/50 transition-colors"
        >
          <option value="">Select experience level</option>
          <option value="0-1">0-1 years (Entry Level)</option>
          <option value="2-3">2-3 years</option>
          <option value="4-6">4-6 years</option>
          <option value="7-10">7-10 years</option>
          <option value="10+">10+ years (Senior)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-body font-medium text-steel mb-2">
          Cover Letter / Message
        </label>
        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about yourself, your experience, and why you'd like to join Icobo Group..."
          className="w-full px-4 py-3 bg-cream border border-stone text-navy font-body placeholder:text-steel/40 focus:outline-none focus:border-chlorophyll/50 transition-colors resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-body font-medium text-steel mb-2">
          Upload Resume / CV
        </label>
        <div className="border-2 border-dashed border-stone hover:border-chlorophyll/40 transition-colors p-8 text-center cursor-pointer relative">
          <Upload className="text-steel/40 mx-auto mb-3" size={32} />
          <p className="text-steel font-body text-sm mb-1">
            {resumeFile ? resumeFile.name : "Drag & drop your resume here, or click to browse"}
          </p>
          <p className="text-steel/40 font-body text-xs">
            PDF, DOC, DOCX — Max 5MB
          </p>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
          />
        </div>
      </div>

      {error && (
        <p className="text-red-600 font-body text-sm text-center">{error}</p>
      )}

      <div className="pt-2">
        <Button
          type="submit"
          disabled={applyMutation.isPending}
          className="w-full bg-chlorophyll text-navy font-heading font-bold text-base py-6 hover:bg-chlorophyll/90 disabled:opacity-50"
        >
          {applyMutation.isPending ? (
            <><Loader2 className="mr-2 animate-spin" size={18} /> Submitting...</>
          ) : (
            <>Submit Application <ArrowRight className="ml-2" size={18} /></>
          )}
        </Button>
        <p className="text-steel/40 font-body text-xs mt-3 text-center">
          You can also send your resume directly to{" "}
          <a href="mailto:info@icobogroup.com" className="text-chlorophyll hover:underline">
            info@icobogroup.com
          </a>
        </p>
      </div>
    </form>
  );
}

// ─── Footer ───

// ─── Main Careers Page ───
export default function Careers() {
  useSEO({
    title: "Careers | Icobo Group — Join Our Global Trading Team",
    description: "Explore career opportunities at Icobo Group. Join a fast-growing global commodity trading company headquartered in JAFZA Dubai with offices worldwide.",
    keywords: "Icobo Group careers, commodity trading jobs, Dubai trading jobs, JAFZA careers, metal trading employment"
  });
  return (
    <div className="min-h-screen bg-sand text-navy">
      <SiteNavbar variant="transparent" />

      {/* Hero Section */}
      <section className="relative pt-16 lg:pt-20">
        <div className="relative h-[320px] lg:h-[420px] overflow-hidden">
          <img
            src={CAREERS_HERO}
            alt="Join our team at Icobo Group"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/50" />
          <div className="absolute inset-0 flex items-center">
            <div className="container">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
              >
                <motion.span
                  variants={fadeUp}
                  className="inline-block px-4 py-1.5 bg-chlorophyll/10 border border-chlorophyll/30 text-chlorophyll text-sm font-body font-medium tracking-widest uppercase mb-4"
                >
                  We're Hiring
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4"
                >
                  Careers at{" "}
                  <span className="text-chlorophyll">Icobo Group</span>
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  className="text-steel font-body text-lg lg:text-xl max-w-2xl leading-relaxed"
                >
                  Join a global team powering the circular economy. We're always looking for talented, smart, and hard-working professionals to work with us.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 lg:py-28 bg-sand">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span variants={fadeUp} className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">
              Why Icobo Group
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl lg:text-5xl font-extrabold text-navy leading-tight mb-4">
              Why Work <span className="text-chlorophyll">With Us</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl mx-auto">
              At Icobo Group, we don't just offer jobs — we offer careers with purpose. Be part of a company that's transforming the global materials supply chain.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyWorkWithUs.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="p-8 bg-gray-100/50 border border-border/20 hover:border-chlorophyll/40 transition-all duration-500"
              >
                <div className="w-14 h-14 bg-chlorophyll/10 flex items-center justify-center mb-6">
                  <item.icon className="text-chlorophyll" size={28} />
                </div>
                <h3 className="font-heading text-xl font-bold text-navy mb-3">
                  {item.title}
                </h3>
                <p className="text-steel font-body text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 lg:py-28 bg-navy">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span variants={fadeUp} className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">
              Open Positions
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl lg:text-5xl font-extrabold text-navy leading-tight mb-4">
              Current <span className="text-chlorophyll">Openings</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl mx-auto">
              Explore our current job openings and find the right opportunity for you. We're growing fast and looking for exceptional talent.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="space-y-4 max-w-4xl mx-auto"
          >
            {openPositions.map((job) => (
              <motion.div
                key={job.title}
                variants={fadeUp}
                className="p-6 lg:p-8 bg-gray-100/50 border border-border/20 hover:border-chlorophyll/40 transition-all duration-500"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-chlorophyll/10 text-chlorophyll font-body">
                        <Briefcase size={14} />
                        {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-steel font-body">
                        <MapPin size={14} />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-steel font-body">
                        <Clock size={14} />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-steel font-body">
                    <span className="inline-flex items-center gap-1.5">
                      <Star size={14} className="text-chlorophyll" />
                      {job.experience} experience
                    </span>
                  </div>
                </div>
                <p className="text-steel font-body text-sm leading-relaxed mb-4">
                  {job.desc}
                </p>
                <a href="#apply">
                  <Button
                    variant="outline"
                    className="border-chlorophyll/40 text-chlorophyll hover:bg-chlorophyll/10 font-heading font-bold bg-transparent"
                  >
                    Apply Now <ArrowRight className="ml-2" size={16} />
                  </Button>
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Don't see your role */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <p className="text-steel font-body text-base mb-2">
              Don't see a role that fits? We're always open to hearing from talented professionals.
            </p>
            <p className="text-steel/60 font-body text-sm">
              Send your resume to{" "}
              <a href="mailto:info@icobogroup.com" className="text-chlorophyll hover:underline">
                info@icobogroup.com
              </a>{" "}
              and we'll keep you in mind for future opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-20 lg:py-28 bg-sand">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase block mb-4">
                Apply Now
              </span>
              <h2 className="font-heading text-3xl lg:text-5xl font-extrabold text-navy leading-tight mb-4">
                Submit Your <span className="text-chlorophyll">Application</span>
              </h2>
              <p className="text-steel font-body text-lg max-w-2xl mx-auto">
                We are always looking for talented, smart, and hard-working professionals to work with us. Fill up the form to apply for any position.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="max-w-3xl mx-auto p-8 lg:p-12 bg-gray-100/50 border border-border/20"
            >
              <ApplicationForm />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-navy border-y border-stone">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: "50+", label: "Countries We Operate In", icon: Globe },
              { value: "6", label: "Continents Covered", icon: MapPin },
              { value: "10", label: "Product Categories", icon: Briefcase },
              { value: "JAFZA", label: "Dubai HQ", icon: Target },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <stat.icon className="text-chlorophyll mx-auto mb-3" size={28} />
                <div className="font-heading text-3xl lg:text-4xl font-extrabold text-navy mb-1">
                  {stat.value}
                </div>
                <div className="text-steel font-body text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
