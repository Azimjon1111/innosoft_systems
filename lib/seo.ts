import type { Metadata } from "next";

/** Layout shabloni qo'shadigan brend qo'shimchasi ("%s — Innosoft Systems") */
const BRAND_SUFFIX = " — Innosoft Systems";
/** Google natijalarida kesilmay ko'rinadigan taxminiy chegara */
export const TITLE_MAX = 60;

/**
 * Sahifa <title>'i. Brend qo'shimchasi bilan 60 belgidan oshsa — qo'shimchasiz
 * (absolute) chiqadi: kalit so'z va narx kesilib qolmasin, brendni Google
 * baribir sayt nomi sifatida alohida ko'rsatadi.
 */
export function pageTitle(title: string): NonNullable<Metadata["title"]> {
  return title.length + BRAND_SUFFIX.length <= TITLE_MAX ? title : { absolute: title };
}
