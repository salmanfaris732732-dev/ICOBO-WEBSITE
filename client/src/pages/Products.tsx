import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, MessageCircle, Phone, Mail, MapPin,
  ChevronRight, ChevronDown, X, Send,
  FileText, CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

const ICOBO_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/icobo_logo_cropped_ee707c2d.png";
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/products-recycled-metals-DgpHDXTPRo3wrQVujY52Ho.webp";

/* ─── Metal Scrap Product Images (CDN) ─── */
const SCRAP_IMAGES: Record<string, string> = {
  aluminium: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/aluminium_scrap_new_f4bea25a.jpg",
  brass: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/brass_scrap_new_6332a7e1.jpg",
  bronze: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/bronze_scrap_new_309b2c63.webp",
  cable: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/cable_scrap_new_2dca0f0d.jpg",
  copper: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/copper_scrap_new_bb9b38b8.jpg",
  lead: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/lead_scrap_new_0853832a.jpg",
  motors: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/motors_scrap_new_2a51c5a1.jpg",
  stainless: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/stainless_steel_new_c7236639.webp",
  zinc: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/zinc_scrap_new_5df0f72f.jpeg",
  primary: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/primary_metals_new_98574ce2.jpg",
  magnesium: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/magnesium_scrap_new_a641fbb6.png",
  stainless_ni: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/nickel_alloys_new_5a8ccbba.jpg",
  ferrous: "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/ferrous_steel_new_c79aa1aa.png",
};

const CATEGORY_IMAGES: Record<string, string> = {
  "recycled-metals": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/recycled-metals_1048e7c9.jpg",
  "primary-metals": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/primary-metals_1dab7b12.webp",
  "ferro-alloys": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/ferro-alloys_5dfea4ff.jpg",
  "coal-energy": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/coal-energy_ed793c31.webp",
  "pig-sponge-iron": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/pig-iron_9c218914.png",
  "ores": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/ores-minerals_79b9c5b3.jpeg",
  "chemicals": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/chemicals_84ccac56.webp",
  "fertilizer": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/fertilizer_d2745d48.jpg",
  "other-scrap": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/plastic-scrap_e52ef23a.jpeg",
  "bulk-commodities": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/bulk-commodities_fc5b1c67.jpg",
  "bitumen": "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/bitumen_product-2uWoYN2NL59GhTNxbfpPdL.webp",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const } },
};

