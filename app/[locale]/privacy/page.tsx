import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { LegalPage } from "@/components/pages/legal-page";
import { PRIVACY } from "@/content/legal/privacy";
import { legalPath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** Maxfiylik siyosati — uchala tilda ham bir xil manzil: /{locale}/privacy */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  setRequestLocale(locale);
  const c = PRIVACY[locale as Locale];
  const url = `${SITE_URL}${legalPath(locale as Locale, "privacy")}`;
  return {
    title: pageTitle(c.meta.title),
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${legalPath("uz", "privacy")}`,
        ru: `${SITE_URL}${legalPath("ru", "privacy")}`,
        en: `${SITE_URL}${legalPath("en", "privacy")}`,
        "x-default": `${SITE_URL}${legalPath("uz", "privacy")}`,
      },
    },
    openGraph: { title: c.meta.title, description: c.meta.description, url, type: "article", siteName: "Innosoft Systems", locale: OG_LOCALE[locale as Locale], images: [OG_IMAGE] },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <LegalPage locale={locale as Locale} docKey="privacy" content={PRIVACY} />;
}
