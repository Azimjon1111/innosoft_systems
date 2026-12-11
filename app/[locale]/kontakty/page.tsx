import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { ContactPage } from "@/components/pages/contact-page";
import { CONTACT_PAGE } from "@/content/company";
import { contactPath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** ru: /ru/kontakty */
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
  const c = CONTACT_PAGE[PAGE_LOCALE];
  const url = `${SITE_URL}${contactPath(PAGE_LOCALE)}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${contactPath("uz")}`,
        ru: `${SITE_URL}${contactPath("ru")}`,
        en: `${SITE_URL}${contactPath("en")}`,
        "x-default": `${SITE_URL}${contactPath("uz")}`,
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
  return <ContactPage locale={locale as Locale} />;
}
