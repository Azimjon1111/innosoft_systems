import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Search } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { BLOG_POSTS, postSlug } from "@/content/blog";
import { blogPath, blogPostPath } from "@/lib/routes";
import { SITE_URL, absUrl } from "@/lib/constants";
import { founderSchema } from "@/components/seo/schemas";
import { cn } from "@/lib/utils";
import { formatBlogDate } from "@/lib/date";
import type { Locale } from "@/i18n/routing";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };

/** Sahifalash: 1-sahifada katta karta + 12 ta, keyingilarida 12 tadan */
export const BLOG_PAGE_SIZE = 12;

const PAGER: Record<Locale, { nav: string; prev: string; next: string; page: string }> = {
  uz: { nav: "Sahifalar", prev: "Oldingi", next: "Keyingi", page: "sahifa" },
  ru: { nav: "Страницы", prev: "Назад", next: "Вперёд", page: "страница" },
  en: { nav: "Pages", prev: "Previous", next: "Next", page: "page" },
};

export function blogPageCount(total: number): number {
  return 1 + Math.ceil(Math.max(0, total - 1 - BLOG_PAGE_SIZE) / BLOG_PAGE_SIZE);
}

/** Ro'yxat manzili: 1-sahifa parametrsiz, qolganlari ?page=N (qidiruv so'zi saqlanadi) */
export function blogListHref(locale: Locale, page: number, query?: string): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `${blogPath(locale)}?${qs}` : blogPath(locale);
}

/** Oddiy matn qidiruvi — sarlavha, tavsif va bloklar bo'ylab */
function matches(post: (typeof BLOG_POSTS)[number], locale: Locale, q: string): boolean {
  const c = post.content[locale];
  const hay = [
    c.title,
    c.excerpt,
    c.lead,
    ...c.keywords,
    ...c.blocks.map((b) => ("text" in b ? b.text.replace(/\]\([^)]*\)/g, "") : "")),
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((word) => hay.includes(word));
}

