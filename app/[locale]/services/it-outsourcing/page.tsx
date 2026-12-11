import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { OutsourceTeam } from "@/components/sections/outsource-team";
import { IT_OUTSOURCING } from "@/content/services/it-outsourcing";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** en: /en/services/it-outsourcing — IT outsourcing */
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
  const c = IT_OUTSOURCING[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "it-autsorsing")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "it-autsorsing")}`,
        ru: `${SITE_URL}${servicePath("ru", "it-autsorsing")}`,
        en: `${SITE_URL}${servicePath("en", "it-autsorsing")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "it-autsorsing")}`,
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
      content={IT_OUTSOURCING}
      serviceKey="it-autsorsing"
      visual={<OutsourceTeam locale={PAGE_LOCALE} />}
    />
  );
}
