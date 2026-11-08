import type { BlogPost } from "./types";
import { UMEHMON_POST } from "./umehmon";
import { TOP5_HOTEL_PMS_POST } from "./top5-hotel-pms";
import { CLEANZA_POST } from "./cleanza";
import { KLINIKA_POST } from "./klinika";
import { QURILISH_POST } from "./qurilish";
import { INTERNET_MAGAZIN_POST } from "./internet-magazin";
import { VEB_SAYT_POST } from "./veb-sayt";

/**
 * Statik blog — API'siz. Yangi maqola qo'shish uchun content/blog/ ichida
 * fayl yarating va shu ro'yxatga qo'shing (eng yangisi birinchi bo'lsin).
 */
export const BLOG_POSTS: BlogPost[] = [
  UMEHMON_POST,
  TOP5_HOTEL_PMS_POST,
  CLEANZA_POST,
  KLINIKA_POST,
  QURILISH_POST,
  INTERNET_MAGAZIN_POST,
  VEB_SAYT_POST,
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export type { BlogPost, BlogBlock } from "./types";
