export const ui = {
  skip: "Skip to main content",
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    main: "Main",
    mobile: "Mobile",
    open: "Open menu",
    close: "Close menu",
    israel: "Optivox Israel",
  },
  cta: {
    audit: "Get a free visibility audit",
    auditShort: "Free audit",
    services: "Explore the services",
  },
  footer: {
    tagline: "Websites, SEO, local SEO and AI search for businesses in Dubai and the UAE.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    rights: "All rights reserved.",
    whatsapp: "WhatsApp",
    israelNote: "Same company, Israel market",
    form: "Contact form",
    reach: "No Dubai office. The form and WhatsApp are how you reach us.",
  },
  floating: {
    label: "Quick contact",
    whatsapp: "Message us on WhatsApp",
  },
  common: {
    learnMore: "Learn more",
    faq: "Frequently asked questions",
    included: "What's included",
    how: "How it works",
    goodFit: "A good fit if",
    notFit: "Not the right fit if",
    related: "Related services",
    challenge: "The challenge",
    process: "The process",
    home: "Home",
  },
} as const;

export const uiAr = {
  skip: "تخطَّ إلى المحتوى",
  nav: {
    home: "الرئيسية",
    services: "الخدمات",
    about: "من نحن",
    contact: "تواصلوا معنا",
    main: "القائمة الرئيسية",
    mobile: "القائمة",
    open: "افتح القائمة",
    close: "أغلق القائمة",
    israel: "Optivox إسرائيل",
    blog: "المدونة",
  },
  cta: {
    audit: "فحص ظهور مجاني",
    auditShort: "فحص مجاني",
    services: "استعرضوا الخدمات",
  },
  footer: {
    tagline: "مواقع، وتحسين محركات البحث، وتحسين محلي، وبحث بالذكاء الاصطناعي للأنشطة في دبي والإمارات.",
    services: "الخدمات",
    company: "الشركة",
    contact: "التواصل",
    rights: "جميع الحقوق محفوظة.",
    whatsapp: "واتساب",
    israelNote: "الشركة نفسها، لسوق إسرائيل",
    form: "نموذج التواصل",
    reach: "لا مكتب في دبي. النموذج وواتساب هما طريق الوصول إلينا.",
  },
  floating: {
    label: "تواصل سريع",
    whatsapp: "راسلونا على واتساب",
  },
  common: {
    learnMore: "اعرفوا المزيد",
    faq: "أسئلة شائعة",
    included: "ما يشمله العمل",
    how: "كيف يتم",
    goodFit: "يناسبكم إذا",
    notFit: "لا يناسبكم إذا",
    related: "خدمات ذات صلة",
    challenge: "التحدي",
    process: "الخطوات",
    home: "الرئيسية",
  },
} as const;

export function useUi(lang: "en" | "ar") {
  return lang === "ar" ? uiAr : ui;
}
