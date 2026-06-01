import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage, LANGUAGES, Language } from "@/contexts/LanguageContext";

const ICOBO_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/88309412/UhaFfajtD9x56mZeKaM5xh/icobo_logo_cropped_ee707c2d.png";

interface SiteNavbarProps {
  /** Use "transparent" for pages with hero images where nav overlays the hero */
  variant?: "solid" | "transparent";
}

const mobileLinks = [
  { key: "nav.about", href: "/about" },
  { key: "nav.products", href: "/products" },
  { key: "nav.platform", href: "/platform" },
  { key: "nav.prices", href: "/prices" },
  { key: "nav.marketData", href: "/market-data" },
  { key: "nav.investors", href: "/investors" },
  { key: "nav.insights", href: "/insights" },
  { key: "nav.gallery", href: "/gallery" },
  { key: "nav.careers", href: "/careers" },
  { key: "nav.contact", href: "/#contact" },
];

export default function SiteNavbar({ variant = "solid" }: SiteNavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [location] = useLocation();
  const { t, language, setLanguage } = useLanguage();
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location]);

  // Close language dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isTransparent = variant === "transparent" && !scrolled;

  const checkActive = (href: string) => {
    if (href === "/") return location === "/";
    const path = href.split("#")[0];
    return location === href || (path !== "/" && location.startsWith(path));
  };

  const isSolutionsActive = checkActive("/products") || checkActive("/platform");
  const isMarketsActive = checkActive("/prices") || checkActive("/market-data") || checkActive("/insights");
  const isCompanyActive = checkActive("/about") || checkActive("/careers") || checkActive("/gallery");
  const isInvestorsActive = checkActive("/investors");

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone"
      }`}
    >
      <div className="container flex items-center justify-between h-16 lg:h-20">
        <Link href="/" className="flex items-center gap-3">
          <img src={ICOBO_LOGO} alt="Icobo Group" className="h-9 w-auto object-contain" />
          <span className={`font-heading text-xl font-bold tracking-wide ${
            isTransparent ? "text-white" : "text-navy"
          }`}>
            ICOBO <span className="text-chlorophyll">GROUP</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-7">
          
          {/* Solutions Dropdown */}
          <div className="relative group py-2">
            <button
              className={`flex items-center gap-1 text-[13px] font-medium transition-colors ${
                isSolutionsActive
                  ? "text-chlorophyll"
                  : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-gray-600 hover:text-navy"
              }`}
            >
              {t("nav.solutions")}
              <ChevronDown size={13} className="opacity-60 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className={`py-1 rounded-sm shadow-lg border text-left ${
                isTransparent 
                  ? "bg-navy/95 border-white/10 backdrop-blur-md text-white" 
                  : "bg-white border-stone text-navy"
              }`}>
                <Link 
                  href="/products" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/products")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.products")}
                </Link>
                <Link 
                  href="/platform" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/platform")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.platform")}
                </Link>
              </div>
            </div>
          </div>

          {/* Markets Dropdown */}
          <div className="relative group py-2">
            <button
              className={`flex items-center gap-1 text-[13px] font-medium transition-colors ${
                isMarketsActive
                  ? "text-chlorophyll"
                  : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-gray-600 hover:text-navy"
              }`}
            >
              {t("nav.markets")}
              <ChevronDown size={13} className="opacity-60 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className={`py-1 rounded-sm shadow-lg border text-left ${
                isTransparent 
                  ? "bg-navy/95 border-white/10 backdrop-blur-md text-white" 
                  : "bg-white border-stone text-navy"
              }`}>
                <Link 
                  href="/prices" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/prices")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.prices")}
                </Link>
                <Link 
                  href="/market-data" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/market-data")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.marketData")}
                </Link>
                <Link 
                  href="/insights" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/insights")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.insights")}
                </Link>
              </div>
            </div>
          </div>

          {/* Company Dropdown */}
          <div className="relative group py-2">
            <button
              className={`flex items-center gap-1 text-[13px] font-medium transition-colors ${
                isCompanyActive
                  ? "text-chlorophyll"
                  : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-gray-600 hover:text-navy"
              }`}
            >
              {t("nav.company")}
              <ChevronDown size={13} className="opacity-60 group-hover:rotate-180 transition-transform duration-200" />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className={`py-1 rounded-sm shadow-lg border text-left ${
                isTransparent 
                  ? "bg-navy/95 border-white/10 backdrop-blur-md text-white" 
                  : "bg-white border-stone text-navy"
              }`}>
                <Link 
                  href="/about" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/about")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.about")}
                </Link>
                <Link 
                  href="/gallery" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/gallery")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.gallery")}
                </Link>
                <Link 
                  href="/careers" 
                  className={`block px-4 py-2.5 text-xs transition-colors ${
                    checkActive("/careers")
                      ? "text-chlorophyll font-semibold"
                      : isTransparent
                        ? "text-white/70 hover:text-white hover:bg-white/5"
                        : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t("nav.careers")}
                </Link>
              </div>
            </div>
          </div>

          {/* Investors Direct Link */}
          <Link
            href="/investors"
            className={`text-[13px] font-medium transition-colors py-2 ${
              isInvestorsActive
                ? "text-chlorophyll"
                : isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-gray-600 hover:text-navy"
            }`}
          >
            {t("nav.investors")}
          </Link>

          {/* Contact Direct Link */}
          <a
            href="/#contact"
            className={`text-[13px] font-medium transition-colors py-2 ${
              location === "/#contact"
                ? "text-chlorophyll"
                : isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-gray-600 hover:text-navy"
            }`}
          >
            {t("nav.contact")}
          </a>

          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1.5 text-[13px] font-medium transition-colors ${
                isTransparent ? "text-white/80 hover:text-white" : "text-gray-600 hover:text-navy"
              }`}
            >
              <Globe size={14} />
              <span>{LANGUAGES.find(l => l.code === language)?.flag}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-gray-100 shadow-lg py-1 min-w-[140px] z-50">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as Language);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors ${
                      language === lang.code ? "text-chlorophyll font-medium" : "text-gray-700"
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.nativeName}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link href="/app">
            <Button className="bg-copper text-white font-medium text-[13px] px-5 py-2 hover:bg-copper/90 rounded-sm">
              Client Portal
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden ${isTransparent ? "text-white" : "text-navy"}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 pb-6 shadow-lg overflow-y-auto max-h-[85vh]">
          {mobileLinks.map((l) => {
            const isActive = location === l.href || (l.href !== "/" && location.startsWith(l.href.split("#")[0]) && l.href.split("#")[0] !== "/");
            const isAnchor = l.href.includes("#");

            if (isAnchor) {
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block px-6 py-3 text-sm transition-colors ${
                    isActive
                      ? "text-chlorophyll bg-gray-50"
                      : "text-gray-600 hover:text-navy hover:bg-gray-50"
                  }`}
                >
                  {t(l.key)}
                </a>
              );
            }

            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block px-6 py-3 text-sm transition-colors ${
                  isActive
                    ? "text-chlorophyll bg-gray-50"
                    : "text-gray-600 hover:text-navy hover:bg-gray-50"
                }`}
              >
                {t(l.key)}
              </Link>
            );
          })}
          
          <div className="px-6 pt-3 space-y-2">
            {/* Mobile language switcher */}
            <div className="border-t border-gray-100 pt-3 mt-2">
              <p className="text-xs text-gray-400 mb-2">{t("common.language")}</p>
              <div className="flex gap-2 flex-wrap">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as Language);
                      setOpen(false);
                    }}
                    className={`px-3 py-1.5 text-xs border transition-colors ${
                      language === lang.code
                        ? "border-chlorophyll text-chlorophyll bg-chlorophyll/5"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {lang.flag} {lang.nativeName}
                  </button>
                ))}
              </div>
            </div>
            <Link href="/app" onClick={() => setOpen(false)}>
              <Button className="w-full bg-copper text-white font-medium rounded-sm mt-2">
                Client Portal
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
