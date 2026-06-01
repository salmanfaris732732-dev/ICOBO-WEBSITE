import { Link } from "wouter";
import { Linkedin, Instagram, Facebook } from "lucide-react";

const ICOBO_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/icobo_logo_cropped_ee707c2d.png";

export default function SiteFooter() {
  return (
    <footer className="bg-navy py-12 relative">
      {/* Top copper accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-copper to-transparent" />
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          
          {/* Column 1: Logo & Socials */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img src={ICOBO_LOGO} alt="Icobo Group" className="h-9 w-auto object-contain" />
              <span className="font-heading text-lg font-bold text-white">
                ICOBO <span className="text-chlorophyll">GROUP</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4 max-w-xs">
              Global materials and circular supply company headquartered in JAFZA, Dubai, UAE. Serving manufacturers across 50+ countries.
            </p>
            <div className="flex items-center gap-2 mb-4">
              <img src="https://files.manuscdn.com/user_upload_by_module/session_file/88309412/bcceaepEJLteQKGv.png" alt="JAFZA" className="h-5 w-auto object-contain opacity-50" />
              <span className="text-white/30 text-xs">Registered in JAFZA, Dubai</span>
            </div>
            <div className="flex items-center gap-3">
              <a href="https://www.linkedin.com/company/icobo-group/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/60 transition-colors"><Linkedin size={16} /></a>
              <a href="https://www.instagram.com/icobogroup" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/60 transition-colors"><Instagram size={16} /></a>
              <a href="https://www.facebook.com/share/18fnyF9PPJ/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/60 transition-colors"><Facebook size={16} /></a>
            </div>
          </div>

          {/* Column 2: Business Divisions */}
          <div>
            <h4 className="font-heading text-white font-bold text-sm mb-4">Divisions</h4>
            <div className="space-y-2">
              {[
                { label: "Mantle (Ores & Extraction)", href: "/mantle" },
                { label: "SmartCycle (Circular Alloys)", href: "/smartcycle" },
                { label: "OmniWorks (Intelligent Logistics)", href: "/omniworks" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="block text-white/40 text-sm hover:text-copper transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="font-heading text-white font-bold text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: "About Us", href: "/about" },
                { label: "Products & Services", href: "/products" },
                { label: "LME Metal Prices", href: "/prices" },
                { label: "Market Data", href: "/market-data" },
                { label: "Investors", href: "/investors" },
                { label: "Insights", href: "/insights" },
                { label: "Gallery", href: "/gallery" },
                { label: "Careers", href: "/careers" },
                { label: "Client Portal", href: "/app" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="block text-white/40 text-sm hover:text-copper transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading text-white font-bold text-sm mb-4">Contact</h4>
            <div className="space-y-2 text-white/40 text-sm">
              <a href="mailto:info@icobogroup.com" className="block hover:text-copper transition-colors">info@icobogroup.com</a>
              <a href="tel:+971526263107" className="block hover:text-copper transition-colors">+971 526263107 (UAE)</a>
              <a href="tel:+447459532189" className="block hover:text-copper transition-colors">+44 7459532189 (UK)</a>
              <a href="tel:+918136970738" className="block hover:text-copper transition-colors">+91 8136970738 (India)</a>
            </div>
            <div className="mt-5">
              <div className="text-white/25 text-xs uppercase tracking-wide mb-2">Offices</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-white/30 text-xs">
                <span>🇦🇪 Dubai (HQ)</span>
                <span>🇬🇧 London</span>
                <span>🇮🇳 Kerala</span>
                <span>🇮🇳 Tamil Nadu</span>
                <span>🇸🇬 Singapore</span>
                <span>🇺🇸 United States</span>
              </div>
            </div>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Icobo Group FZCO. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Global Materials & Circular Supply
          </p>
        </div>
      </div>
    </footer>
  );
}
