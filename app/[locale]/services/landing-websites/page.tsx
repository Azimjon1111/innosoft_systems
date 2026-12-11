import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { LandingAnatomy } from "@/components/sections/landing-anatomy";
import { ONE_PAGE_SITE } from "@/content/services/one-page-site";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** en: /en/services/landing-websites — one-page website / landing page */
const PAGE_LOCALE = "en" as const;

export function generateStaticParams() {
  return [{ locale: PAGE_LOCALE }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== PAGE_LOCALE) return {};
  setRequestLocale(locale);
  const c = ONE_PAGE_SITE[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "lending-saytlar")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "lending-saytlar")}`,
        ru: `${SITE_URL}${servicePath("ru", "lending-saytlar")}`,
        en: `${SITE_URL}${servicePath("en", "lending-saytlar")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "lending-saytlar")}`,
      },
    },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url,
      type: "website",
      siteName: "Innosoft Systems",
      images: [OG_IMAGE],
      locale: OG_LOCALE[PAGE_LOCALE],
    },
    robots: { index: true, follow: true },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  console.log("[MARKER] page ishga tushdi, locale =", locale);
  // Bu manzil faqat o'z tilida ochiladi (boshqa tilda 404)
  if (!hasLocale(routing.locales, locale) || locale !== PAGE_LOCALE) notFound();
  setRequestLocale(locale);
  return (
    <ServicePage
      locale={locale as Locale}
      content={ONE_PAGE_SITE}
      serviceKey="lending-saytlar"
      visual={<LandingAnatomy labels={ONE_PAGE_SITE[PAGE_LOCALE].quickWins.items.slice(0, 4)} />}
    />
  );
}