/* ─── Metal Scrap Data with ISRI Grades ─── */
const metalScrapCategories = [
  { id: "aluminium", title: "Aluminium Scrap", image: SCRAP_IMAGES.aluminium, grades: ["Tablet – Clean Aluminium Lithographic Sheets","Taboo – Mixed Low Copper Aluminium Sheets","Taint Tabor – Mixed Alloy Old or Painted Sheets","Taldon – Baled Aluminium UBC Scrap","Tale – Aluminium Bottle Caps","Talk – Aluminium Copper Radiators","Tally – Automotive Aluminium Radiators","Talon – Pure Aluminium Wire","Tata – New Production Aluminium Extrusions","Telic – Mixed Aluminium Borings & Turnings","Tense – Mixed Aluminium Castings","Terse – New Aluminium Foil","Tesla, Tetra – Post Consumer or Coated Foil","Thirl – Aluminium Skimmings & Drosses","Tooth – Segregated Alloy New Aluminium Solids","Toto – Mixed Painted Aluminium Extrusions","Tough – Mixed Alloy New Aluminium Solids","Trill – ACSR","Troma – Automotive Aluminium Wheels","Trump – Automotive Aluminium Castings","Tutu – Uniform Alloy Scrap","Twang – Insulated Aluminium Wire","Twitch – Floated Fragmentised Aluminium","Zorba – Shredded Mixed Nonferrous","Automotive Production Sheet Scrap 5xxx, 6xxx","RSI – Remelt Sows and Ingot","Secondary Alloy Ingots","Aluminium Cable"] },
  { id: "copper", title: "Copper Scrap", image: SCRAP_IMAGES.copper, grades: ["Barley, Millberry – Clean Unalloyed Copper Wire","Berry – Unalloyed Copper Wire","Birch, Cliff – No.2 Copper Wire & Tube","Candy – No.1 Copper Solids & Tubing","Cliff – No.2 Copper Solids & Tubing","Clove – Clean Copper Granules","Cobra – Copper Granules 98%+","Dry Bright Wire","Dry Bright Granules","Clean Electro","New Copper Tube","Harddrawn Wire","No.1 Copper","No.2 Copper","Greasy Bright Wire","98% Granules","98% Heavy Copper","Cylinders","Braziery","Lead Wash Rads","Copper / Aluminium Radiators (No Steel)","Elements"] },
  { id: "brass", title: "Brass Scrap", image: SCRAP_IMAGES.brass, grades: ["Honey – Mixed Yellow Brass Solids","Pallu – Aluminium Bronze Condensers","Night – Yellow Brass Turnings","Yellow Brass","Brass Turnings","Brass Rod Ends","Brass Shells","Mixed Brass","Rod Swarf","No.2 Brass Swarf","Brass / Copper Radiators"] },
  { id: "bronze", title: "Bronze Scrap", image: SCRAP_IMAGES.bronze, grades: ["Crown Wheels","Phosphor Bronze","Phosphor Bronze Borings","Gunmetal","Gunmetal Borings","Aluminium Bronze","Aluminium Bronze Borings","Manganese Bronze","Silicon Bronze","Tin Bronze"] },
  { id: "stainless", title: "Stainless Steel Scrap", image: SCRAP_IMAGES.stainless, grades: ["304 Stainless Steel","304 Swarf / Turnings","316 Stainless Steel","316 Swarf / Turnings","430 Stainless Steel","201 Stainless Steel","410 Stainless Steel","18/8 (Mixed Stainless)","18/8 Swarf","Sabot – Stainless Steel Scrap","Stainless Steel Shredded"] },
  { id: "cable", title: "Cable Scrap", image: SCRAP_IMAGES.cable, grades: ["Automotive Looms 55%","Druid – Insulated Copper Wire 65%","Droid – Insulated Copper Wire 45%","Clean Pyro","PVC Pyro","Singles (60% Cu)","Household (40% Cu)","Low Grade Armoured","Aluminium Cable","Data Cable","XLPE Cable"] },
  { id: "lead", title: "Lead Scrap", image: SCRAP_IMAGES.lead, grades: ["Radio – Mixed Hard, Soft Lead","Rink – Intact Lead Acid Batteries","Lead","Pewter","Solder Joints","Batteries"] },
  { id: "zinc", title: "Zinc Scrap", image: SCRAP_IMAGES.zinc, grades: ["Saves – Cast Zinc Scrap","Screen – Zinc Sheet Clippings","Clean Zinc Sheet","Diecast Zinc","Zinc Anodes"] },
  { id: "motors", title: "Motors Scrap", image: SCRAP_IMAGES.motors, grades: ["Starters / Alternators","Electric Motors","Sealed Units","Mixed Motors"] },
  { id: "ferrous", title: "Ferrous Steel Scrap", image: SCRAP_IMAGES.ferrous, grades: ["HMS 1 (Heavy Melting Steel No.1)","HMS 2 (Heavy Melting Steel No.2)","HMS 1&2 (80:20 Mix)","Shredded Steel Scrap","Plate & Structural Steel","Rail Scrap (Used Rails R50-R65)","Steel Turnings & Borings","Cast Iron Scrap","Auto Bodies","Busheling / New Production Steel","Rebar Scrap","Tin Plate Scrap","Steel Wire Scrap"] },
  { id: "magnesium", title: "Magnesium Scrap", image: SCRAP_IMAGES.magnesium, grades: ["Walnut – Cast Magnesium","Wood – Magnesium Anode","Clean Magnesium Scrap","Magnesium Turnings","Magnesium Die Cast"] },
  { id: "primary-alloys", title: "Primary Metals & Alloys", subtitle: "For Aluminium & Steel Industry", image: SCRAP_IMAGES.primary, grades: ["Primary Mg Ingots & Mg Alloys","Si Metal (All Grades)","Mn Metals","Nitride Mn","FeSi","Additives","FeB","SiC","Ca Metal","Mischmetals"] },
  { id: "stainless-ni", title: "Nickel Alloys", image: SCRAP_IMAGES.stainless_ni, grades: ["Nickel Solids","Nickel Alloy Scrap","Inconel Scrap","Monel Scrap","Hastelloy","Daunt – Cupro Nickel Tube","Cupro Nickel Scrap","Nickel Turnings"] },
];

