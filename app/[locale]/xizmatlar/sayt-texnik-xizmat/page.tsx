import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { UptimeMonitor } from "@/components/sections/uptime-monitor";
import { TECH_SUPPORT } from "@/content/services/tech-support";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** uz: /uz/xizmatlar/sayt-texnik-xizmat — texnik qo'llab-quvvatlash */
const PAGE_LOCALE = "uz" as const;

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
  const c = TECH_SUPPORT[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "sayt-texnik-xizmat")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "sayt-texnik-xizmat")}`,
        ru: `${SITE_URL}${servicePath("ru", "sayt-texnik-xizmat")}`,
        en: `${SITE_URL}${servicePath("en", "sayt-texnik-xizmat")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "sayt-texnik-xizmat")}`,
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
      content={TECH_SUPPORT}
      serviceKey="sayt-texnik-xizmat"
      visual={<UptimeMonitor locale={PAGE_LOCALE} />}
    />
  );
}
