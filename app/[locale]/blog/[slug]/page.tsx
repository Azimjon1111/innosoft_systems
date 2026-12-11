import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { BlogPostPage } from "@/components/pages/blog-post-page";
import { BLOG_POSTS, getPost, postSlug } from "@/content/blog";
import { blogPostPath } from "@/lib/routes";
import { SITE_URL, OG_LOCALE, absUrl } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";

/** Maqola sahifasi — /{locale}/blog/{slug}; slug tilga xos bo'lishi mumkin (post.slugs) */
// Ro'yxatda yo'q slug'lar soft-404 emas, haqiqiy 404 qaytarsin
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: postSlug(post, locale) }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const post = getPost(slug, locale as Locale);
  if (!post) return {};
  setRequestLocale(locale);
  const c = post.content[locale as Locale];
  const href = (l: Locale) => `${SITE_URL}${blogPostPath(l, postSlug(post, l))}`;
  const url = href(locale as Locale);
  const localCover = post.cover.startsWith("/");
  return {
    title: pageTitle(c.metaTitle),
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: {
      canonical: url,
      languages: {
        uz: href("uz"),
        ru: href("ru"),
        en: href("en"),
        "x-default": href("uz"),
      },
    },
    openGraph: {
      title: c.title,
      description: c.excerpt,
      url,
      type: "article",
      locale: OG_LOCALE[locale as Locale],
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [
        localCover
          ? { url: absUrl(post.cover), width: 1400, height: 875, alt: c.coverAlt }
          : { url: absUrl(post.cover), alt: c.coverAlt },
      ],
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
  const post = getPost(slug, locale as Locale);
  if (!post) notFound();
  setRequestLocale(locale);
  return <BlogPostPage locale={locale as Locale} post={post} />;
}
