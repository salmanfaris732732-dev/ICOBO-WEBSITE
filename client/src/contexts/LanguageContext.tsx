import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "ar" | "hi" | "zh";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LANGUAGES: { code: Language; name: string; nativeName: string; flag: string }[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇦🇪" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳" },
];

// Translation dictionaries
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.about": "About",
    "nav.products": "Products & Services",
    "nav.platform": "Platform",
    "nav.investors": "Investors",
    "nav.insights": "Insights",
    "nav.prices": "LME Prices",
    "nav.marketData": "Market Data",
    "nav.careers": "Careers",
    "nav.gallery": "Gallery",
    "nav.contact": "Contact",
    "nav.getInTouch": "Get in Touch",
    "nav.solutions": "Solutions",
    "nav.markets": "Markets",
    "nav.company": "Company",
    // Hero
    "hero.tagline": "Global Materials & Circular Supply",
    "hero.title1": "Powering the",
    "hero.title2": "Circular",
    "hero.title3": "Supply Chain",
    "hero.description": "Icobo Group is a global materials and circular supply company headquartered in JAFZA, Dubai, UAE. We procure and supply metals, recycled materials, chemicals, ores, ferro alloys, and industrial commodities to manufacturers and industries across 6 continents.",
    "hero.services": "Our Services",
    "hero.explorePlatform": "Explore Platform",
    // Stats
    "stats.countries": "Countries Supplied",
    "stats.circular": "Supply Company",
    "stats.hq": "Dubai, UAE HQ",
    "stats.continents": "Continents Covered",
    // About
    "about.tagline": "About Icobo Group",
    "about.title": "Transforming Raw Materials Into",
    "about.titleHighlight": "Sustainable Value",
    "about.globalNetwork": "Global Network",
    "about.qualityAssured": "Quality Assured",
    "about.logistics": "Logistics Excellence",
    "about.sustainability": "Sustainability First",
    // Why Icobo
    "why.tagline": "Why Icobo Group",
    "why.title": "Not Just a Trader —",
    "why.titleHighlight": "Your Global Supply Partner",
    "why.description": "What separates Icobo Group from traditional commodity traders? We are a full-spectrum materials supply company built for the circular economy.",
    // Products
    "products.title": "Products & Services",
    "products.subtitle": "Comprehensive range of metals, recycled materials, and industrial commodities",
    "products.requestQuote": "Request Quote",
    // Footer
    "footer.description": "Global materials and circular supply company headquartered in JAFZA, Dubai, UAE. Powering sustainable industry across 6 continents.",
    "footer.quickLinks": "Quick Links",
    "footer.divisions": "Divisions",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",
    "footer.newsletter": "Subscribe to Newsletter",
    "footer.emailPlaceholder": "Enter your email",
    "footer.subscribe": "Subscribe",
    // Common
    "common.learnMore": "Learn More",
    "common.viewAll": "View All",
    "common.readMore": "Read More",
    "common.submit": "Submit",
    "common.loading": "Loading...",
    "common.language": "Language",
  },
  ar: {
    // Navbar
    "nav.home": "الرئيسية",
    "nav.about": "عن الشركة",
    "nav.products": "المنتجات والخدمات",
    "nav.platform": "المنصة",
    "nav.investors": "المستثمرون",
    "nav.insights": "الرؤى",
    "nav.prices": "أسعار LME",
    "nav.marketData": "بيانات السوق",
    "nav.careers": "الوظائف",
    "nav.gallery": "المعرض",
    "nav.contact": "اتصل بنا",
    "nav.getInTouch": "تواصل معنا",
    "nav.solutions": "الحلول",
    "nav.markets": "الأسواق",
    "nav.company": "الشركة",
    // Hero
    "hero.tagline": "مواد عالمية وإمداد دائري",
    "hero.title1": "تشغيل",
    "hero.title2": "سلسلة التوريد",
    "hero.title3": "الدائرية",
    "hero.description": "مجموعة إيكوبو هي شركة عالمية للمواد والإمداد الدائري مقرها في جافزا، دبي، الإمارات. نقوم بشراء وتوريد المعادن والمواد المعاد تدويرها والكيماويات والخامات والسبائك الحديدية والسلع الصناعية للمصنعين والصناعات عبر 6 قارات.",
    "hero.services": "خدماتنا",
    "hero.explorePlatform": "استكشف المنصة",
    // Stats
    "stats.countries": "دولة مُوردة",
    "stats.circular": "شركة إمداد",
    "stats.hq": "دبي، الإمارات",
    "stats.continents": "قارات مغطاة",
    // About
    "about.tagline": "عن مجموعة إيكوبو",
    "about.title": "تحويل المواد الخام إلى",
    "about.titleHighlight": "قيمة مستدامة",
    "about.globalNetwork": "شبكة عالمية",
    "about.qualityAssured": "جودة مضمونة",
    "about.logistics": "تميز لوجستي",
    "about.sustainability": "الاستدامة أولاً",
    // Why Icobo
    "why.tagline": "لماذا مجموعة إيكوبو",
    "why.title": "ليس مجرد تاجر —",
    "why.titleHighlight": "شريكك العالمي في التوريد",
    "why.description": "ما يميز مجموعة إيكوبو عن تجار السلع التقليديين؟ نحن شركة إمداد مواد متكاملة مبنية للاقتصاد الدائري.",
    // Products
    "products.title": "المنتجات والخدمات",
    "products.subtitle": "مجموعة شاملة من المعادن والمواد المعاد تدويرها والسلع الصناعية",
    "products.requestQuote": "طلب عرض سعر",
    // Footer
    "footer.description": "شركة عالمية للمواد والإمداد الدائري مقرها في جافزا، دبي، الإمارات. تشغيل الصناعة المستدامة عبر 6 قارات.",
    "footer.quickLinks": "روابط سريعة",
    "footer.divisions": "الأقسام",
    "footer.contact": "اتصل بنا",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.newsletter": "اشترك في النشرة الإخبارية",
    "footer.emailPlaceholder": "أدخل بريدك الإلكتروني",
    "footer.subscribe": "اشترك",
    // Common
    "common.learnMore": "اعرف المزيد",
    "common.viewAll": "عرض الكل",
    "common.readMore": "اقرأ المزيد",
    "common.submit": "إرسال",
    "common.loading": "جاري التحميل...",
    "common.language": "اللغة",
  },
  hi: {
    // Navbar
    "nav.home": "होम",
    "nav.about": "हमारे बारे में",
    "nav.products": "उत्पाद और सेवाएं",
    "nav.platform": "प्लेटफ़ॉर्म",
    "nav.investors": "निवेशक",
    "nav.insights": "अंतर्दृष्टि",
    "nav.prices": "एलएमई कीमतें",
    "nav.marketData": "बाजार डेटा",
    "nav.careers": "करियर",
    "nav.gallery": "गैलरी",
    "nav.contact": "संपर्क",
    "nav.getInTouch": "संपर्क करें",
    "nav.solutions": "समाधान",
    "nav.markets": "बाजार",
    "nav.company": "कंपनी",
    // Hero
    "hero.tagline": "वैश्विक सामग्री और सर्कुलर आपूर्ति",
    "hero.title1": "सर्कुलर",
    "hero.title2": "आपूर्ति श्रृंखला",
    "hero.title3": "को शक्ति देना",
    "hero.description": "इकोबो ग्रुप जाफ्ज़ा, दुबई, यूएई में मुख्यालय वाली एक वैश्विक सामग्री और सर्कुलर आपूर्ति कंपनी है। हम 6 महाद्वीपों में निर्माताओं और उद्योगों को धातु, पुनर्चक्रित सामग्री, रसायन, अयस्क, फेरो मिश्र धातु और औद्योगिक वस्तुओं की खरीद और आपूर्ति करते हैं।",
    "hero.services": "हमारी सेवाएं",
    "hero.explorePlatform": "प्लेटफ़ॉर्म देखें",
    // Stats
    "stats.countries": "देशों में आपूर्ति",
    "stats.circular": "आपूर्ति कंपनी",
    "stats.hq": "दुबई, यूएई मुख्यालय",
    "stats.continents": "महाद्वीप कवर",
    // About
    "about.tagline": "इकोबो ग्रुप के बारे में",
    "about.title": "कच्चे माल को बदलना",
    "about.titleHighlight": "सतत मूल्य में",
    "about.globalNetwork": "वैश्विक नेटवर्क",
    "about.qualityAssured": "गुणवत्ता सुनिश्चित",
    "about.logistics": "लॉजिस्टिक्स उत्कृष्टता",
    "about.sustainability": "स्थिरता पहले",
    // Why Icobo
    "why.tagline": "इकोबो ग्रुप क्यों",
    "why.title": "सिर्फ एक व्यापारी नहीं —",
    "why.titleHighlight": "आपका वैश्विक आपूर्ति भागीदार",
    "why.description": "इकोबो ग्रुप को पारंपरिक कमोडिटी व्यापारियों से क्या अलग करता है? हम सर्कुलर अर्थव्यवस्था के लिए बनी एक पूर्ण-स्पेक्ट्रम सामग्री आपूर्ति कंपनी हैं।",
    // Products
    "products.title": "उत्पाद और सेवाएं",
    "products.subtitle": "धातुओं, पुनर्चक्रित सामग्रियों और औद्योगिक वस्तुओं की व्यापक श्रृंखला",
    "products.requestQuote": "कोटेशन अनुरोध",
    // Footer
    "footer.description": "जाफ्ज़ा, दुबई, यूएई में मुख्यालय वाली वैश्विक सामग्री और सर्कुलर आपूर्ति कंपनी। 6 महाद्वीपों में सतत उद्योग को शक्ति देना।",
    "footer.quickLinks": "त्वरित लिंक",
    "footer.divisions": "प्रभाग",
    "footer.contact": "संपर्क",
    "footer.rights": "सर्वाधिकार सुरक्षित।",
    "footer.newsletter": "न्यूज़लेटर सदस्यता",
    "footer.emailPlaceholder": "अपना ईमेल दर्ज करें",
    "footer.subscribe": "सदस्यता लें",
    // Common
    "common.learnMore": "और जानें",
    "common.viewAll": "सभी देखें",
    "common.readMore": "और पढ़ें",
    "common.submit": "जमा करें",
    "common.loading": "लोड हो रहा है...",
    "common.language": "भाषा",
  },
  zh: {
    // Navbar
    "nav.home": "首页",
    "nav.about": "关于我们",
    "nav.products": "产品与服务",
    "nav.platform": "平台",
    "nav.investors": "投资者",
    "nav.insights": "行业洞察",
    "nav.prices": "LME 价格",
    "nav.marketData": "市场数据",
    "nav.careers": "招聘",
    "nav.gallery": "画廊",
    "nav.contact": "联系我们",
    "nav.getInTouch": "联系我们",
    "nav.solutions": "解决方案",
    "nav.markets": "市场",
    "nav.company": "公司",
    // Hero
    "hero.tagline": "全球材料与循环供应",
    "hero.title1": "驱动",
    "hero.title2": "循环",
    "hero.title3": "供应链",
    "hero.description": "Icobo集团是一家总部位于阿联酋迪拜JAFZA的全球材料和循环供应公司。我们为6大洲的制造商和工业企业采购和供应金属、回收材料、化学品、矿石、铁合金和工业商品。",
    "hero.services": "我们的服务",
    "hero.explorePlatform": "探索平台",
    // Stats
    "stats.countries": "供应国家",
    "stats.circular": "循环供应公司",
    "stats.hq": "迪拜总部",
    "stats.continents": "覆盖大洲",
    // About
    "about.tagline": "关于Icobo集团",
    "about.title": "将原材料转化为",
    "about.titleHighlight": "可持续价值",
    "about.globalNetwork": "全球网络",
    "about.qualityAssured": "质量保证",
    "about.logistics": "物流卓越",
    "about.sustainability": "可持续优先",
    // Why Icobo
    "why.tagline": "为什么选择Icobo集团",
    "why.title": "不仅仅是贸易商 —",
    "why.titleHighlight": "您的全球供应合作伙伴",
    "why.description": "是什么让Icobo集团与传统大宗商品贸易商不同？我们是为循环经济而建的全方位材料供应公司。",
    // Products
    "products.title": "产品与服务",
    "products.subtitle": "金属、回收材料和工业商品的全面范围",
    "products.requestQuote": "请求报价",
    // Footer
    "footer.description": "总部位于阿联酋迪拜JAFZA的全球材料和循环供应公司。为6大洲的可持续工业提供动力。",
    "footer.quickLinks": "快速链接",
    "footer.divisions": "事业部",
    "footer.contact": "联系方式",
    "footer.rights": "版权所有。",
    "footer.newsletter": "订阅新闻通讯",
    "footer.emailPlaceholder": "输入您的邮箱",
    "footer.subscribe": "订阅",
    // Common
    "common.learnMore": "了解更多",
    "common.viewAll": "查看全部",
    "common.readMore": "阅读更多",
    "common.submit": "提交",
    "common.loading": "加载中...",
    "common.language": "语言",
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("icobo-language");
    return (saved as Language) || "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("icobo-language", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