export async function BlogListPage({
  locale,
  query,
  page = 1,
}: {
  locale: Locale;
  query?: string;
  page?: number;
}) {
  const t = await getTranslations({ locale, namespace: "blog" });
  const url = `${SITE_URL}${blogPath(locale)}`;
  const found = query ? BLOG_POSTS.filter((p) => matches(p, locale, query)) : BLOG_POSTS;
  const pageCount = blogPageCount(found.length);
  if (page > pageCount) notFound();
  // 1-sahifa: katta karta + 12 ta; keyingi sahifalar: faqat 12 talik to'r
  const start = page === 1 ? 0 : 1 + (page - 1) * BLOG_PAGE_SIZE;
  const posts = found.slice(start, start + BLOG_PAGE_SIZE + (page === 1 ? 1 : 0));
  const pager = PAGER[locale];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${url}#blog`,
      name: t("title"),
      description: t("subhead"),
      url,
      inLanguage: locale,
      publisher: { "@id": `${SITE_URL}/#organization` },
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.content[locale].title,
        description: post.content[locale].excerpt,
        datePublished: post.date,
        author: founderSchema(locale),
        image: absUrl(post.cover),
        url: `${SITE_URL}${blogPostPath(locale, postSlug(post, locale))}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: t("eyebrow"), item: url },
      ],
    },
  ];

  const featured = page === 1 ? posts[0] : undefined;
  const rest = page === 1 ? posts.slice(1) : posts;

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="blog-title">
          <Container>
            <Reveal className="max-w-4xl">
              <nav aria-label="breadcrumb" className="text-[13px] text-tertiary">
                <Link href={`/${locale}`} className="transition-colors hover:text-foreground">
                  {CRUMB_HOME[locale]}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-secondary">{t("eyebrow")}</span>
              </nav>
              <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                {t("eyebrow")}
              </p>
              <h1
                id="blog-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[56px]"
              >
                {t("title")}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-xl md:leading-[1.6]">
                {t("subhead")}
              </p>

              {/* Qidiruv — WebSite SearchAction shu manzilga ishora qiladi */}
              <form action={blogPath(locale)} method="get" role="search" className="mt-8 flex max-w-xl gap-2">
                <label htmlFor="blog-q" className="sr-only">
                  {t("searchLabel")}
                </label>
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-tertiary"
                    aria-hidden
                  />
                  <input
                    id="blog-q"
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder={t("searchPlaceholder")}
                    className="w-full border border-line bg-surface py-3 pl-11 pr-4 text-[15px] outline-none transition-colors placeholder:text-tertiary focus:border-line-brand"
                  />
                </div>
                <button
                  type="submit"
                  className="border border-line-strong px-5 text-[14px] font-semibold transition-colors hover:border-line-brand hover:text-accent"
                >
                  {t("searchBtn")}
                </button>
              </form>
              {query && (
                <p className="mt-4 text-[14px] text-tertiary">
                  {t("searchResults", { count: found.length, query })}
                </p>
              )}
            </Reveal>
          </Container>
        </Section>

        {/* ── Maqolalar ── */}
        <Section density="mid" surface="elevated" ariaLabel={t("title")}>
          <Container>
            {query && found.length === 0 && (
              <Reveal className="border border-line bg-surface p-10 text-center">
                <p className="text-lg font-semibold">{t("searchEmpty")}</p>
                <Link
                  href={blogPath(locale)}
                  className="mt-3 inline-block text-[15px] font-semibold text-accent hover:text-foreground"
                >
                  {t("viewAll")}
                </Link>
              </Reveal>
            )}

            {/* Katta karta — eng yangi maqola */}
            {featured && (
              <Reveal as="article">
                <Link
                  href={blogPostPath(locale, postSlug(featured, locale))}
                  className="group grid gap-8 border border-line bg-surface transition-colors hover:border-line-brand lg:grid-cols-2 lg:gap-0"
                >
                  <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                    <Image
                      src={featured.cover}
                      alt={featured.content[locale].coverAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:p-12">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-tertiary">
                      <span className="border border-line-strong px-2.5 py-1 text-[12px] font-medium uppercase tracking-[0.1em] text-secondary">
                        {featured.content[locale].category}
                      </span>
                      <span>{formatBlogDate(featured.date, locale)}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5" aria-hidden />
                        {featured.readingMinutes} {t("readTime")}
                      </span>
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:text-accent md:text-[32px]">
                      {featured.content[locale].title}
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-secondary">
                      {featured.content[locale].excerpt}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-accent">
                      {t("readMore")}
                      <ArrowUpRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Qolganlari */}
            {rest.length > 0 && (
              <div className={cn("grid gap-8 md:grid-cols-2", featured && "mt-8")}>
                {rest.map((post, i) => (
                  <Reveal as="article" key={post.slug} index={i + 1}>
                    <Link
                      href={blogPostPath(locale, postSlug(post, locale))}
                      className="group flex h-full flex-col border border-line bg-surface transition-colors hover:border-line-brand"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={post.cover}
                          alt={post.content[locale].coverAlt}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-7">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-tertiary">
                          <span className="border border-line-strong px-2.5 py-1 text-[12px] font-medium uppercase tracking-[0.1em] text-secondary">
                            {post.content[locale].category}
                          </span>
                          <span>{formatBlogDate(post.date, locale)}</span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="size-3.5" aria-hidden />
                            {post.readingMinutes} {t("readTime")}
                          </span>
                        </div>
                        <h2 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.015em] transition-colors group-hover:text-accent md:text-[23px]">
                          {post.content[locale].title}
                        </h2>
                        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-secondary">
                          {post.content[locale].excerpt}
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}

            {/* Sahifalash — oddiy havolalar, qidiruv tizimi barcha maqolalarga yeta oladi */}
            {pageCount > 1 && (
              <nav aria-label={pager.nav} className="mt-12 flex flex-wrap items-center justify-center gap-2">
                {page > 1 && (
                  <Link
                    href={blogListHref(locale, page - 1, query)}
                    rel="prev"
                    className="inline-flex h-11 items-center gap-2 border border-line-strong px-4 text-[14px] font-medium transition-colors hover:border-line-brand hover:text-accent"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                    {pager.prev}
                  </Link>
                )}
                {Array.from({ length: pageCount }, (_, n) => n + 1).map((n) =>
                  n === page ? (
                    <span
                      key={n}
                      aria-current="page"
                      className="inline-flex size-11 items-center justify-center border border-line-brand text-[14px] font-semibold text-accent"
                    >
                      {n}
                    </span>
                  ) : (
                    <Link
                      key={n}
                      href={blogListHref(locale, n, query)}
                      aria-label={`${n}-${pager.page}`}
                      className="inline-flex size-11 items-center justify-center border border-line text-[14px] font-medium text-secondary transition-colors hover:border-line-brand hover:text-accent"
                    >
                      {n}
                    </Link>
                  )
                )}
                {page < pageCount && (
                  <Link
                    href={blogListHref(locale, page + 1, query)}
                    rel="next"
                    className="inline-flex h-11 items-center gap-2 border border-line-strong px-4 text-[14px] font-medium transition-colors hover:border-line-brand hover:text-accent"
                  >
                    {pager.next}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </nav>
            )}
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
