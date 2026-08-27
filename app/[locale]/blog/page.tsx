import { setRequestLocale, getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { BlogListPage } from "@/components/pages/blog-list-page";
import { blogPath } from "@/lib/routes";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";

/** Blog ro'yxati — uchala tilda ham bir xil manzil: /{locale}/blog */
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
  const t = await getTranslations({ locale, namespace: "blog" });
  const url = `${SITE_URL}${blogPath(locale as Locale)}`;
  return {
    title: t("title"),
    description: t("subhead"),
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${blogPath("uz")}`,
        ru: `${SITE_URL}${blogPath("ru")}`,
        en: `${SITE_URL}${blogPath("en")}`,
        "x-default": `${SITE_URL}${blogPath("uz")}`,
      },
    },
    openGraph: { title: t("title"), description: t("subhead"), url, type: "website", siteName: "Innosoft Systems", locale: OG_LOCALE[locale as Locale], images: [OG_IMAGE] },
  };
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q } = await searchParams;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <BlogListPage locale={locale as Locale} query={q?.trim() || undefined} />;
}
