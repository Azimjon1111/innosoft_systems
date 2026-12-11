import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { AutomationFlow } from "@/components/sections/automation-flow";
import { BUSINESS_AUTOMATION } from "@/content/services/business-automation";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** uz: /uz/xizmatlar/biznes-avtomatlashtirish — biznes avtomatlashtirish */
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
  const c = BUSINESS_AUTOMATION[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "biznes-avtomatlashtirish")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "biznes-avtomatlashtirish")}`,
        ru: `${SITE_URL}${servicePath("ru", "biznes-avtomatlashtirish")}`,
        en: `${SITE_URL}${servicePath("en", "biznes-avtomatlashtirish")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "biznes-avtomatlashtirish")}`,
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
      content={BUSINESS_AUTOMATION}
      serviceKey="biznes-avtomatlashtirish"
      visual={<AutomationFlow locale={PAGE_LOCALE} />}
    />
  );
}
