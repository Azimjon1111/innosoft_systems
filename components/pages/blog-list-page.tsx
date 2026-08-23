import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Clock } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { BLOG_POSTS } from "@/content/blog";
import { blogPath, blogPostPath } from "@/lib/routes";
import { SITE_URL } from "@/lib/constants";
import { formatBlogDate } from "@/lib/date";
import type { Locale } from "@/i18n/routing";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };

export async function BlogListPage({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "blog" });
  const url = `${SITE_URL}${blogPath(locale)}`;
  const posts = BLOG_POSTS;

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
        image: `${SITE_URL}${post.cover}`,
        url: `${SITE_URL}${blogPostPath(locale, post.slug)}`,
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

  const [featured, ...rest] = posts;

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
            </Reveal>
          </Container>
        </Section>

        {/* ── Maqolalar ── */}
        <Section density="mid" surface="elevated" ariaLabel={t("title")}>
          <Container>
            {/* Katta karta — eng yangi maqola */}
            {featured && (
              <Reveal as="article">
                <Link
                  href={blogPostPath(locale, featured.slug)}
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
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {rest.map((post, i) => (
                  <Reveal as="article" key={post.slug} index={i + 1}>
                    <Link
                      href={blogPostPath(locale, post.slug)}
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
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
