import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { OfficePage, getOffice, officeMetadata, officeStaticParams } from "@/components/pages/office-page";

/** ru: /ru/kontakty/{ofis} — faqat o'z tilida ochiladi, noma'lum ofis haqiqiy 404 */
const PAGE_LOCALE = "ru" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return officeStaticParams(PAGE_LOCALE);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; office: string }>;
}): Promise<Metadata> {
  const { locale, office } = await params;
  if (locale !== PAGE_LOCALE) return {};
  setRequestLocale(locale);
  return officeMetadata(PAGE_LOCALE, office);
}

export default async function Page({ params }: { params: Promise<{ locale: string; office: string }> }) {
  const { locale, office } = await params;
  if (locale !== PAGE_LOCALE) notFound();
  const found = getOffice(office);
  if (!found) notFound();
  setRequestLocale(locale);
  return <OfficePage locale={locale as Locale} office={found} />;
}
