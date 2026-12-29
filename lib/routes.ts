import type { Locale } from "@/i18n/routing";

/**
 * Eski saytdagi (production) service slug'lari — URL strukturasi
 * SEO tarixini saqlash uchun aynan shu ko'rinishda qoladi.
 * Manba: innobek_official/utils/pathMapping.js
 */
export const serviceRoutes: Record<string, Record<Locale, string>> = {
  "lending-saytlar": { uz: "lending-saytlar", ru: "lending-sayty", en: "landing-websites" },
  "internet-dukonlar": { uz: "internet-dukonlar", ru: "internet-magazini", en: "e-commerce" },
  "telegram-botlar": { uz: "telegram-botlar", ru: "telegram-boty", en: "telegram-bots" },
  "mobile-ilovlar": { uz: "mobile-ilovlar", ru: "mobilnye-prilojenie", en: "mobile-apps" },
  "korporativ-saytlar": { uz: "korporativ-saytlar", ru: "korporativnye-sayty", en: "corporate-websites" },
  "startap-saytlar": { uz: "startap-saytlar", ru: "sayty-dlya-startapov", en: "startup-websites" },
  "seo-xizmatlar": { uz: "seo-xizmatlar", ru: "seo-uslugi", en: "seo-services" },
  "vizitka-saytlar": { uz: "vizitka-saytlar", ru: "sayt-vizitka", en: "business-card-websites" },
  "crm-tizimlar": { uz: "crm-tizimlar", ru: "crm-sistemy", en: "crm-development" },
  "erp-tizimlar": { uz: "erp-tizimlar", ru: "erp-sistemy", en: "erp-development" },
  "veb-ilovalar": { uz: "veb-ilovalar", ru: "veb-prilojeniya", en: "web-applications" },
  "ai-chatbotlar": { uz: "ai-chatbotlar", ru: "ai-chat-boty", en: "ai-chatbots" },
  "ux-ui-dizayn": { uz: "ux-ui-dizayn", ru: "ux-ui-dizayn", en: "ux-ui-design" },
  "sayt-redizayn": { uz: "sayt-redizayn", ru: "redizayn-sayta", en: "website-redesign" },
  "sayt-texnik-xizmat": { uz: "sayt-texnik-xizmat", ru: "podderjka-saytov", en: "website-maintenance" },
  "kontekst-reklama": { uz: "kontekst-reklama", ru: "kontekstnaya-reklama", en: "google-ads" },
  "it-autsorsing": { uz: "it-autsorsing", ru: "it-autsorsing", en: "it-outsourcing" },
  "sayt-yaratish": { uz: "sayt-yaratish", ru: "sozdanie-saytov", en: "web-development" },
  "sayt-buyurtma": { uz: "sayt-buyurtma", ru: "zakazat-sayt", en: "order-website" },
  "dasturiy-taminot": { uz: "dasturiy-taminot", ru: "razrabotka-po", en: "software-development" },
  "biznes-avtomatlashtirish": { uz: "biznes-avtomatlashtirish", ru: "avtomatizaciya-biznesa", en: "business-automation" },
  "it-konsalting": { uz: "it-konsalting", ru: "it-konsalting", en: "it-consulting" },
};

/**
 * Qurilgan xizmat sahifalari — sitemap, llms.txt va schema uchun yagona manba.
 * Yangi xizmat sahifasi qo'shilganda kalitini shu ro'yxatga (va lib/catalog.ts'ga) qo'shing.
 */
export const BUILT_SERVICES = [
  "sayt-yaratish",
  "lending-saytlar",
  "vizitka-saytlar",
  "korporativ-saytlar",
  "internet-dukonlar",
  "startap-saytlar",
  "crm-tizimlar",
  "erp-tizimlar",
  "biznes-avtomatlashtirish",
  "dasturiy-taminot",
  "veb-ilovalar",
  "it-autsorsing",
  "ai-chatbotlar",
  "telegram-botlar",
  "mobile-ilovlar",
  "ux-ui-dizayn",
  "seo-xizmatlar",
  "kontekst-reklama",
  "sayt-texnik-xizmat",
  "it-konsalting",
  "sayt-buyurtma",
] as const;
export type BuiltServiceKey = (typeof BUILT_SERVICES)[number];

export const categoryRoutes: Record<string, Record<Locale, string>> = {
  xizmatlar: { uz: "xizmatlar", ru: "uslugi", en: "services" },
  sohalar: { uz: "sohalar", ru: "otrasli", en: "industries" },
};

/** Soha sahifalari — /{locale}/{sohalar|otrasli|industries}/{slug} */
export const industryRoutes: Record<string, Record<Locale, string>> = {
  restoranlar: { uz: "restoranlar", ru: "restorany", en: "restaurants" },
  klinikalar: { uz: "klinikalar", ru: "kliniki", en: "clinics" },
  "ishlab-chiqarish": { uz: "ishlab-chiqarish", ru: "proizvodstvo", en: "manufacturing" },
  savdo: { uz: "savdo", ru: "torgovlya", en: "retail" },
  talim: { uz: "talim", ru: "obrazovanie", en: "education" },
  logistika: { uz: "logistika", ru: "logistika", en: "logistics" },
  qurilish: { uz: "qurilish", ru: "stroitelstvo", en: "construction" },
  moliya: { uz: "moliya", ru: "finansy", en: "finance" },
  "kochmas-mulk": { uz: "kochmas-mulk", ru: "nedvizhimost", en: "real-estate" },
};

