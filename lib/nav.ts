/** Mega menu guruhlari — kalitlar lib/routes.ts serviceRoutes bilan mos */
export const serviceGroups = {
  groupWeb: [
    "korporativ-saytlar",
    "internet-dukonlar",
    "lending-saytlar",
    "vizitka-saytlar",
    "startap-saytlar",
    "sayt-redizayn",
  ],
  groupBusiness: [
    "crm-tizimlar",
    "erp-tizimlar",
    "biznes-avtomatlashtirish",
    "dasturiy-taminot",
    "veb-ilovalar",
    "it-autsorsing",
  ],
  groupEmerging: [
    "ai-chatbotlar",
    "telegram-botlar",
    "mobile-ilovlar",
    "ux-ui-dizayn",
  ],
  // SMM xizmati ko'rsatilmaydi (2026-08-22, mijoz qarori) — menyudan olib tashlangan
  groupGrowth: [
    "seo-xizmatlar",
    "kontekst-reklama",
    "sayt-texnik-xizmat",
    "it-konsalting",
  ],
} as const;