const otherProductGroups = [
  { id: "recycled-metals", title: "Recycled Metals", subtitle: "Secondary Metals & Alloys", image: CATEGORY_IMAGES["recycled-metals"], items: [{ name: "Aluminium Ingots & Alloys", specs: "ADC12, LM6, A356, A380" },{ name: "Copper Cathodes & Billets", specs: "Grade A, 99.99% purity" },{ name: "Brass Ingots", specs: "CuZn alloys, custom compositions" },{ name: "Zinc Ingots", specs: "SHG 99.995%, GOB" },{ name: "Lead Ingots", specs: "99.97%+ purity" },{ name: "Secondary Metal Alloys", specs: "Custom alloy compositions" }] },
  { id: "primary-metals", title: "Primary & Semi-Finished Metals", subtitle: "Mill & Smelter Products", image: CATEGORY_IMAGES["primary-metals"], items: [{ name: "Aluminium Ingots & Billets", specs: "P1020A, 6063, 6061" },{ name: "Copper Cathodes & Wire Rods", specs: "LME Grade A" },{ name: "Steel Billets & Slabs", specs: "3SP, 5SP, various grades" },{ name: "TMT Bars & Structural Steel", specs: "Fe 500, Fe 550" },{ name: "Zinc & Lead Metals", specs: "LME registered brands" },{ name: "Ferroalloys", specs: "FeSi, FeMn, SiMn, FeCr" }] },
  { id: "ferro-alloys", title: "Ferro Alloys & Base Metals", subtitle: "Steelmaking & Foundry Inputs", image: CATEGORY_IMAGES["ferro-alloys"], items: [{ name: "Ferro Silicon (FeSi)", specs: "65%, 72%, 75% grades" },{ name: "Ferro Manganese (FeMn)", specs: "HC, MC, LC grades" },{ name: "Silico Manganese (SiMn)", specs: "60/14, 65/16 grades" },{ name: "Ferro Chrome (FeCr)", specs: "HC, LC, Charge Chrome" },{ name: "Ferro Vanadium / Molybdenum / Titanium", specs: "Various purities" },{ name: "Ferro Nickel", specs: "FeNi 20-40% Ni content" },{ name: "Base Metals", specs: "Nickel, Tin, Cobalt" },{ name: "Minor Metals", specs: "Antimony, Bismuth, Cadmium, Selenium" }] },
  { id: "coal-energy", title: "Coal & Energy Materials", subtitle: "Steelmaking & Power Generation", image: CATEGORY_IMAGES["coal-energy"], items: [{ name: "Thermal Coal", specs: "NAR 4200–6000 kcal/kg" },{ name: "Metallurgical Coal (Coking Coal)", specs: "Hard coking, semi-soft, PCI coal" },{ name: "Steam Coal", specs: "GCV 5000–6500 kcal/kg" },{ name: "Anthracite Coal", specs: "Fixed carbon 85-95%" },{ name: "Pet Coke (Petroleum Coke)", specs: "Fuel grade & anode grade" },{ name: "Carbon Products", specs: "CPC, GPC, Electrode paste" }] },
  { id: "pig-sponge-iron", title: "Pig Iron & Sponge Iron", subtitle: "Steelmaking & Foundry Feedstock", image: CATEGORY_IMAGES["pig-sponge-iron"], items: [{ name: "Pig Iron", specs: "Basic, Foundry, Nodular grades — Fe 92-95%" },{ name: "Sponge Iron (DRI)", specs: "Fe(M) 80-92%, Carbon 1-2.5%" },{ name: "Hot Briquetted Iron (HBI)", specs: "Fe(M) 85-93%" },{ name: "Iron Ore Pellets", specs: "DR Grade & BF Grade — Fe 63-67%" },{ name: "Cast Iron Scrap", specs: "Motor blocks, machine cast, mixed cast" }] },
  { id: "ores", title: "Ores & Mineral Resources", subtitle: "Mining & Mineral Products", image: CATEGORY_IMAGES["ores"], items: [{ name: "Iron Ore Fines", specs: "Fe 58-65%" },{ name: "Iron Ore Lumps", specs: "Fe 60-65%" },{ name: "Iron Ore Pellets", specs: "DR & BF Grade — Fe 63-67%" },{ name: "Bauxite (Aluminium Ore)", specs: "Al₂O₃ 40-55%" },{ name: "Copper Ore & Concentrates", specs: "Cu 15-30%" },{ name: "Zinc Ore & Concentrates", specs: "Zn 40-55%" },{ name: "Manganese Ore", specs: "Mn 30-48%" },{ name: "Chrome Ore", specs: "Cr₂O₃ 36-46%" },{ name: "Lead / Nickel / Tin Ore", specs: "Various grades" }] },
  { id: "chemicals", title: "Industrial Chemicals", subtitle: "Process & Raw Materials", image: CATEGORY_IMAGES["chemicals"], items: [{ name: "Caustic Soda", specs: "Flakes, Pearls, Liquid — 99%" },{ name: "Soda Ash", specs: "Dense & Light grades" },{ name: "Industrial Salts", specs: "PDV, Solar, Rock salt" },{ name: "Carbon Materials", specs: "CPC, GPC, Anthracite" },{ name: "Petrochemical Materials", specs: "Various industrial grades" },{ name: "Rubber & Polymer Raw Materials", specs: "SBR, NBR, Natural rubber" }] },
  { id: "fertilizer", title: "Fertilizers & Agri-Inputs", subtitle: "Agricultural Commodities", image: CATEGORY_IMAGES["fertilizer"], items: [{ name: "Urea", specs: "Prilled & Granular — 46% N" },{ name: "DAP / MAP", specs: "18-46-0 / 11-52-0" },{ name: "Potash (MOP/SOP)", specs: "K₂O 60-62%" },{ name: "Ammonia-Based Fertilizers", specs: "Various formulations" },{ name: "Industrial Minerals for Agriculture", specs: "Gypsum, Dolomite, Lime" }] },
  { id: "other-scrap", title: "Other Scrap & Recyclables", subtitle: "Non-Metallic Materials", image: CATEGORY_IMAGES["other-scrap"], items: [{ name: "Plastic Scrap", specs: "PET, HDPE, LDPE, PP, PVC" },{ name: "Paper & Cardboard Scrap", specs: "OCC, ONP, Mixed waste paper" },{ name: "Tyre & Rubber Scrap", specs: "Whole, Shredded, Crumb rubber" },{ name: "E-Waste Scrap", specs: "Non-hazardous electronics" },{ name: "Wood & Timber Waste", specs: "Pallets, offcuts, sawdust" },{ name: "Car Scrap & Glass Cullet", specs: "Auto shredder residue, mixed glass" },{ name: "Refractory Brick / Stones / Waste Oil", specs: "Various industrial grades" }] },
  { id: "bitumen", title: "Bitumen & Asphalt Products", subtitle: "Road Construction & Waterproofing", image: CATEGORY_IMAGES["bitumen"], items: [{ name: "Penetration Grade Bitumen", specs: "35/50, 40/50, 60/70, 80/100, 85/100" },{ name: "Viscosity Grade Bitumen", specs: "VG-10, VG-20, VG-30, VG-40" },{ name: "Performance Grade Bitumen", specs: "PG 58-22, PG 64-22, PG 76-22" },{ name: "Oxidized Bitumen (Blown Bitumen)", specs: "85/25, 90/40, 95/25, 115/15" },{ name: "Cutback Bitumen", specs: "RC, MC, SC grades" },{ name: "Bitumen Emulsion", specs: "CSS-1, CRS-1, CMS-2, SS-1" },{ name: "Natural Bitumen (Gilsonite)", specs: "Ash content 0-25%" },{ name: "Polymer Modified Bitumen (PMB)", specs: "PMB-I, PMB-II, SBS modified" }] },
];

