import type { Locale } from "@/i18n/routing";
import type { BlogPost } from "./types";
import { UMEHMON_POST } from "./umehmon";
import { TOP5_HOTEL_PMS_POST } from "./top5-hotel-pms";
import { CLEANZA_POST } from "./cleanza";
import { KLINIKA_POST } from "./klinika";
import { QURILISH_POST } from "./qurilish";
import { INTERNET_MAGAZIN_POST } from "./internet-magazin";
import { VEB_SAYT_POST } from "./veb-sayt";
import { LEGACY_POSTS } from "./legacy";
import aiKursJson from "./ai-kurs.json";

const AI_KURS_POST = aiKursJson as unknown as BlogPost;

/**
 * Statik blog — API'siz. Yangi maqola qo'shish uchun content/blog/ ichida
 * fayl yarating va shu ro'yxatga qo'shing. Ro'yxat sana bo'yicha o'zi
 * tartiblanadi (eng yangisi birinchi); bir xil sanada bu yerdagi tartib saqlanadi.
 * legacy/ — eski saytdan ko'chirilgan 141 maqola (har biri alohida JSON).
 */
export const BLOG_POSTS: BlogPost[] = [
  UMEHMON_POST,
  TOP5_HOTEL_PMS_POST,
  CLEANZA_POST,
  KLINIKA_POST,
  QURILISH_POST,
  INTERNET_MAGAZIN_POST,
  VEB_SAYT_POST,
  AI_KURS_POST,
  ...LEGACY_POSTS,
]
  .map((post, i) => ({ post, i }))
  .sort((a, b) => b.post.date.localeCompare(a.post.date) || a.i - b.i)
  .map(({ post }) => post);

/** Maqolaning berilgan tildagi manzil slug'i */
export function postSlug(post: BlogPost, locale: Locale): string {
  return post.slugs?.[locale] ?? post.slug;
}

const BY_SLUG: Record<Locale, Map<string, BlogPost>> = { uz: new Map(), ru: new Map(), en: new Map() };
for (const post of BLOG_POSTS) {
  for (const locale of ["uz", "ru", "en"] as const) BY_SLUG[locale].set(postSlug(post, locale), post);
}

/** Maqolani shu tildagi slug bo'yicha topadi (boshqa til slug'i mos kelmaydi) */
export function getPost(slug: string, locale: Locale): BlogPost | undefined {
  return BY_SLUG[locale].get(slug);
}

/**
 * O'xshash maqolalar: avval shu mavzudagilar, ro'yxatda joriy maqoladan keyingilari
 * (aylana bo'ylab) — shunda ichki havolalar faqat eng yangi maqolalarga to'planmaydi.
 */
export function getRelatedPosts(post: BlogPost, limit = 4): BlogPost[] {
  const pick = (pool: BlogPost[]) => {
    const at = pool.indexOf(post);
    const ordered = at === -1 ? pool : [...pool.slice(at + 1), ...pool.slice(0, at)];
    return ordered.filter((p) => p !== post);
  };
  const sameTopic = post.topic ? pick(BLOG_POSTS.filter((p) => p.topic === post.topic)) : [];
  const rest = pick(BLOG_POSTS).filter((p) => !sameTopic.includes(p));
  return [...sameTopic, ...rest].slice(0, limit);
}

/**
 * Xizmat sahifasida ko'rsatiladigan maqolalar: avval shu xizmat asosiy (birinchi)
 * bo'lganlari, keyin uni shunchaki tilga olganlari; har guruhda eng yangi tahrir oldinda.
 * Xizmat sahifasi ↔ maqolalar o'zaro bog'lanishi (klaster) shu orqali yopiladi.
 */
export function getPostsForService(serviceKey: string, limit = 6): BlogPost[] {
  const fresh = (p: BlogPost) => p.updated ?? p.date;
  const byFresh = (a: BlogPost, b: BlogPost) => fresh(b).localeCompare(fresh(a));
  const primary = BLOG_POSTS.filter((p) => p.services?.[0] === serviceKey).sort(byFresh);
  const mentions = BLOG_POSTS.filter(
    (p) => p.services?.includes(serviceKey) && p.services[0] !== serviceKey
  ).sort(byFresh);
  return [...primary, ...mentions].slice(0, limit);
}

export type { BlogPost, BlogBlock } from "./types";
