import type { Locale } from "@/i18n/routing";

/** Maqola ichidagi blok turlari */
export type BlogBlock =
  | { k: "h2"; text: string }
  // `p` matnida `[matn](/ichki-yo'l)` ko'rinishidagi kontekstli ichki havola bo'lishi mumkin
  | { k: "p"; text: string }
  | { k: "list"; ordered?: boolean; items: { t: string; d?: string }[] }
  | { k: "img"; src: string; alt: string; caption?: string }
  | { k: "quote"; text: string }
  // Ekspert izohi ("Amaliyotdan") — sarlavhali ajratilgan blok
  | { k: "note"; label: string; text: string }
  // Savol-javob — FAQPage schema ham shu blokdan yig'iladi
  | { k: "faq"; items: { q: string; a: string }[] }
  | { k: "stats"; items: { v: string; l: string }[] }
  // Kontent ichidan xizmat/sahifalarga o'tish — ichki bog'lanish uchun
  | { k: "links"; h: string; items: { label: string; href: string }[] };

export interface BlogLocaleContent {
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  coverAlt: string;
  /** Muqovadan keyingi kirish paragrafi */
  lead: string;
  blocks: BlogBlock[];
  keywords: string[];
}

export interface BlogPost {
  /** Kanonik (uz) slug — ichki identifikator */
  slug: string;
  /**
   * Tilga xos manzillar. Eski saytdan ko'chirilgan maqolalarda ru/en slug'lar
   * tarjima qilingan — indekslangan manzillar o'zgarmasligi uchun saqlanadi.
   * Berilmasa `slug` barcha tillarda ishlatiladi.
   */
  slugs?: Record<Locale, string>;
  /** Mavzu kaliti — "o'xshash maqolalar" shu bo'yicha tanlanadi */
  topic?: string;
  /** Bog'liq xizmat kalitlari (lib/routes serviceRoutes) — maqola oxirida havola */
  services?: string[];
  /** ISO sana — barcha tillarda bir xil */
  date: string;
  /** Matn jiddiy qayta yozilgan sana (ISO) — dateModified va sitemap lastmod uchun */
  updated?: string;
  readingMinutes: number;
  /** Lokal yo'l (/assets/...) yoki to'liq tashqi URL */
  cover: string;
  content: Record<Locale, BlogLocaleContent>;
}