const services = [
  { title: "International Commodity Trading", description: "We procure raw materials globally and domestically from every major producing country — and supply directly to manufacturers and industries at competitive prices." },
  { title: "Global Procurement Solutions", description: "End-to-end sourcing for steel mills, smelters, foundries, and recycling plants. We handle supplier qualification, quality verification, and contract negotiation." },
  { title: "Logistics & Supply Chain", description: "Ocean freight, bulk and container shipments (20ft & 40ft), multimodal logistics, warehousing, customs clearance, and last-mile delivery from our UAE hub." },
  { title: "Industrial Supply Contracts", description: "Long-term supply agreements with fixed pricing, scheduled deliveries, and dedicated account management for manufacturing industries." },
  { title: "Circular Economy Solutions", description: "Scrap collection programs, recycling feedstock supply, secondary raw material sourcing, and circular material flow management for sustainable manufacturing." },
  { title: "Manufacturing Support", description: "Raw material sourcing, plant feedstock supply, alloy procurement, and complete production input solutions for smelters, foundries, and processing plants." },
];


/* ═══════════════════════════════════════════════════════════
   QUOTE MODAL — Preserved from original
   ═══════════════════════════════════════════════════════════ */

function QuoteModal({ isOpen, onClose, productName }: { isOpen: boolean; onClose: () => void; productName: string }) {
  const [formData, setFormData] = useState({ name: "", company: "", email: "", phone: "", product: productName, quantity: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const whatsappMsg = `Hello Icobo Group,%0A%0AI would like to request a quote:%0A%0AName: ${formData.name}%0ACompany: ${formData.company}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0AProduct: ${formData.product}%0AQuantity: ${formData.quantity}%0AMessage: ${formData.message}`;
    setTimeout(() => { window.open(`https://wa.me/918136970738?text=${whatsappMsg}`, "_blank"); }, 1500);
    setTimeout(() => { setSubmitted(false); setFormData({ name: "", company: "", email: "", phone: "", product: productName, quantity: "", message: "" }); onClose(); }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ duration: 0.3 }} className="relative w-full max-w-lg bg-navy border border-white/[0.08] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="bg-chlorophyll/10 border-b border-chlorophyll/20 px-6 py-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white font-heading">Request a Quote</h3>
              <p className="text-xs text-white/40 mt-0.5">Get competitive pricing from Icobo Group</p>
            </div>
            <button onClick={onClose} className="text-white/40 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
          </div>
          {submitted ? (
            <div className="px-6 py-12 text-center">
              <CheckCircle className="w-16 h-16 text-chlorophyll mx-auto mb-4" />
              <h4 className="text-xl font-bold text-white mb-2 font-heading">Quote Request Sent!</h4>
              <p className="text-white/40 text-sm">Redirecting you to WhatsApp for instant follow-up...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Product</label>
                <input type="text" value={formData.product} onChange={(e) => setFormData({ ...formData, product: e.target.value })} className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors font-body" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Your Name *</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Full name" className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors placeholder:text-white/20 font-body" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Company</label>
                  <input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="Company name" className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors placeholder:text-white/20 font-body" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Email *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@company.com" className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors placeholder:text-white/20 font-body" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Phone</label>
                  <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 234 567 890" className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors placeholder:text-white/20 font-body" />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Quantity Required</label>
                <input type="text" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} placeholder="e.g., 500 MT, 20 FCL, etc." className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors placeholder:text-white/20 font-body" />
              </div>
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5 font-body">Additional Details</label>
                <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Specifications, delivery location, timeline..." rows={3} className="w-full bg-background border border-white/[0.08] text-white text-sm px-3 py-2.5 focus:outline-none focus:border-chlorophyll/50 transition-colors placeholder:text-white/20 resize-none font-body" />
              </div>
              <button type="submit" className="w-full flex items-center justify-center gap-2 bg-chlorophyll text-navy font-bold py-3 px-6 hover:brightness-110 transition-all text-sm font-heading">
                <Send className="w-4 h-4" /> Submit Quote Request
              </button>
              <p className="text-[10px] text-white/30 text-center font-body">Your details will be sent via WhatsApp for instant response. We typically reply within 2 hours.</p>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════════
   METAL SCRAP CARD — Preserved functionality, refined style
   ═══════════════════════════════════════════════════════════ */

function MetalScrapCard({ item, onRequestQuote }: { item: typeof metalScrapCategories[0]; onRequestQuote: (productName: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const visibleGrades = expanded ? item.grades : item.grades.slice(0, 6);
  const hasMore = item.grades.length > 6;

  return (
    <div id={`scrap-${item.id}`} className="group">
      <div className="overflow-hidden mb-4">
        <img src={item.image} alt={item.title} className="w-full h-52 object-cover object-center group-hover:scale-105 transition-transform duration-700" loading="lazy" />
      </div>
      <h3 className="text-lg font-bold text-navy mb-1 font-heading">{item.title}</h3>
      {item.subtitle && <p className="text-xs text-chlorophyll mb-3 font-body">{item.subtitle}</p>}
      <div className="space-y-1.5">
        {visibleGrades.map((grade, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="w-1 h-1 bg-chlorophyll/60 shrink-0" />
            <span className="text-gray-500 font-body">{grade}</span>
          </div>
        ))}
      </div>
      {hasMore && (
        <button onClick={() => setExpanded(!expanded)} className="mt-3 text-sm text-chlorophyll hover:underline flex items-center gap-1 font-medium font-body">
          {expanded ? "Show less" : `View all ${item.grades.length} grades`}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
      <button onClick={() => onRequestQuote(item.title)} className="mt-4 w-full flex items-center justify-center gap-2 py-2 px-4 border border-chlorophyll/30 text-chlorophyll text-xs font-bold uppercase tracking-wider hover:bg-chlorophyll/10 transition-all font-heading">
        <FileText className="w-3.5 h-3.5" /> Request a Quote
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   OTHER PRODUCT GROUP — Preserved functionality, refined style
   ═══════════════════════════════════════════════════════════ */

function OtherProductGroup({ group, isLast, onRequestQuote }: { group: typeof otherProductGroups[0]; isLast: boolean; onRequestQuote: (productName: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? group.items : group.items.slice(0, 3);
  const hasMore = group.items.length > 3;

  return (
    <div className={`${!isLast ? "border-b border-stone" : ""}`}>
      <div className="py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 lg:gap-10">
          {group.image && (
            <div className="w-full overflow-hidden">
              <img src={group.image} alt={group.title} className="w-full h-48 sm:h-56 lg:h-64 object-cover object-center hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-baseline justify-between mb-1">
              <h3 className="text-xl sm:text-2xl font-bold text-navy font-heading">{group.title}</h3>
              <span className="text-xs text-gray-400 uppercase tracking-wider hidden sm:block font-body">{group.subtitle}</span>
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-wider sm:hidden mb-4 font-body">{group.subtitle}</p>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-stone">
                    <th className="text-left text-xs text-gray-400 font-medium uppercase tracking-wider py-2 pr-4 font-body">Product</th>
                    <th className="text-left text-xs text-gray-400 font-medium uppercase tracking-wider py-2 font-body">Specifications / Grades</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleItems.map((item, i) => (
                    <tr key={i} className="border-b border-stone last:border-0">
                      <td className="py-3 pr-4 text-sm text-navy font-medium whitespace-nowrap font-body">{item.name}</td>
                      <td className="py-3 text-sm text-gray-500 font-body">{item.specs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {hasMore && (
                <button onClick={() => setExpanded(!expanded)} className="mt-3 text-sm text-chlorophyll hover:underline flex items-center gap-1 font-medium font-body">
                  {expanded ? "Show less" : `View all ${group.items.length} products`}
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${expanded ? "rotate-90" : ""}`} />
                </button>
              )}
              <button onClick={() => onRequestQuote(group.title)} className="mt-5 inline-flex items-center justify-center gap-2 py-2.5 px-6 border border-chlorophyll/30 text-chlorophyll text-xs font-bold uppercase tracking-wider hover:bg-chlorophyll/10 transition-all font-heading">
                <FileText className="w-3.5 h-3.5" /> Request a Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



/* ═══════════════════════════════════════════════════════════
   MAIN PAGE EXPORT
   ═══════════════════════════════════════════════════════════ */

export default function Products() {
  useSEO({
    title: "Products & Services | Icobo Group — Metal Scrap & Commodities",
    description: "Icobo Group's full product range: aluminium, copper, steel scrap, recycled metals, ferro alloys, chemicals, ores and commodities supplied globally.",
    keywords: "metal scrap supplier, aluminium scrap, copper scrap, ferro alloys, recycled metals, industrial commodities, ISRI grades"
  });

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState("");

  const handleRequestQuote = (productName: string) => {
    setQuoteProduct(productName);
    setQuoteModalOpen(true);
  };

  const allCategories = [
    { id: "metal-scrap", title: "Metal Scrap" },
    ...otherProductGroups.map(g => ({ id: g.id, title: g.title })),
  ];

  return (
    <div className="min-h-screen bg-cream text-navy">
      <SiteNavbar variant="transparent" />

      {/* ─── Hero ─── */}
      <section className="relative min-h-[50vh] lg:min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_BG} alt="Recycled metals" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
        </div>
        <div className="container relative z-10 pb-12 lg:pb-20 pt-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-chlorophyll" />
              <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">Products & Services</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] tracking-tight mb-4 max-w-3xl">
              Metals, Materials & <span className="text-chlorophyll italic">Industrial Commodities</span>
            </h1>
            <p className="text-white/45 font-body text-base sm:text-lg max-w-2xl leading-relaxed">
              Supplying 150+ grades of metal scrap, recycled metals, ferro alloys, ores, chemicals, and industrial commodities to manufacturers across 50+ countries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Stats Strip ─── */}
      <section className="border-y border-stone bg-sand">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px">
            {[
              { label: "Metal Scrap Grades", value: "150+" },
              { label: "Product Categories", value: "11" },
              { label: "Countries Supplied", value: "50+" },
              { label: "Continents", value: "6" },
            ].map((stat) => (
              <div key={stat.label} className="bg-sand py-6 text-center">
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-chlorophyll mb-1">{stat.value}</div>
                <div className="text-gray-500 font-body text-[10px] tracking-[0.15em] uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Category Navigation ─── */}
      <section className="py-6 border-b border-stone bg-white">
        <div className="container">
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <a key={cat.id} href={`#${cat.id}`} className="text-xs px-3 py-1.5 text-gray-500 border border-stone hover:text-chlorophyll hover:border-chlorophyll/30 transition-colors font-body">
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          METAL SCRAP SECTION
      ═══════════════════════════════════════════════════════════ */}
      <section id="metal-scrap" className="py-16 sm:py-20 bg-white">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-chlorophyll" />
              <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">Core Products</span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight mb-3">Metal Scrap</h2>
            <p className="text-gray-600 font-body text-base max-w-2xl leading-relaxed">
              We procure and supply all grades of ferrous and non-ferrous metal scrap globally. Below are the detailed grades available — sourced from certified suppliers worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {metalScrapCategories.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.4, delay: i * 0.03 }}>
                <MetalScrapCard item={item} onRequestQuote={handleRequestQuote} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          OTHER PRODUCT CATEGORIES
      ═══════════════════════════════════════════════════════════ */}
      <section id="other-products" className="py-16 sm:py-20 border-t border-stone bg-sand">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-chlorophyll" />
              <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">Extended Portfolio</span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight mb-3">Other Products</h2>
            <p className="text-gray-600 font-body text-base max-w-xl leading-relaxed">
              Beyond metal scrap, we supply a wide range of industrial commodities to manufacturers worldwide.
            </p>
          </motion.div>

          <div>
            {otherProductGroups.map((group, index) => (
              <motion.div key={group.id} id={group.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.4 }}>
                <OtherProductGroup group={group} isLast={index === otherProductGroups.length - 1} onRequestQuote={handleRequestQuote} />
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-stone">
            <p className="text-xs text-gray-400 font-body">
              * Specifications and grades listed are indicative. Actual availability depends on procurement cycle and market conditions. Contact us for current stock and pricing.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Services Section ─── */}
      <section id="services" className="py-16 sm:py-20 bg-white border-t border-stone">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-chlorophyll" />
              <span className="text-chlorophyll/80 font-body text-xs tracking-[0.2em] uppercase">Our Services</span>
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl text-navy leading-tight mb-3">
              End-to-End <span className="text-chlorophyll italic">Supply Solutions</span>
            </h2>
            <p className="text-gray-600 font-body text-base max-w-xl leading-relaxed">
              From procurement to delivery — we manage the entire supply chain for our clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {services.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="bg-white p-8 lg:p-10">
                <h3 className="text-base font-bold text-navy mb-3 font-heading">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-body">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-16 sm:py-20 bg-navy text-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-editorial text-3xl lg:text-4xl text-white leading-tight mb-4">
                Interested in Our <span className="text-chlorophyll italic">Products</span>?
              </h2>
              <p className="text-white/40 font-body text-base mb-8 leading-relaxed">
                Whether you need metal scrap, recycled metals, ferro alloys, ores, industrial chemicals, or any commodity — get in touch for competitive pricing and reliable supply.
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                <a href="/#contact">
                  <Button className="bg-chlorophyll text-navy font-heading font-bold text-sm px-6 h-11 hover:bg-chlorophyll/90">
                    Send an Enquiry <ArrowRight className="ml-2" size={16} />
                  </Button>
                </a>
                <a href="https://wa.me/918136970738?text=Hello%20Icobo%20Group%2C%20I%20am%20interested%20in%20your%20products%20and%20services." target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-white/20 text-white font-heading font-bold text-sm px-6 h-11 hover:bg-white/5 bg-transparent">
                    <MessageCircle className="mr-2" size={16} /> WhatsApp
                  </Button>
                </a>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-white/30 mt-0.5 shrink-0" />
                  <div className="text-white/50 font-body">
                    <span>info@icobogroup.com</span>
                    <span className="text-white/20 mx-2">|</span>
                    <span>sales@icobogroup.com</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-white/30 mt-0.5 shrink-0" />
                  <div className="text-white/50 font-body">+91 8136970738 · +44 7459532189 (UK) · +971 526263107 (UAE)</div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-white/30 mt-0.5 shrink-0" />
                  <span className="text-white/50 font-body">JAFZA (Jebel Ali Free Zone), Dubai, UAE</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h3 className="text-lg font-bold text-white mb-4 font-heading">Browse by Category</h3>
              <div className="space-y-2">
                <a href="#metal-scrap" className="flex items-center justify-between py-2.5 px-4 border border-chlorophyll/20 text-sm text-white hover:bg-chlorophyll/5 transition-colors group font-body">
                  <span className="font-medium">Metal Scrap (All Grades)</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-chlorophyll">{metalScrapCategories.length} categories</span>
                    <ChevronRight className="w-3.5 h-3.5 text-chlorophyll" />
                  </div>
                </a>
                {otherProductGroups.map((group) => (
                  <a key={group.id} href={`#${group.id}`} className="flex items-center justify-between py-2.5 px-4 border border-white/[0.06] hover:border-chlorophyll/20 text-sm text-white/50 hover:text-white transition-colors group font-body">
                    <span>{group.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-white/30">{group.items.length} products</span>
                      <ChevronRight className="w-3.5 h-3.5 text-white/30 group-hover:text-chlorophyll transition-colors" />
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} productName={quoteProduct} />

      <SiteFooter />
    </div>
  );
}
