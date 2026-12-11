import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { IndustryPage } from "@/components/pages/industry-page";
import { MANUFACTURING } from "@/content/industries/manufacturing";
import { industryPath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** uz: /uz/sohalar/ishlab-chiqarish — soha sahifasi */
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
  const c = MANUFACTURING[PAGE_LOCALE];
  const url = `${SITE_URL}${industryPath(PAGE_LOCALE, "ishlab-chiqarish")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${industryPath("uz", "ishlab-chiqarish")}`,
        ru: `${SITE_URL}${industryPath("ru", "ishlab-chiqarish")}`,
        en: `${SITE_URL}${industryPath("en", "ishlab-chiqarish")}`,
        "x-default": `${SITE_URL}${industryPath("uz", "ishlab-chiqarish")}`,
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
  return <IndustryPage locale={locale as Locale} content={MANUFACTURING} industryKey="ishlab-chiqarish" />;
}
