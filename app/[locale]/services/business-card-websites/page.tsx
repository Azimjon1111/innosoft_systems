import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { CardSiteVisual } from "@/components/sections/card-site-visual";
import { BUSINESS_CARD_SITE } from "@/content/services/business-card-site";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** en: /en/services/business-card-websites — business-card website */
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
  const c = BUSINESS_CARD_SITE[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "vizitka-saytlar")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "vizitka-saytlar")}`,
        ru: `${SITE_URL}${servicePath("ru", "vizitka-saytlar")}`,
        en: `${SITE_URL}${servicePath("en", "vizitka-saytlar")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "vizitka-saytlar")}`,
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
  // Bu manzil faqat o'z tilida ochiladi (boshqa tilda 404)
  if (!hasLocale(routing.locales, locale) || locale !== PAGE_LOCALE) notFound();
  setRequestLocale(locale);
  return (
    <ServicePage
      locale={locale as Locale}
      content={BUSINESS_CARD_SITE}
      serviceKey="vizitka-saytlar"
      visual={<CardSiteVisual locale={PAGE_LOCALE} />}
    />
  );
}
