import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSEO } from "@/hooks/useSEO";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  MessageCircle,
  Recycle,
  Calendar,
  MapPinned,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X as XIcon,
  Camera,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

const BMRA_PHOTO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/bmra_dinner_final_da824a3b.jpg";
const OPS_PHOTO_1 = "/manus-storage/1001588722_0ff1f1ec.jpg";
const OPS_PHOTO_2 = "/manus-storage/1001588724_b389d768.jpg";
const OPS_PHOTO_3 = "/manus-storage/1001588739_a4116857.jpg";
const OPS_PHOTO_4 = "/manus-storage/1001588726_5c6e5aec.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0, 0, 0.2, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Gallery Events Data ───
// Each event can have multiple photos. Easy to add more events in the future.
interface GalleryPhoto {
  src: string;
  caption: string;
  people?: string[];
}

interface GalleryEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  description: string;
  highlight: string;
  photos: GalleryPhoto[];
}

const galleryEvents: GalleryEvent[] = [
  {
    id: "bmra-annual-dinner-2025",
    title: "BMRA Annual Dinner",
    date: "November 2025",
    location: "London, United Kingdom",
    category: "Industry Event",
    description:
      "Icobo Group's Executive Leader Mr. Mohammed Anfas attended the prestigious BMRA (British Metals Recycling Association) Annual Dinner in London. The event brought together global leaders in metals recycling and sustainable materials management. Mr. Anfas engaged in discussions on sustainability, circular economy practices, and the future of the global recycling industry with key industry figures including BMRA President Mrs. Susie Burrage OBE.",
    highlight:
      "Representing Icobo Group at one of the world's most prestigious metals recycling industry gatherings, strengthening global partnerships and advancing circular economy initiatives.",
    photos: [
      {
        src: BMRA_PHOTO,
        caption:
          "Mr. Mohammed Anfas (Co-Founder, Icobo Group) with Mrs. Susie Burrage OBE (President, BMRA) at the BMRA Annual Dinner, London",
        people: ["Mohammed Anfas", "Susie Burrage OBE"],
      },
    ],
  },
  {
    id: "icobo-operations-2025",
    title: "Icobo Group Operations",
    date: "2025",
    location: "Global Operations",
    category: "Operations",
    description:
      "A look inside Icobo Group's global operations — from SmartCycle AI sorting facilities and OmniWorks logistics hubs to Mantle extraction sites. Our integrated divisions work together to power the circular economy.",
    highlight:
      "Showcasing our state-of-the-art facilities across all three divisions: OmniWorks, SmartCycle, and Mantle.",
    photos: [
      {
        src: OPS_PHOTO_1,
        caption: "Icobo Group global operations overview — connecting resources across continents",
      },
      {
        src: OPS_PHOTO_2,
        caption: "SmartCycle facility — advanced AI-powered sorting and recycling operations",
      },
      {
        src: OPS_PHOTO_3,
        caption: "OmniWorks logistics coordination — intelligent supply chain management",
      },
      {
        src: OPS_PHOTO_4,
        caption: "Mantle extraction operations — direct-to-source raw material procurement",
      },
    ],
  },
];

// ─── Navbar ───

