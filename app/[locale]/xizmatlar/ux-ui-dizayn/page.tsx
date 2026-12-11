import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/pages/service-page";
import { DesignProcess } from "@/components/sections/design-process";
import { UX_UI_DESIGN } from "@/content/services/ux-ui-design";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** uz: /uz/xizmatlar/ux-ui-dizayn — UX/UI dizayn */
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
  const c = UX_UI_DESIGN[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "ux-ui-dizayn")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "ux-ui-dizayn")}`,
        ru: `${SITE_URL}${servicePath("ru", "ux-ui-dizayn")}`,
        en: `${SITE_URL}${servicePath("en", "ux-ui-dizayn")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "ux-ui-dizayn")}`,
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
      content={UX_UI_DESIGN}
      serviceKey="ux-ui-dizayn"
      visual={<DesignProcess locale={PAGE_LOCALE} />}
    />
  );
}
