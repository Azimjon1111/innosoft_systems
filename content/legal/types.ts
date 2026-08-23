/** Huquqiy sahifalar (maxfiylik, shartlar, cookie) uchun umumiy kontent shakli */

export interface LegalItem {
  /** Qalin sarlavha — masalan "Texnik ma'lumotlar" */
  t: string;
  /** Izoh — bo'lmasa, faqat sarlavha ro'yxat elementi sifatida chiqadi */
  d?: string;
}

export interface LegalTable {
  head: string[];
  rows: string[][];
}

export interface LegalSection {
  /** Anchor id — mundarija shu orqali ishlaydi */
  id: string;
  h: string;
  /** Sarlavhadan keyingi paragraflar */
  p?: string[];
  /** Ro'yxat (paragraflardan keyin chiqadi) */
  list?: LegalItem[];
  /** Ro'yxatdan keyingi qo'shimcha paragraflar */
  after?: string[];
  /** Jadval — cookie turlari kabi ma'lumot uchun */
  table?: LegalTable;
  /** Ajratilgan eslatma bloki */
  note?: string;
}

export interface LegalDoc {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    lead: string;
    /** "Oxirgi yangilanish" yorlig'i */
    updatedLabel: string;
    updated: string;
  };
  tocTitle: string;
  sections: LegalSection[];
  contact: {
    h: string;
    p: string;
    companyLabel: string;
    company: string;
    addressLabel: string;
    emailLabel: string;
    phoneLabel: string;
  };
  /** Boshqa huquqiy sahifalarga havola bloki */
  related: { h: string };
}
