export const SITE_URL = "https://innosoft-systems.uz";

/** Lokal yo'lni to'liq URL'ga aylantiradi; tashqi (http...) manzilga tegmaydi */
export function absUrl(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${SITE_URL}${src}`;
}
export const API_URL = "https://admin.innosoft-systems.uz";

/** Default OG banner — o'z rasmi yo'q sahifalar uchun (1200×630) */
export const OG_IMAGE = {
  url: "/assets/img/og-default.png",
  width: 1200,
  height: 630,
  alt: "Innosoft Systems — biznes o'sishi uchun dasturiy ta'minot",
} as const;

/** OpenGraph locale formati — "uz" emas, "uz_UZ" bo'lishi shart */
export const OG_LOCALE = {
  uz: "uz_UZ",
  ru: "ru_RU",
  en: "en_US",
} as const;

/**
 * Kompaniya ish boshlagan yil — «Biz haqimizda» sahifasidagi yo'l xaritasining
 * birinchi yili (content/company.ts → timeline) bilan bir xil bo'lishi shart.
 * Schema'dagi foundingDate va llms.txt shu qiymatdan olinadi.
 */
export const FOUNDING_YEAR = "2021";

/**
 * Asoschi — «Biz haqimizda» sahifasi, Organization.founder va maqolalar muallifi
 * (BlogPosting.author) schema'si shu bir joydan olinadi.
 */
export const FOUNDER = {
  name: "Azimjon Bekmuratov",
  givenName: "Azimjon",
  familyName: "Bekmuratov",
  image: "/assets/img/team/azimjon-bekmuratov.webp",
  jobTitle: {
    uz: "CEO va asoschi",
    ru: "CEO и основатель",
    en: "CEO & Founder",
  },
} as const;

/** NAP — butun sayt va schema bo'ylab bir xil bo'lishi shart */
export const CONTACT = {
  phoneDisplay: "+998 91 055 55 11",
  phoneHref: "tel:+998910555511",
  email: "azimjon.nodir@gmail.com",
  emailHref: "mailto:azimjon.nodir@gmail.com",
  telegram: "https://t.me/azimjon_bekmurodov",
  instagram: "https://instagram.com/innosoft_systems",
  linkedin: "https://linkedin.com/company/innosoft-systems",
  address: {
    uz: "U-ENTER innovatsion markazi, Shahrisabz ko'chasi, Toshkent 700093",
    ru: "Инновационный центр U-ENTER, улица Шахрисабз, Ташкент 700093",
    en: "U-ENTER Innovation Center, Shakhrisabz Street, Tashkent 700093",
  },
} as const;
