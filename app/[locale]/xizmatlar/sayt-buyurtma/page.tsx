import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { OrderPage } from "@/components/pages/order-page";
import { ORDER_SITE } from "@/content/services/order-site";
import { servicePath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** uz: /uz/xizmatlar/sayt-buyurtma — sayt buyurtma berish (konversiya sahifasi) */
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
  const c = ORDER_SITE[PAGE_LOCALE];
  const url = `${SITE_URL}${servicePath(PAGE_LOCALE, "sayt-buyurtma")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${servicePath("uz", "sayt-buyurtma")}`,
        ru: `${SITE_URL}${servicePath("ru", "sayt-buyurtma")}`,
        en: `${SITE_URL}${servicePath("en", "sayt-buyurtma")}`,
        "x-default": `${SITE_URL}${servicePath("uz", "sayt-buyurtma")}`,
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

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  // Bu manzil faqat o'z tilida ochiladi (boshqa tilda 404)
  if (locale !== PAGE_LOCALE) notFound();
  setRequestLocale(locale);
  return <OrderPage locale={locale as Locale} />;
}
