import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { BlogPostPage } from "@/components/pages/blog-post-page";
import { BLOG_POSTS, getPost } from "@/content/blog";
import { blogPostPath } from "@/lib/routes";
import { SITE_URL, OG_LOCALE } from "@/lib/constants";

/** Maqola sahifasi — /{locale}/blog/{slug}; slug barcha tillarda bir xil */
// Ro'yxatda yo'q slug'lar soft-404 emas, haqiqiy 404 qaytarsin
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const post = getPost(slug);
  if (!post) return {};
  setRequestLocale(locale);
  const c = post.content[locale as Locale];
  const url = `${SITE_URL}${blogPostPath(locale as Locale, post.slug)}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${blogPostPath("uz", post.slug)}`,
        ru: `${SITE_URL}${blogPostPath("ru", post.slug)}`,
        en: `${SITE_URL}${blogPostPath("en", post.slug)}`,
        "x-default": `${SITE_URL}${blogPostPath("uz", post.slug)}`,
      },
    },
    openGraph: {
      title: c.title,
      description: c.excerpt,
      url,
      type: "article",
      locale: OG_LOCALE[locale as Locale],
      publishedTime: post.date,
      images: [{ url: `${SITE_URL}${post.cover}`, width: 1400, height: 875, alt: c.coverAlt }],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const post = getPost(slug);
  if (!post) notFound();
  setRequestLocale(locale);
  return <BlogPostPage locale={locale as Locale} post={post} />;
}
