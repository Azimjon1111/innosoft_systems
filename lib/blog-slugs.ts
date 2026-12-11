import type { Locale } from "@/i18n/routing";
import triples from "@/content/blog/legacy/slugs.json";

/**
 * Blog slug'larining tillararo xaritasi — faqat manzillar (kontentsiz), shuning
 * uchun proxy'da ishlatish arzon. Har qator: [uz, ru, en].
 */
const ORDER: Locale[] = ["uz", "ru", "en"];
const INDEX = new Map<string, string[]>();
for (const row of triples as string[][]) for (const slug of row) INDEX.set(slug, row);

/** Boshqa til slug'ini nishon tilidagisiga o'giradi; noma'lum slug o'z holicha qaytadi */
export function localizeBlogSlug(slug: string, target: Locale): string {
  const row = INDEX.get(slug);
  return row ? row[ORDER.indexOf(target)] : slug;
}
