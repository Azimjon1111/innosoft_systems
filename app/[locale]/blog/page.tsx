import { setRequestLocale, getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { BlogListPage, blogListHref } from "@/components/pages/blog-list-page";
import { SITE_URL, OG_IMAGE, OG_LOCALE } from "@/lib/constants";

/** Blog ro'yxati — uchala tilda ham bir xil manzil: /{locale}/blog */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const PAGE_WORD: Record<Locale, string> = { uz: "sahifa", ru: "страница", en: "page" };

/** ?page=N → musbat butun son; noto'g'ri qiymat 1 deb olinadi */
function parsePage(raw: string | undefined): number {
  const n = Number(raw);
  return Number.isInteger(n) && n > 1 ? n : 1;
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; page?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });
  const { q, page: rawPage } = await searchParams;
  const page = parsePage(rawPage);
  // Har sahifa o'ziga kanonik (2+ sahifalar 1-sahifaning nusxasi emas);
  // qidiruv natijalari indekslanmaydi
  const href = (l: Locale) => `${SITE_URL}${blogListHref(l, page)}`;
  const url = href(locale as Locale);
  const title = page > 1 ? `${t("title")} — ${page}-${PAGE_WORD[locale as Locale]}` : t("title");
  // 2+ sahifalar va qidiruv natijalari indekslanmaydi (bir xil tavsif, kam matn),
  // lekin havolalari kuzatiladi — maqolalarning o'zi sitemap'da turibdi.
  const noindex = page > 1 || Boolean(q?.trim());
  return {
    title,
    description: t("metaDescription"),
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
      languages: {
        uz: href("uz"),
        ru: href("ru"),
        en: href("en"),
        "x-default": href("uz"),
      },
    },
    openGraph: { title, description: t("metaDescription"), url, type: "website", siteName: "Innosoft Systems", locale: OG_LOCALE[locale as Locale], images: [OG_IMAGE] },
  };
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { locale } = await params;
  const { q, page } = await searchParams;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <BlogListPage locale={locale as Locale} query={q?.trim() || undefined} page={parsePage(page)} />
  );
}
