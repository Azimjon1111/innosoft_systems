import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { CorporateStructure } from "@/components/sections/corporate-structure";
import { CORPORATE_SITE } from "@/content/services/corporate-site";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** ru: /ru/uslugi/korporativnye-sayty — korporativnyy sayt */
const PAGE_LOCALE = "ru" as const;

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
  const c = CORPORATE_SITE[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "korporativ-saytlar")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "korporativ-saytlar")}`,
        ru: `${SITE_URL}${servicePath("ru", "korporativ-saytlar")}`,
        en: `${SITE_URL}${servicePath("en", "korporativ-saytlar")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "korporativ-saytlar")}`,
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
      content={CORPORATE_SITE}
      serviceKey="korporativ-saytlar"
      visual={<CorporateStructure locale={PAGE_LOCALE} />}
    />
  );
}
