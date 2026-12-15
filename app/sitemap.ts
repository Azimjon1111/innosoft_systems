import type { MetadataRoute } from "next";
import { SITE_URL, OFFICES } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import {
  projectsPath,
  pricingPath,
  aboutPath,
  contactPath,
  officePath,
  servicePath,
  legalPath,
  blogPath,
  blogPostPath,
  industryPath,
  LEGAL_KEYS,
  BUILT_SERVICES,
  BUILT_INDUSTRIES,
} from "@/lib/routes";
import { BLOG_POSTS, postSlug } from "@/content/blog";

// Kontent oxirgi marta jiddiy yangilangan sana — har deploy'da emas,
// haqiqiy yangilanishda qo'lda ko'tariladi
const CONTENT_UPDATED = new Date("2026-12-15");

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

  // Qurilgan xizmat sahifalari — ro'yxat lib/routes.ts'da (BUILT_SERVICES)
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

  // Ofis sahifalari (/aloqa/{ofis}) — har bir haqiqiy ofis uchun lokal sahifa
  const offices = OFFICES.flatMap((o) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${officePath(locale, o.slug)}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}${officePath(l, o.slug)}`])
        ),
      },
    }))
  );

  // Soha sahifalari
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

  return [...home, ...portfolio, ...services, ...companyPages, ...offices, ...industries, ...blogIndex, ...blogPosts, ...legal];
}
