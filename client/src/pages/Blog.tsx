import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight,
  Calendar,
  Clock,
  Tag,
  ChevronRight,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  TrendingUp,
  Recycle,
  Factory,
  Leaf,
  BarChart3,
  Mail,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";


/* ─── Blog Images (CDN) ─── */
const BLOG_IMAGES = {
  scrapMarket: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/products-recycled-metals-DgpHDXTPRo3wrQVujY52Ho.webp",
  lmeTrading: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/global-trade-map-GMrSUDRDUdeMPx5g3rkWvz.webp",
  circularEconomy: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/circular-economy-scrap-ky3sxeTfufWGUzrxUNtgdN.webp",
  recyclingFacility: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/sustainability-green-STLDYNQKbVQWgrcuu7mXU8.webp",
  scrapYard: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/about-foundry-molten-UHptAQoEPmQ5FaS9rzAVoj.webp",
};

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Article Data ─── */
interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
}

const articles: Article[] = [
  {
    id: "scrap-metal-market-q2-2026",
    title: "Global Scrap Metal Market Outlook: Q2 2026",
    excerpt: "Copper and aluminium scrap prices have shown resilience in early 2026, while steel scrap faces softening demand. Here is what traders and manufacturers need to know heading into the second quarter.",
    content: [
      "The global scrap metal market enters Q2 2026 with mixed signals. According to Fastmarkets, the US Scrap Trend Indicator posted 46.9 for April — below the neutral 50 threshold — consistent with a forecast 3.1% month-on-month decline in scrap prices for obsolete grades.",
      "Copper scrap remains the standout performer. North American copper scrap prices have held relatively firm, with Bare Bright trading near $4.20/lb and No.1 Copper at $3.95/lb as of early April. The ongoing electrification trend and EV battery demand continue to underpin copper's structural strength.",
      "Aluminium scrap has also shown gains, with LME aluminium hovering around $3,425/mt (approximately $1.55/lb). Middle East supply disruptions and lower global inventories have pushed prices toward multi-year highs, with some analysts forecasting a potential move toward $4,000/mt.",
      "Steel scrap tells a different story. HMS 1&2 (80:20) export prices from the US East Coast have softened, with mill outages and rising supply putting pressure on obsolete grades. Domestic shredded scrap has remained more stable, supported by steady EAF production.",
      "For commodity traders and manufacturers, the key takeaway is diversification. Companies sourcing across multiple metal categories — as Icobo Group does across 10 product categories — are better positioned to navigate these divergent market dynamics.",
    ],
    image: BLOG_IMAGES.scrapMarket,
    category: "Market Analysis",
    date: "April 7, 2026",
    readTime: "5 min read",
    author: "Icobo Group Research",
    tags: ["Scrap Metal", "Copper", "Aluminium", "Market Outlook"],
  },
  {
    id: "circular-economy-renewal-2026",
    title: "Why the Circular Economy Is Experiencing a Renewal Moment",
    excerpt: "Once framed as an environmental imperative, circularity is now an essential economic and industrial strategy. The World Economic Forum explains why it belongs in every boardroom.",
    content: [
      "The circular economy is no longer just about recycling — it has become a core economic strategy. According to the World Economic Forum's Global Risks Report 2026, natural resource shortages and concentration rank among the top global risks over the next decade.",
      "This shift is driving a fundamental rethinking of supply chains. Companies that previously treated recycled materials as a cost-saving afterthought are now building entire procurement strategies around secondary metals and circular supply models.",
      "The scrap metal industry sits at the heart of this transformation. Every ton of recycled aluminium saves 95% of the energy required to produce primary aluminium from bauxite. Recycled copper requires 85% less energy than mining and refining virgin ore. These are not marginal savings — they represent a structural competitive advantage.",
      "Global Recycling Day 2026, held on March 18, carried the theme 'Don't Think Waste — Think Opportunity.' The Bureau of International Recycling (BIR) highlighted that the global recycling industry processes over 600 million tonnes of materials annually, generating economic value exceeding $200 billion.",
      "For commodity trading companies like Icobo Group, this renewal moment validates the circular supply model. By connecting scrap generators, processors, and end-use manufacturers across 50+ countries, circular supply companies are building the infrastructure that makes the circular economy work at scale.",
    ],
    image: BLOG_IMAGES.circularEconomy,
    category: "Sustainability",
    date: "March 25, 2026",
    readTime: "6 min read",
    author: "Icobo Group Research",
    tags: ["Circular Economy", "Sustainability", "Recycling", "Green Energy"],
  },
  {
    id: "lme-metals-supply-crisis-2026",
    title: "LME Traders Face an Unexpected Supply Crisis in 2026",
    excerpt: "Metals traders started the year worried about copper, but ended Q1 facing a very different supply crisis. Reuters reports on the shifting dynamics at the London Metal Exchange.",
    content: [
      "The London Metal Exchange (LME) entered 2026 with most traders focused on a potential copper supply crunch. Instead, the first quarter delivered an unexpected supply crisis in aluminium, driven by Middle East geopolitical disruptions and declining global inventories.",
      "LME aluminium cash prices reached $3,519/tonne in early April 2026, with the 3-month contract trading around $3,425/mt. Analysts at CNBC reported that conflict-related shipping disruptions through the Strait of Hormuz, combined with lower stock levels, could push prices toward $4,000/tonne.",
      "Meanwhile, copper prices have shown more measured movement. LME 3-month copper fell to approximately $5.52/lb in early April, down 4.39% over the past month but still 14.92% higher year-over-year. The structural demand story from electrification remains intact, but near-term caution has tempered the rally.",
      "Zinc has been the quiet performer, with Fastmarkets forecasting an average LME zinc price of $3,218/tonne for 2025, with a slight increase expected in H1 2026 due to ongoing regional supply constraints.",
      "For industrial buyers and commodity traders, these dynamics reinforce the importance of having diversified sourcing networks. Companies with established relationships across multiple geographies — particularly in the Middle East, South Asia, and Southeast Asia — are better positioned to secure supply during periods of market stress.",
    ],
    image: BLOG_IMAGES.lmeTrading,
    category: "Market Analysis",
    date: "March 18, 2026",
    readTime: "5 min read",
    author: "Icobo Group Research",
    tags: ["LME", "Aluminium", "Copper", "Supply Chain"],
  },
  {
    id: "metal-recycling-technology-2026",
    title: "How Advanced Sorting Technology Is Transforming Metal Recycling",
    excerpt: "Material Recovery Facilities are undergoing a technological revolution. AI-powered sorting, robotics, and sensor-based systems are dramatically improving recovery rates and material quality.",
    content: [
      "The metal recycling industry is in the midst of a technological transformation. Material Recovery Facilities (MRFs) across North America and Europe are investing heavily in AI-powered sorting systems, robotic arms, and advanced sensor technologies that can identify and separate metals with unprecedented accuracy.",
      "According to Waste Today Magazine, MRFs are transitioning from manual sorting operations to highly automated facilities capable of processing mixed scrap streams at speeds and purity levels that were impossible just five years ago. X-ray fluorescence (XRF) sensors can now identify alloy compositions in real-time, enabling precise separation of different aluminium alloys, stainless steel grades, and copper alloys.",
      "This has direct implications for commodity quality and pricing. Higher-purity sorted scrap commands premium prices — the spread between clean, well-sorted Zorba (shredded mixed nonferrous) and unsorted mixed scrap can exceed $200/tonne. For buyers, this means access to more consistent feedstock that reduces processing costs at the mill.",
      "The rare earths recycling sector is also emerging as a strategic priority. S&P Global reports that extracting rare earth elements from scrap materials and end-of-life electronics offers a valuable non-China supply source for nations seeking to diversify their critical mineral supply chains.",
      "For global commodity traders, these technological advances mean higher-quality recycled materials entering the market, stronger demand from manufacturers seeking certified recycled content, and new opportunities in specialty metals recovery.",
    ],
    image: BLOG_IMAGES.recyclingFacility,
    category: "Industry Trends",
    date: "March 10, 2026",
    readTime: "4 min read",
    author: "Icobo Group Research",
    tags: ["Technology", "Recycling", "Innovation", "Metal Processing"],
  },
  {
    id: "dubai-jafza-commodity-hub-2026",
    title: "Dubai's JAFZA: The Strategic Hub for Global Commodity Trading",
    excerpt: "Why the Jebel Ali Free Zone continues to attract international commodity traders. Tax advantages, world-class logistics, and proximity to high-growth markets make JAFZA the ideal base for global operations.",
    content: [
      "Dubai's Jebel Ali Free Zone Authority (JAFZA) has cemented its position as one of the world's premier commodity trading hubs. Home to over 8,000 companies from 140+ countries, JAFZA offers a unique combination of strategic location, regulatory advantages, and world-class infrastructure.",
      "For commodity trading companies, JAFZA's appeal is multifaceted. The zone offers 100% foreign ownership, zero corporate and personal income tax, full repatriation of profits, and no currency restrictions. These advantages, combined with Dubai's position at the crossroads of Asia, Africa, and Europe, make it an ideal base for international trade.",
      "The logistics infrastructure is equally compelling. Jebel Ali Port — the largest port in the Middle East and the 9th largest globally — handles over 15 million TEU annually. Direct shipping connections to over 180 ports worldwide mean that commodity traders based in JAFZA can reach markets across 6 continents with competitive transit times.",
      "The World Bank's latest report on waste generation and recycling highlights the growing importance of trade hubs like JAFZA in the global circular economy. With over 3.8 billion metric tonnes of discarded materials projected by 2050, the infrastructure to efficiently trade and transport recycled materials across borders will become increasingly critical.",
      "Icobo Group's headquarters in JAFZA positions the company at the center of these global trade flows, with direct access to key markets in the Indian subcontinent, Southeast Asia, East Africa, and the Mediterranean — regions where demand for recycled metals and industrial commodities continues to grow.",
    ],
    image: BLOG_IMAGES.scrapYard,
    category: "Company News",
    date: "February 28, 2026",
    readTime: "5 min read",
    author: "Icobo Group Research",
    tags: ["Dubai", "JAFZA", "Commodity Trading", "Logistics"],
  },
];

