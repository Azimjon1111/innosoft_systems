import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import {
  projectsPath,
  pricingPath,
  aboutPath,
  contactPath,
  servicePath,
  legalPath,
  blogPath,
  blogPostPath,
  industryPath,
  LEGAL_KEYS,
} from "@/lib/routes";
import { BLOG_POSTS, postSlug } from "@/content/blog";

// Kontent oxirgi marta jiddiy yangilangan sana — har deploy'da emas,
// haqiqiy yangilanishda qo'lda ko'tariladi
const CONTENT_UPDATED = new Date("2026-08-24");

export default function sitemap(): MetadataRoute.Sitemap {
  const home = routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly" as const,
    priority: locale === routing.defaultLocale ? 1 : 0.9,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}`])),
    },
  }));

  const portfolio = routing.locales.map((locale) => ({
    url: `${SITE_URL}${projectsPath(locale)}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${SITE_URL}${projectsPath(l)}`])
      ),
    },
  }));

  // Qurilgan xizmat sahifalari — eski saytdagi SEO manzillari saqlangan holda.
  // Yangi xizmat sahifasi qo'shilganda kalitini shu ro'yxatga qo'shing.
  const BUILT_SERVICES = [
    "lending-saytlar",
    "vizitka-saytlar",
    "korporativ-saytlar",
    "internet-dukonlar",
    "startap-saytlar",
    "crm-tizimlar",
    "erp-tizimlar",
    "biznes-avtomatlashtirish",
    "dasturiy-taminot",
    "veb-ilovalar",
    "it-autsorsing",
    "ai-chatbotlar",
    "telegram-botlar",
    "mobile-ilovlar",
    "ux-ui-dizayn",
    "seo-xizmatlar",
    "kontekst-reklama",
    "sayt-texnik-xizmat",
    "it-konsalting",
    "sayt-buyurtma",
  ] as const;

  const services = BUILT_SERVICES.flatMap((key) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${servicePath(locale, key)}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}${servicePath(l, key)}`])
        ),
      },
    }))
  );

  // Kompaniya sahifalari: narxlar, biz haqimizda, aloqa
  const companyPages = [pricingPath, aboutPath, contactPath].flatMap((fn) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${fn(locale)}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}${fn(l)}`])),
      },
    }))
  );

  // Soha sahifalari
  const BUILT_INDUSTRIES = [
    "restoranlar",
    "klinikalar",
    "ishlab-chiqarish",
    "savdo",
    "talim",
    "logistika",
    "qurilish",
    "moliya",
    "kochmas-mulk",
  ] as const;
  const industries = BUILT_INDUSTRIES.flatMap((key) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${industryPath(locale, key)}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}${industryPath(l, key)}`])
        ),
      },
    }))
  );

  // Blog ro'yxati va maqolalar
  const blogIndex = routing.locales.map((locale) => ({
    url: `${SITE_URL}${blogPath(locale)}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}${blogPath(l)}`])),
    },
  }));

  const blogPosts = BLOG_POSTS.flatMap((post) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${blogPostPath(locale, postSlug(post, locale))}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}${blogPostPath(l, postSlug(post, l))}`])
        ),
      },
    }))
  );

  // Huquqiy sahifalar — indekslanadi, ammo ustuvorligi past
  const legal = LEGAL_KEYS.flatMap((key) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${legalPath(locale, key)}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}${legalPath(l, key)}`])
        ),
      },
    }))
  );

  return [...home, ...portfolio, ...services, ...companyPages, ...industries, ...blogIndex, ...blogPosts, ...legal];
}