// ─── Lightbox ───
function Lightbox({
  photo,
  onClose,
}: {
  photo: GalleryPhoto;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <button
          className="absolute top-4 right-4 z-[110] w-10 h-10 bg-cream/10 backdrop-blur flex items-center justify-center hover:bg-cream/20 transition-colors"
          onClick={onClose}
        >
          <XIcon className="text-white" size={20} />
        </button>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="max-w-4xl w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={photo.src}
            alt={photo.caption}
            className="w-full max-h-[80vh] object-contain"
          />
          <div className="mt-4 text-center">
            <p className="text-white font-body text-sm lg:text-base leading-relaxed">
              {photo.caption}
            </p>
            {photo.people && (
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {photo.people.map((person) => (
                  <span
                    key={person}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-chlorophyll/10 border border-chlorophyll/30 text-chlorophyll text-xs font-body"
                  >
                    <Users size={12} />
                    {person}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Event Card ───
function EventSection({ event }: { event: GalleryEvent }) {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <>
      {lightboxPhoto && (
        <Lightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
      )}

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
        className="mb-16 last:mb-0"
      >
        {/* Event Header */}
        <motion.div variants={fadeUp} className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-chlorophyll/10 border border-chlorophyll/30 text-chlorophyll text-xs font-body font-medium tracking-wider uppercase">
              {event.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-steel font-body text-sm">
              <Calendar size={14} />
              {event.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-steel font-body text-sm">
              <MapPinned size={14} />
              {event.location}
            </span>
          </div>
          <h3 className="font-heading text-2xl lg:text-4xl font-extrabold text-white mb-4">
            {event.title}
          </h3>
          <p className="text-steel font-body text-base lg:text-lg leading-relaxed max-w-4xl">
            {event.description}
          </p>
        </motion.div>

        {/* Photos Grid */}
        <motion.div
          variants={fadeUp}
          className={`grid gap-4 ${
            event.photos.length === 1
              ? "grid-cols-1 max-w-2xl"
              : event.photos.length === 2
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {event.photos.map((photo, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group relative overflow-hidden bg-gray-100/50 border border-border/20 hover:border-chlorophyll/40 transition-all duration-500 cursor-pointer"
              onClick={() => setLightboxPhoto(photo)}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 lg:p-6">
                <div>
                  <p className="text-white font-body text-sm leading-relaxed mb-2">
                    {photo.caption}
                  </p>
                  <div className="flex items-center gap-2 text-chlorophyll text-xs font-body">
                    <Maximize2 size={12} />
                    Click to enlarge
                  </div>
                </div>
              </div>

              {/* Always-visible caption on mobile */}
              <div className="lg:hidden p-4 bg-gray-100/80">
                <p className="text-white font-body text-sm leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Event Highlight */}
        <motion.div
          variants={fadeUp}
          className="mt-6 p-6 bg-chlorophyll/5 border-l-4 border-chlorophyll"
        >
          <p className="text-steel font-body text-sm lg:text-base leading-relaxed italic">
            {event.highlight}
          </p>
        </motion.div>
      </motion.div>
    </>
  );
}

// ─── Footer ───


// ─── Main Gallery Page ───
export default function Gallery() {
  useSEO({
    title: "Gallery | Icobo Group — Operations, Facilities & Global Trade",
    description: "View Icobo Group's gallery of metal scrap operations, warehouse facilities, shipping logistics and global commodity trade activities.",
    keywords: "metal scrap gallery, commodity trading photos, industrial operations, Icobo Group facilities"
  });
  return (
    <div className="min-h-screen bg-sand text-navy">
      <SiteNavbar variant="transparent" />

      {/* Hero Section */}
      <section className="relative pt-16 lg:pt-20">
        <div className="relative h-[280px] lg:h-[380px] overflow-hidden bg-navy">
          {/* Abstract pattern background */}
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px)' }} />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 to-navy" />
          
          <div className="absolute inset-0 flex items-center">
            <div className="container">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
              >
                <motion.div variants={fadeUp} className="mb-4">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-chlorophyll/10 border border-chlorophyll/30 text-chlorophyll text-sm font-body font-medium tracking-widest uppercase">
                    <Camera size={16} />
                    Events & Engagements
                  </span>
                </motion.div>
                <motion.h1
                  variants={fadeUp}
                  className="font-heading text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[0.95] tracking-tight mb-4"
                >
                  Our <span className="text-chlorophyll">Gallery</span>
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  className="text-steel font-body text-base lg:text-lg max-w-2xl leading-relaxed"
                >
                  Explore our presence at global industry events, conferences, and partnerships. Icobo Group actively engages with the world's leading organizations in metals recycling and sustainable materials management.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Engagement Stats */}
      <section className="py-10 bg-gray-100 border-y border-stone">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Globe, value: "Global", label: "Industry Presence" },
              { icon: Users, value: "BMRA", label: "Member Network" },
              { icon: Recycle, value: "Circular", label: "Economy Advocate" },
              { icon: MapPinned, value: "London", label: "Latest Event" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-chlorophyll/10 flex items-center justify-center shrink-0">
                  <stat.icon className="text-chlorophyll" size={20} />
                </div>
                <div>
                  <div className="font-heading text-lg lg:text-xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-steel font-body">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Events */}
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
              Recent Events
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-heading text-3xl lg:text-5xl font-extrabold text-navy leading-tight mb-4">
              Global <span className="text-chlorophyll">Engagements</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-steel font-body text-lg max-w-2xl mx-auto">
              Our leadership team actively participates in the world's most prestigious industry events, building partnerships and advancing the circular economy.
            </motion.p>
          </motion.div>

          {galleryEvents.map((event) => (
            <EventSection key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy border-y border-stone">
        <div className="container text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h3 variants={fadeUp} className="font-heading text-2xl lg:text-3xl font-extrabold text-navy mb-4">
              Want to Connect With <span className="text-chlorophyll">Icobo Group</span>?
            </motion.h3>
            <motion.p variants={fadeUp} className="text-steel font-body text-base mb-8 max-w-xl mx-auto">
              Whether you're attending an industry event or looking to discuss sustainable supply solutions, we'd love to hear from you.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <a href="/#contact">
                <Button className="bg-chlorophyll text-navy font-heading font-bold px-8 py-3 hover:bg-chlorophyll/90">
                  Get in Touch <ArrowRight className="ml-2" size={16} />
                </Button>
              </a>
              <a
                href="https://www.linkedin.com/company/icobo-group/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="border-[#0A66C2]/40 text-[#0A66C2] font-heading font-bold px-8 py-3 hover:bg-[#0A66C2]/10 bg-transparent"
                >
                  <Linkedin className="mr-2" size={16} />
                  Follow on LinkedIn
                </Button>
              </a>
              <a
                href="https://www.instagram.com/icobogroup"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="border-[#E4405F]/40 text-[#E4405F] font-heading font-bold px-8 py-3 hover:bg-[#E4405F]/10 bg-transparent"
                >
                  <Instagram className="mr-2" size={16} />
                  Follow on Instagram
                </Button>
              </a>
              <a
                href="https://www.facebook.com/share/18fnyF9PPJ/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="border-[#1877F2]/40 text-[#1877F2] font-heading font-bold px-8 py-3 hover:bg-[#1877F2]/10 bg-transparent"
                >
                  <Facebook className="mr-2" size={16} />
                  Follow on Facebook
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
