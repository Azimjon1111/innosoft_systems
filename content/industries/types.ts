/** Soha sahifalari (masalan, restoranlar) uchun kontent shakli */

export interface IndustryIdea {
  /** Qisqa sarlavha — "Yangi foydalanuvchiga bepul desert" */
  t: string;
  /** 1–2 gaplik tushuntirish */
  d: string;
  /** Qanday ishlaydi — punktlar */
  features: string[];
  /** Daromad effekti */
  metric: { v: string; l: string; note: string };
}

export interface IndustryContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    lead: string;
    ctaPrimary: string;
    proof: string[];
  };
  why: {
    h: string;
    sub: string;
    stats: { v: string; l: string }[];
    source: string;
  };
  ideas: {
    eyebrow: string;
    h: string;
    sub: string;
    effectLabel: string;
    items: IndustryIdea[];
  };
  results: {
    h: string;
    sub: string;
    stats: { v: string; l: string }[];
  };
  /** Aloqador xizmatlar — kalitlar serviceRoutes'dan, sarlavhalar nav.svc i18n'dan */
  related?: { h: string; keys: string[] };
  /** Namuna loyihalar — PROJECTS slug'lari */
  samples?: { h: string; slugs: string[] };
  /** FAQ — FAQPage schema bilan chiqadi */
  faq?: { h: string; items: { q: string; a: string }[] };
  cta: { h: string; p: string; call: string };
}
