export const SITE_URL = "https://innosoft-systems.uz";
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

/** NAP — butun sayt va schema bo'ylab bir xil bo'lishi shart */
export const CONTACT = {
  phoneDisplay: "+998 91 055 55 11",
  phoneHref: "tel:+998910555511",
  email: "info@innosoft-systems.uz",
  emailHref: "mailto:info@innosoft-systems.uz",
  telegram: "https://t.me/azimjon_bekmurodov",
  instagram: "https://instagram.com/innosoft_systems",
  linkedin: "https://linkedin.com/company/innosoft-systems",
  address: {
    uz: "U-ENTER innovatsion markazi, Shahrisabz ko'chasi, Toshkent 700093",
    ru: "Инновационный центр U-ENTER, улица Шахрисабз, Ташкент 700093",
    en: "U-ENTER Innovation Center, Shakhrisabz Street, Tashkent 700093",
  },
} as const;
