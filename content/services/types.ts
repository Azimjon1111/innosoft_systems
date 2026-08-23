/**
 * Xizmat sahifalarining umumiy kontent shakli.
 * Har bir xizmat uchun uz/ru/en to'ldiriladi, UI esa bitta —
 * components/pages/service-page.tsx.
 */

export interface Tier {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  term: string;
  features: string[];
  best: string;
  cta: string;
  featured?: boolean;
}

export interface ServiceContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proof: string[];
  };
  intro: { h: string; p: string[] };
  definition: { term: string; text: string };
  quickWins: { eyebrow: string; h: string; sub: string; items: string[] };
  samples: { eyebrow: string; h: string; sub: string; cta: string; slugs: string[] };
  benefits: { eyebrow: string; h: string; sub: string; items: { t: string; d: string }[] };
  audience: { eyebrow: string; h: string; sub: string; items: { t: string; d: string }[] };
  pricing: {
    eyebrow: string;
    h: string;
    sub: string;
    note: string;
    tiers: Tier[];
  };
  included: { eyebrow: string; h: string; sub: string; items: string[] };
  process: { eyebrow: string; h: string; sub: string; steps: { t: string; d: string; time: string }[] };
  faq: { eyebrow: string; h: string; sub: string; items: { q: string; a: string }[] };
  cta: { h: string; p: string; button: string; secondary: string };
}
