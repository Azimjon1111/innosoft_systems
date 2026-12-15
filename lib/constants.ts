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
  /** Qisqa tarjimai hol — «Biz haqimizda» sahifasi; birinchi band Person.description ga ham tushadi */
  bio: {
    uz: [
      "Innosoft Systems rahbari. Jamoa bilan so'nggi 3 yilda 200 dan ortiq loyihani yakunlagan, dasturlash sohasida 6 yildan beri ishlaydi.",
      "Toshkent moliya institutining inkubatsiya va akseleratsiya bo'limida dasturchi va team lead sifatida ishlagan, Dizipro STS kompaniyasida internet-do'kon qurish bo'yicha team lead bo'lgan. Jamoasi energetika, farmatsevtika, sanoat, tibbiyot va xalqaro kompaniyalar bilan ishlagan.",
    ],
    ru: [
      "Руководитель Innosoft Systems. За последние 3 года вместе с командой завершил более 200 проектов, в разработке — 6 лет.",
      "Работал разработчиком и тимлидом в отделе инкубации и акселерации Ташкентского финансового института, а в Dizipro STS был тимлидом по созданию интернет-магазина. Его команда работала с компаниями из сфер энергетики, фармацевтики, промышленности, медицины, а также с международными компаниями.",
    ],
    en: [
      "Head of Innosoft Systems. Over the last 3 years he has delivered more than 200 projects with his team, and he has worked in software development for 6 years.",
      "He worked as a developer and team lead in the incubation and acceleration department of the Tashkent Financial Institute, and was team lead for building an online store at Dizipro STS. His team has worked with companies in energy, pharmaceuticals, industry and healthcare, as well as international companies.",
    ],
  },
  stats: {
    uz: [
      { v: "200+", l: "yakunlangan loyiha" },
      { v: "6 yil", l: "dasturlash sohasida" },
      { v: "100+", l: "doimiy mijozlar" },
      { v: "700K+", l: "mahsulotlar foydalanuvchilari" },
    ],
    ru: [
      { v: "200+", l: "завершённых проектов" },
      { v: "6 лет", l: "в разработке" },
      { v: "100+", l: "постоянных клиентов" },
      { v: "700K+", l: "пользователей продуктов" },
    ],
    en: [
      { v: "200+", l: "projects delivered" },
      { v: "6 years", l: "in software development" },
      { v: "100+", l: "regular clients" },
      { v: "700K+", l: "users of the products" },
    ],
  },
} as const;

/**
 * Xarita kartochkalari — footer'dagi bejlar va schema.sameAs shu yerdan olinadi.
 * Reyting va sharh soni qo'lda yoziladi (2026-12-12 holati): vaqti-vaqti bilan
 * yangilab turing. 2GIS'da hali reyting yo'q — rating berilmasa badge faqat havola ko'rsatadi.
 */
export const MAP_LISTINGS = {
  google: { href: "https://maps.app.goo.gl/ChX199cr3tXeJJcQ8", rating: 5.0, count: 9 },
  yandex: { href: "https://yandex.uz/maps/org/innosoft_systems/151018063668/", rating: 4.5, count: 6 },
  twogis: { href: "https://2gis.uz/tashkent/firm/70000001110398765" },
} as const;

/** Google'da sharh qoldirish uchun qisqa havola (Business Profile → «Запросить отзывы») */
export const GOOGLE_REVIEW_URL = "https://g.page/r/Cf-LMYjqiIu0EBM/review";

type L3 = { uz: string; ru: string; en: string };

export interface Office {
  id: string;
  /** Ofis sahifasi manzili: /{locale}/{aloqa|kontakty|contact}/{slug} — hamma tilda bir xil */
  slug: string;
  name: L3;
  /** Google Maps embed uchun so'rov (koordinata yoki manzil) */
  embedQuery: string;
  /** Sahifada ko'rinadigan to'liq manzil (shahar bilan) */
  address: L3;
  /** schema.org PostalAddress.streetAddress — ingliz tilida, shahar/mamlakatsiz */
  streetAddress: string;
  postalCode?: string;
  /** Faqat aniq koordinatasi tasdiqlangan ofis uchun */
  geo?: { latitude: number; longitude: number };
  /** Google Maps havolasi («Xaritada ochish») */
  mapHref: string;
}

