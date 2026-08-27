import type { Locale } from "@/i18n/routing";

/** Maqola ichidagi blok turlari */
export type BlogBlock =
  | { k: "h2"; text: string }
  | { k: "p"; text: string }
  | { k: "list"; items: { t: string; d?: string }[] }
  | { k: "img"; src: string; alt: string; caption?: string }
  | { k: "quote"; text: string }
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
  slug: string;
  /** ISO sana — barcha tillarda bir xil */
  date: string;
  readingMinutes: number;
  cover: string;
  content: Record<Locale, BlogLocaleContent>;
}
