import type { Locale } from "@/i18n/routing";
import type { BuiltServiceKey } from "@/lib/routes";
import { PRICING } from "@/content/pricing";

export interface ParsedPrice {
  amount: number;
  currency: "UZS" | "USD";
}

/**
 * Narxlar jadvalidagi ko'rinadigan matndan ("4 mln so'm", "4 млн сум", "4M UZS",
 * "$200") son va valyutani ajratadi. Schema va llms.txt narxlari shu orqali
 * olinadi — shunda ular sahifadagi matn bilan hech qachon farq qilmaydi.
 * Narx emas ("Kelishuv asosida", "Individual") bo'lsa — null.
 */
export function parsePrice(display: string): ParsedPrice | null {
  const text = display.trim();
  const usd = text.match(/^\$\s*(\d+(?:[.,]\d+)?)$/);
  if (usd) return { amount: Number(usd[1].replace(",", ".")), currency: "USD" };
  const mln = text.match(/^(\d+(?:[.,]\d+)?)\s*(?:mln|млн|M)(?=\s|$)/);
  if (mln) return { amount: Math.round(Number(mln[1].replace(",", ".")) * 1_000_000), currency: "UZS" };
  return null;
}

/** Narxlar jadvali ustun sarlavhalari — sahifa, llms.txt va schema uchun bitta manba */
export const PRICING_TH: Record<Locale, { svc: string; price: string; time: string }> = {
  uz: { svc: "Xizmat", price: "Narx (dan)", time: "Muddat" },
  ru: { svc: "Услуга", price: "Цена (от)", time: "Срок" },
  en: { svc: "Service", price: "Price (from)", time: "Timeline" },
};

/** Xizmatning narxlar jadvalidagi qatori (jadvalda bo'lmasa — undefined) */
export function pricingRow(locale: Locale, key: BuiltServiceKey) {
  for (const group of PRICING[locale].groups) {
    const row = group.rows.find((r) => r.key === key);
    if (row) return row;
  }
  return undefined;
}