/**
 * Kompaniya ofislari — yagona manba (kontakt sahifa, footer, schema, llms.txt, huquqiy sahifalar).
 * Telefon, ish vaqti va email hamma ofis uchun bir xil (CONTACT). Birinchi ofis — asosiy (CONTACT.address).
 */
export const OFFICES: readonly Office[] = [
  {
    id: "u-enter",
    slug: "u-enter",
    embedQuery: "41.3057459,69.2813832",
    name: {
      uz: "U-ENTER innovatsion markazi",
      ru: "Инновационный центр U-ENTER",
      en: "U-ENTER Innovation Center",
    },
    address: {
      uz: "U-ENTER innovatsion markazi, Shahrisabz ko'chasi, 25, Mirobod tumani, Toshkent",
      ru: "Инновационный центр U-ENTER, улица Шахрисабз, 25, Мирабадский район, Ташкент",
      en: "U-ENTER Innovation Center, 25 Shakhrisabz Street, Mirabad District, Tashkent",
    },
    streetAddress: "U-ENTER Innovation Center, 25 Shakhrisabz Street, Mirabad District",
    postalCode: "700093",
    // Asosiy ofis koordinatasi (Organization.geo va Google Maps embed bilan bir xil)
    geo: { latitude: 41.3057459, longitude: 69.2813832 },
    mapHref: MAP_LISTINGS.google.href,
  },
  {
    id: "chilonzor",
    slug: "chilonzor",
    embedQuery: "Chilanzar Residential Area, Block 23, 39, Uchtepa District, Tashkent",
    name: {
      uz: "Chilonzor ofisi",
      ru: "Офис в Чиланзаре",
      en: "Chilanzar Office",
    },
    address: {
      uz: "Uchtepa tumani, Chilonzor massivi, 23-kvartal, 39, Toshkent",
      ru: "Учтепинский район, массив Чиланзар, 23-й квартал, 39, Ташкент",
      en: "Uchtepa District, Chilanzar Residential Area, Block 23, 39, Tashkent",
    },
    streetAddress: "39, Block 23, Chilanzar Residential Area, Uchtepa District",
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Chilanzar Residential Area, Block 23, 39, Uchtepa District, Tashkent"),
  },
  {
    id: "qashqar",
    slug: "yunusobod",
    embedQuery: "41.319319,69.279934",
    name: {
      uz: "Yunusobod ofisi",
      ru: "Офис в Юнусабаде",
      en: "Yunusabad Office",
    },
    address: {
      uz: "Qashqar massivi, 5A, Yunusobod tumani, Toshkent",
      ru: "Массив Кашгар, 5А, Юнусабадский район, Ташкент",
      en: "Kashgar Residential Area, 5A, Yunusabad District, Tashkent",
    },
    streetAddress: "5A, Kashgar Residential Area, Yunusabad District",
    geo: { latitude: 41.319319, longitude: 69.279934 },
    mapHref: "https://www.google.com/maps/search/?api=1&query=41.319319,69.279934",
  },
];

/** NAP — butun sayt va schema bo'ylab bir xil bo'lishi shart */
export const CONTACT = {
  phoneDisplay: "+998 91 055 55 11",
  phoneHref: "tel:+998910555511",
  email: "info@innosoft-systems.uz",
  emailHref: "mailto:info@innosoft-systems.uz",
  telegram: "https://t.me/azimjon_bekmurodov",
  instagram: "https://instagram.com/innosoft_systems",
  linkedin: "https://linkedin.com/company/innosoft-systems",
  /** Asosiy ofis (OFFICES[0]) — orqaga moslik uchun; barcha ofislar uchun OFFICES'dan foydalaning */
  address: {
    uz: `${OFFICES[0].address.uz} ${OFFICES[0].postalCode}`,
    ru: `${OFFICES[0].address.ru} ${OFFICES[0].postalCode}`,
    en: `${OFFICES[0].address.en} ${OFFICES[0].postalCode}`,
  },
} as const;