/** Qurilgan soha sahifalari — sitemap va llms.txt uchun yagona manba */
export const BUILT_INDUSTRIES = [
  "restoranlar",
  "klinikalar",
  "ishlab-chiqarish",
  "savdo",
  "talim",
  "logistika",
  "qurilish",
  "moliya",
  "kochmas-mulk",
] as const;
export type BuiltIndustryKey = (typeof BUILT_INDUSTRIES)[number];

export function industryPath(locale: Locale, key: keyof typeof industryRoutes): string {
  const category = categoryRoutes.sohalar[locale];
  const slug = industryRoutes[key]?.[locale] ?? key;
  return `/${locale}/${category}/${slug}`;
}

/** /{locale}/{xizmatlar|uslugi|services}/{slug} */
export function servicePath(locale: Locale, key: keyof typeof serviceRoutes): string {
  const category = categoryRoutes.xizmatlar[locale];
  const slug = serviceRoutes[key]?.[locale] ?? key;
  return `/${locale}/${category}/${slug}`;
}

/** Barcha loyihalar sahifasi (sahifaning o'zi keyinroq quriladi) */
export const projectsRoutes: Record<Locale, string> = {
  uz: "loyihalar",
  ru: "proekty",
  en: "projects",
};

export function projectsPath(locale: Locale): string {
  return `/${locale}/${projectsRoutes[locale]}`;
}

export function servicesHubPath(locale: Locale): string {
  return `/${locale}/${categoryRoutes.xizmatlar[locale]}`;
}

/** Narxlar sahifasi — lokalizatsiyalangan slug */
export const pricingRoutes: Record<Locale, string> = {
  uz: "narxlar",
  ru: "tseny",
  en: "pricing",
};

export function pricingPath(locale: Locale): string {
  return `/${locale}/${pricingRoutes[locale]}`;
}

/** Kompaniya sahifalari — About va Aloqa */
export const aboutRoutes: Record<Locale, string> = {
  uz: "biz-haqimizda",
  ru: "o-kompanii",
  en: "about",
};
export const contactRoutes: Record<Locale, string> = {
  uz: "aloqa",
  ru: "kontakty",
  en: "contact",
};
/** Ofis sahifasi — /{locale}/{aloqa|kontakty|contact}/{ofis-slug} (slug hamma tilda bir xil) */
export function officePath(locale: Locale, slug: string): string {
  return `/${locale}/${contactRoutes[locale]}/${slug}`;
}
export function aboutPath(locale: Locale): string {
  return `/${locale}/${aboutRoutes[locale]}`;
}
export function contactPath(locale: Locale): string {
  return `/${locale}/${contactRoutes[locale]}`;
}

/** Blog — manzil segmenti barcha tillarda bir xil (/uz/blog, /ru/blog, /en/blog) */
export function blogPath(locale: Locale): string {
  return `/${locale}/blog`;
}

export function blogPostPath(locale: Locale, slug: string): string {
  return `/${locale}/blog/${slug}`;
}

/**
 * Huquqiy sahifalar. Manzil segmenti barcha tillarda bir xil —
 * footer'dagi havolalar (/uz/privacy, /ru/privacy, ...) shu ko'rinishda.
 */
export const LEGAL_KEYS = ["privacy", "terms", "cookies"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export function legalPath(locale: Locale, key: LegalKey): string {
  return `/${locale}/${key}`;
}

/**
 * Til almashtirilganda manzilni ham tarjima qiladi.
 *
 * Har bir lokalizatsiya qilingan segment ("xizmatlar" / "uslugi" / "services",
 * "lending-saytlar" / "lending-sayty" / "landing-websites", ...) jadvallardan
 * teskari izlanadi va nishon tilidagi variantiga almashtiriladi. Aks holda
 * /uz/xizmatlar/lending-saytlar → /ru/xizmatlar/lending-saytlar bo'lib 404 beradi.
 *
 * Jadvalda yo'q segment o'z holicha qoldiriladi — hali tarjima qilinmagan
 * manzillar (/uz/about kabi) ishlashda davom etsin.
 */
type SegmentTable = Record<string, Record<Locale, string>>;

const SEGMENT_TABLES: SegmentTable[] = [
  categoryRoutes,
  serviceRoutes,
  industryRoutes,
  { projects: projectsRoutes, pricing: pricingRoutes, about: aboutRoutes, contact: contactRoutes },
];

const SEGMENT_INDEX = new Map<string, { table: SegmentTable; key: string }>();
for (const table of SEGMENT_TABLES) {
  for (const key of Object.keys(table)) {
    for (const value of Object.values(table[key])) {
      if (!SEGMENT_INDEX.has(value)) SEGMENT_INDEX.set(value, { table, key });
    }
  }
}

export function localizePath(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(uz|ru|en)(?=\/|$)/, "");
  const segments = rest.split("/").filter(Boolean);
  if (segments.length === 0) return `/${target}`;

  const translated = segments.map((segment) => {
    const hit = SEGMENT_INDEX.get(segment);
    return hit ? hit.table[hit.key][target] : segment;
  });
  return `/${target}/${translated.join("/")}`;
}
