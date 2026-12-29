import type { Locale } from "@/i18n/routing";
import type { BuiltServiceKey, BuiltIndustryKey } from "@/lib/routes";
import type { ServiceContent } from "@/content/services/types";
import type { IndustryContent } from "@/content/industries/types";
import { ONE_PAGE_SITE } from "@/content/services/one-page-site";
import { BUSINESS_CARD_SITE } from "@/content/services/business-card-site";
import { WEBSITE_CREATION } from "@/content/services/website-creation";
import { CORPORATE_SITE } from "@/content/services/corporate-site";
import { ONLINE_STORE } from "@/content/services/online-store";
import { STARTUP_SITE } from "@/content/services/startup-site";
import { CRM_SYSTEM } from "@/content/services/crm-system";
import { ERP_SYSTEM } from "@/content/services/erp-system";
import { BUSINESS_AUTOMATION } from "@/content/services/business-automation";
import { CUSTOM_SOFTWARE } from "@/content/services/custom-software";
import { WEB_APPS } from "@/content/services/web-apps";
import { IT_OUTSOURCING } from "@/content/services/it-outsourcing";
import { AI_CHATBOT } from "@/content/services/ai-chatbot";
import { TELEGRAM_BOT } from "@/content/services/telegram-bot";
import { MOBILE_APP } from "@/content/services/mobile-app";
import { UX_UI_DESIGN } from "@/content/services/ux-ui-design";
import { SEO_SERVICES } from "@/content/services/seo-services";
import { PPC_ADS } from "@/content/services/ppc-ads";
import { TECH_SUPPORT } from "@/content/services/tech-support";
import { IT_CONSULTING } from "@/content/services/it-consulting";
import { RESTAURANTS } from "@/content/industries/restaurants";
import { CLINICS } from "@/content/industries/clinics";
import { MANUFACTURING } from "@/content/industries/manufacturing";
import { RETAIL } from "@/content/industries/retail";
import { EDUCATION } from "@/content/industries/education";
import { LOGISTICS } from "@/content/industries/logistics";
import { CONSTRUCTION } from "@/content/industries/construction";
import { FINANCE } from "@/content/industries/finance";
import { REALESTATE } from "@/content/industries/realestate";

/**
 * Xizmat va soha sahifalari kontentining kalit → kontent xaritasi.
 * Faqat server tomonda (llms.txt / llms-full.txt) ishlatiladi — og'ir modul,
 * klient komponentlarga import qilinmasin.
 *
 * "sayt-buyurtma" bu yerda yo'q: u boshqa shakldagi (OrderContent) konversiya sahifasi.
 */
export type ServicePageKey = Exclude<BuiltServiceKey, "sayt-buyurtma">;

export const SERVICE_CONTENT: Record<ServicePageKey, Record<Locale, ServiceContent>> = {
  "sayt-yaratish": WEBSITE_CREATION,
  "lending-saytlar": ONE_PAGE_SITE,
  "vizitka-saytlar": BUSINESS_CARD_SITE,
  "korporativ-saytlar": CORPORATE_SITE,
  "internet-dukonlar": ONLINE_STORE,
  "startap-saytlar": STARTUP_SITE,
  "crm-tizimlar": CRM_SYSTEM,
  "erp-tizimlar": ERP_SYSTEM,
  "biznes-avtomatlashtirish": BUSINESS_AUTOMATION,
  "dasturiy-taminot": CUSTOM_SOFTWARE,
  "veb-ilovalar": WEB_APPS,
  "it-autsorsing": IT_OUTSOURCING,
  "ai-chatbotlar": AI_CHATBOT,
  "telegram-botlar": TELEGRAM_BOT,
  "mobile-ilovlar": MOBILE_APP,
  "ux-ui-dizayn": UX_UI_DESIGN,
  "seo-xizmatlar": SEO_SERVICES,
  "kontekst-reklama": PPC_ADS,
  "sayt-texnik-xizmat": TECH_SUPPORT,
  "it-konsalting": IT_CONSULTING,
};

export const INDUSTRY_CONTENT: Record<BuiltIndustryKey, Record<Locale, IndustryContent>> = {
  restoranlar: RESTAURANTS,
  klinikalar: CLINICS,
  "ishlab-chiqarish": MANUFACTURING,
  savdo: RETAIL,
  talim: EDUCATION,
  logistika: LOGISTICS,
  qurilish: CONSTRUCTION,
  moliya: FINANCE,
  "kochmas-mulk": REALESTATE,
};
