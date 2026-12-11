import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { StoreFlow } from "@/components/sections/store-flow";
import { ONLINE_STORE } from "@/content/services/online-store";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** uz: /uz/xizmatlar/internet-dukonlar — internet do'kon */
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
  const c = ONLINE_STORE[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "internet-dukonlar")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "internet-dukonlar")}`,
        ru: `${SITE_URL}${servicePath("ru", "internet-dukonlar")}`,
        en: `${SITE_URL}${servicePath("en", "internet-dukonlar")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "internet-dukonlar")}`,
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
      content={ONLINE_STORE}
      serviceKey="internet-dukonlar"
      visual={<StoreFlow locale={PAGE_LOCALE} />}
    />
  );
}