const categories = ["All", "Market Analysis", "Sustainability", "Industry Trends", "Company News"];

/* ─── Category Icon Map ─── */
function getCategoryIcon(category: string) {
  switch (category) {
    case "Market Analysis": return TrendingUp;
    case "Sustainability": return Leaf;
    case "Industry Trends": return Factory;
    case "Company News": return Globe;
    default: return BarChart3;
  }
}

/* ─── Navbar ─── */

/* ─── Article Card ─── */
function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const CategoryIcon = getCategoryIcon(article.category);

  if (featured) {
    return (
      <motion.article variants={fadeUp} className="group">
        <div className="grid lg:grid-cols-2 gap-0 bg-gray-100/40 border border-border/20 overflow-hidden hover:border-chlorophyll/30 transition-all duration-500">
          {/* Image */}
          <div className="relative h-[300px] lg:h-[420px] overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-chlorophyll/90 text-navy text-xs font-heading font-bold uppercase tracking-wider">
                <CategoryIcon size={12} />
                {article.category}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-4 text-steel/70 text-sm font-body mb-4">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {article.readTime}
              </span>
            </div>

            <h2 className="font-heading text-2xl lg:text-3xl font-extrabold text-navy leading-tight mb-4 group-hover:text-chlorophyll transition-colors">
              {article.title}
            </h2>

            <p className="text-steel font-body text-base leading-relaxed mb-6">
              {article.excerpt}
            </p>

            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mb-6"
              >
                {article.content.map((paragraph, i) => (
                  <p key={i} className="text-steel/80 font-body text-sm leading-relaxed mb-3">
                    {paragraph}
                  </p>
                ))}
                <p className="text-steel/50 font-body text-xs italic mt-4">
                  By {article.author}
                </p>
              </motion.div>
            )}

            <div className="flex items-center justify-between">
              <button
                onClick={() => setExpanded(!expanded)}
                className="inline-flex items-center gap-2 text-chlorophyll font-heading font-bold text-sm hover:gap-3 transition-all"
              >
                {expanded ? "Read Less" : "Read Full Article"}
                <ArrowRight size={16} />
              </button>

              <div className="flex gap-2">
                {article.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="px-2 py-0.5 text-xs font-body text-steel/60 border border-border/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article variants={fadeUp} className="group">
      <div className="h-full bg-gray-100/30 border border-border/20 overflow-hidden hover:border-chlorophyll/30 transition-all duration-500 flex flex-col">
        {/* Image */}
        <div className="relative h-[200px] overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-chlorophyll/90 text-navy text-xs font-heading font-bold uppercase tracking-wider">
              <CategoryIcon size={11} />
              {article.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-3 text-steel/60 text-xs font-body mb-3">
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {article.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {article.readTime}
            </span>
          </div>

          <h3 className="font-heading text-lg font-extrabold text-navy leading-snug mb-3 group-hover:text-chlorophyll transition-colors">
            {article.title}
          </h3>

          <p className="text-steel/80 font-body text-sm leading-relaxed mb-4 flex-1">
            {article.excerpt}
          </p>

          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-4"
            >
              {article.content.map((paragraph, i) => (
                <p key={i} className="text-steel/70 font-body text-sm leading-relaxed mb-2.5">
                  {paragraph}
                </p>
              ))}
              <p className="text-steel/50 font-body text-xs italic mt-3">
                By {article.author}
              </p>
            </motion.div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-border/10">
            <button
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-1.5 text-chlorophyll font-heading font-bold text-sm hover:gap-2.5 transition-all"
            >
              {expanded ? "Read Less" : "Read More"}
              <ChevronRight size={14} />
            </button>

            <div className="flex gap-1.5">
              {article.tags.slice(0, 1).map((tag) => (
                <span key={tag} className="px-2 py-0.5 text-xs font-body text-steel/50 border border-border/15">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ─── Newsletter Signup Section ─── */
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [resultMessage, setResultMessage] = useState("");

  const subscribeMutation = trpc.newsletter.subscribe.useMutation({
    onSuccess: (data) => {
      setResultMessage(data.message);
      setSubmitted(true);
      setEmail("");
      setName("");
    },
    onError: (error) => {
      setResultMessage(error.message || "Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeMutation.mutate({ email: email.trim(), name: name.trim() || undefined });
  };

  return (
    <section className="py-16 lg:py-20 bg-gray-100/30 border-y border-border/20">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div variants={fadeUp} className="mb-8">
            <Mail className="text-chlorophyll mx-auto mb-4" size={36} />
            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-navy leading-tight mb-4">
              Stay Ahead of the Market
            </h2>
            <p className="text-steel font-body text-lg leading-relaxed">
              Subscribe to receive Icobo Group's market insights, commodity price updates, and circular economy intelligence delivered to your inbox.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-6"
            >
              <CheckCircle className="text-chlorophyll" size={48} />
              <p className="font-heading text-xl font-bold text-navy">{resultMessage}</p>
              <p className="text-steel font-body text-sm">You'll receive our next market update soon.</p>
            </motion.div>
          ) : (
            <motion.form
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 max-w-lg mx-auto"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="text"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-cream border-stone text-navy placeholder:text-steel/60 font-body h-12"
                />
                <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-cream border-stone text-navy placeholder:text-steel/60 font-body h-12"
                />
              </div>
              <Button
                type="submit"
                disabled={subscribeMutation.isPending || !email.trim()}
                className="bg-chlorophyll text-navy font-heading font-bold hover:bg-chlorophyll/90 h-12 text-base w-full sm:w-auto sm:mx-auto sm:px-12"
              >
                {subscribeMutation.isPending ? (
                  <><Loader2 className="mr-2 animate-spin" size={18} /> Subscribing...</>
                ) : (
                  <>Subscribe to Insights <ArrowRight className="ml-2" size={16} /></>
                )}
              </Button>
              {subscribeMutation.isError && (
                <p className="text-red-400 font-body text-sm mt-1">{resultMessage}</p>
              )}
              <p className="text-steel/50 font-body text-xs mt-2">
                No spam. Unsubscribe anytime. We respect your privacy.
              </p>
            </motion.form>
          )}

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center mt-8 pt-6 border-t border-border/20">
            <a href="/#contact">
              <Button variant="outline" className="border-gray-300 text-navy font-heading font-bold hover:bg-gray-100 bg-transparent px-8 py-3">
                Contact Our Team <ArrowRight className="ml-2" size={16} />
              </Button>
            </a>
            <a href="https://www.linkedin.com/company/icobo-group" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-gray-300 text-navy font-heading font-bold hover:bg-gray-100 bg-transparent px-8 py-3">
                <Linkedin className="mr-2" size={16} /> Follow on LinkedIn
              </Button>
            </a>
            <a href="https://www.instagram.com/icobogroup" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-gray-300 text-navy font-heading font-bold hover:bg-gray-100 bg-transparent px-8 py-3">
                <Instagram className="mr-2" size={16} /> Follow on Instagram
              </Button>
            </a>
            <a href="https://www.facebook.com/share/18fnyF9PPJ/" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-gray-300 text-navy font-heading font-bold hover:bg-gray-100 bg-transparent px-8 py-3">
                <Facebook className="mr-2" size={16} /> Follow on Facebook
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */

/* ─── Main Blog Page ─── */
export default function Blog() {
  useSEO({
    title: "Market Insights & News | Icobo Group — Commodity Trading Blog",
    description: "Read the latest market insights, scrap metal price analysis, circular economy trends and commodity trading news from Icobo Group's research team.",
    keywords: "metal market insights, scrap metal news, commodity trading blog, circular economy trends, LME analysis"
  });

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="min-h-screen bg-cream text-navy">
      <SiteNavbar variant="transparent" />

      {/* Hero Section */}
      <section className="relative pt-16 lg:pt-20">
        <div className="bg-navy py-16 lg:py-24">
          <div className="container">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-chlorophyll" />
                <span className="text-chlorophyll font-body text-sm font-semibold tracking-widest uppercase">
                  Market Insights & News
                </span>
              </motion.div>

              <motion.h1 variants={fadeUp} className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Industry Intelligence
                <br />
                <span className="text-chlorophyll">From the Field</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl leading-relaxed">
                Analysis, trends, and insights from Icobo Group's research team — covering global scrap metal markets, commodity prices, circular economy developments, and international trade dynamics.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-16 lg:top-20 z-30 bg-gray-100/90 backdrop-blur-md border-b border-border/20">
        <div className="container py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const CatIcon = getCategoryIcon(cat);
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 font-heading text-sm font-bold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-chlorophyll text-navy"
                      : "bg-transparent text-steel hover:text-white border border-stone hover:border-chlorophyll/30"
                  }`}
                >
                  {cat !== "All" && <CatIcon size={14} />}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 lg:py-20">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
          >
            {/* Featured Article (first one) */}
            {filteredArticles.length > 0 && (
              <div className="mb-12">
                <ArticleCard article={filteredArticles[0]} featured />
              </div>
            )}

            {/* Grid of remaining articles */}
            {filteredArticles.length > 1 && (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={stagger}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredArticles.slice(1).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </motion.div>
            )}

            {/* Empty state */}
            {filteredArticles.length === 0 && (
              <div className="text-center py-20">
                <p className="text-steel font-body text-lg">No articles found in this category.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <NewsletterSection />

      <SiteFooter />
    </div>
  );
}
