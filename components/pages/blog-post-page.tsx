import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Clock, Phone, Send } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { getRelatedPosts, postSlug } from "@/content/blog";
import type { BlogPost } from "@/content/blog";
import { aboutPath, blogPath, blogPostPath, servicePath, serviceRoutes } from "@/lib/routes";
import { CONTACT, FOUNDER, SITE_URL, absUrl } from "@/lib/constants";
import { founderSchema } from "@/components/seo/schemas";
import { formatBlogDate } from "@/lib/date";
import type { Locale } from "@/i18n/routing";

/** `p` bloklaridagi `[matn](/ichki-yo'l)` belgilanishi — kontekstli ichki havola */
const INLINE_LINK = /\[([^\][]+)\]\((\/[^)\s]*)\)/g;

const plainText = (text: string) => text.replace(INLINE_LINK, "$1");

function renderInline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <Link
        key={start}
        href={match[2]}
        className="font-medium text-foreground underline decoration-line-brand decoration-2 underline-offset-4 transition-colors hover:decoration-current"
      >
        {match[1]}
      </Link>
    );
    last = start + match[0].length;
  }
  if (parts.length === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };

const AUTHOR_LABEL: Record<Locale, string> = { uz: "Muallif:", ru: "Автор:", en: "Author:" };

const UPDATED_LABEL: Record<Locale, string> = {
  uz: "Yangilandi:",
  ru: "Обновлено:",
  en: "Updated:",
};

const SERVICES_H: Record<Locale, string> = {
  uz: "Mavzuga oid xizmatlar",
  ru: "Услуги по теме",
  en: "Related services",
};

const CTA: Record<Locale, { h: string; p: string; call: string; more: string }> = {
  uz: {
    h: "Loyihangizni muhokama qilaylik",
    p: "Biznesingiz uchun sayt, mobil ilova yoki ichki tizim kerakmi? Vazifani birga aniqlashtiramiz va taxminiy narx bilan muddatni aytamiz — konsultatsiya bepul.",
    call: "Qo'ng'iroq qilish",
    more: "Boshqa maqolalar",
  },
  ru: {
    h: "Обсудим ваш проект",
    p: "Нужен сайт, мобильное приложение или внутренняя система для бизнеса? Вместе уточним задачу и назовём ориентировочную стоимость и сроки — консультация бесплатная.",
    call: "Позвонить",
    more: "Другие статьи",
  },
  en: {
    h: "Let's discuss your project",
    p: "Need a website, a mobile app or an internal system for your business? We'll scope the task together and give you an indicative price and timeline — the consultation is free.",
    call: "Call us",
    more: "More articles",
  },
};

export async function BlogPostPage({ locale, post }: { locale: Locale; post: BlogPost }) {
  const t = await getTranslations({ locale, namespace: "blog" });
  const c = post.content[locale];
  const cta = CTA[locale];
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const url = `${SITE_URL}${blogPostPath(locale, postSlug(post, locale))}`;
  const related = getRelatedPosts(post, 4);
  const services = (post.services ?? []).filter((key) => key in serviceRoutes);
  const faq = c.blocks.flatMap((block) => (block.k === "faq" ? block.items : []));
  // Til almashtirgich to'g'ri (tarjima qilingan) slug'ga olib borsin
  const alternates = {
    uz: blogPostPath("uz", postSlug(post, "uz")),
    ru: blogPostPath("ru", postSlug(post, "ru")),
    en: blogPostPath("en", postSlug(post, "en")),
  };

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: c.title,
      description: c.excerpt,
      image: absUrl(post.cover),
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: locale,
      keywords: c.keywords.join(", "),
      wordCount: c.blocks.reduce(
        (sum, block) =>
          sum + ("text" in block ? plainText(block.text).split(/\s+/).length : 0),
        c.lead.split(/\s+/).length
      ),
      articleSection: c.category,
      author: founderSchema(locale),
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": `${SITE_URL}${blogPath(locale)}#blog` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        {
          "@type": "ListItem",
          position: 2,
          name: t("eyebrow"),
          item: `${SITE_URL}${blogPath(locale)}`,
        },
        { "@type": "ListItem", position: 3, name: c.title, item: url },
      ],
    },
    ...(faq.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} alternates={alternates} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="post-title">
          <Container>
            <Reveal className="max-w-4xl">
              <nav aria-label="breadcrumb" className="text-[13px] text-tertiary">
                <Link href={`/${locale}`} className="transition-colors hover:text-foreground">
                  {CRUMB_HOME[locale]}
                </Link>
                <span className="mx-2">/</span>
                <Link href={blogPath(locale)} className="transition-colors hover:text-foreground">
                  {t("eyebrow")}
                </Link>
              </nav>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-tertiary">
                <span className="border border-line-strong px-2.5 py-1 text-[12px] font-medium uppercase tracking-[0.1em] text-secondary">
                  {c.category}
                </span>
                <Link
                  href={`${aboutPath(locale)}#founder`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Image
                    src={FOUNDER.image}
                    alt={FOUNDER.name}
                    width={24}
                    height={24}
                    className="size-6 rounded-full object-cover"
                  />
                  <span>
                    {AUTHOR_LABEL[locale]}{" "}
                    <span className="font-medium text-secondary">{FOUNDER.name}</span>
                    <span className="hidden sm:inline">, {FOUNDER.jobTitle[locale]}</span>
                  </span>
                </Link>
                <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
                {post.updated && post.updated !== post.date && (
                  <span>
                    {UPDATED_LABEL[locale]}{" "}
                    <time dateTime={post.updated}>{formatBlogDate(post.updated, locale)}</time>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden />
                  {post.readingMinutes} {t("readTime")}
                </span>
              </div>

              <h1
                id="post-title"
                className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-[44px] lg:text-[52px]"
              >
                {c.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-secondary md:text-xl md:leading-[1.6]">
                {c.lead}
              </p>
            </Reveal>

            <Reveal className="mt-12">
              <div className="relative aspect-[16/10] overflow-hidden border border-line">
                <Image
                  src={post.cover}
                  alt={c.coverAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1120px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* ── Matn ── */}
        <Section density="mid" surface="elevated" ariaLabel={c.title}>
          <Container>
            <div className="mx-auto max-w-3xl">
              {c.blocks.map((block, i) => {
                if (block.k === "h2") {
                  return (
                    <Reveal key={i} className="mt-14 first:mt-0">
                      <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-[30px]">
                        {block.text}
                      </h2>
                    </Reveal>
                  );
                }

                if (block.k === "p") {
                  return (
                    <Reveal key={i} className="mt-6 first:mt-0">
                      <p className="text-[17px] leading-relaxed text-secondary md:text-[18px] md:leading-[1.75]">
                        {renderInline(block.text)}
                      </p>
                    </Reveal>
                  );
                }

                if (block.k === "list") {
                  const ListTag = block.ordered ? "ol" : "ul";
                  return (
                    <Reveal key={i} className="mt-8">
                      <ListTag className="space-y-5">
                        {block.items.map((item, n) => (
                          <li
                            key={`${n}-${item.t}`}
                            className={
                              block.ordered ? "flex gap-4" : "border-l-2 border-line-brand pl-5"
                            }
                          >
                            {block.ordered && (
                              <span
                                className="grad-text shrink-0 text-[17px] font-semibold tabular-nums leading-snug"
                                aria-hidden
                              >
                                {String(n + 1).padStart(2, "0")}
                              </span>
                            )}
                            <div>
                              <p className="text-[17px] font-medium leading-snug">{item.t}</p>
                              {item.d && (
                                <p className="mt-2 text-[16px] leading-relaxed text-secondary">
                                  {item.d}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ListTag>
                    </Reveal>
                  );
                }

                if (block.k === "note") {
                  return (
                    <Reveal key={i} className="mt-10">
                      <aside className="border border-line border-l-2 border-l-line-brand bg-surface p-6 md:p-7">
                        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                          {block.label}
                        </p>
                        <p className="mt-3 text-[17px] leading-relaxed">{block.text}</p>
                      </aside>
                    </Reveal>
                  );
                }

                if (block.k === "faq") {
                  return (
                    <Reveal key={i} className="mt-8">
                      <FaqAccordion items={block.items} />
                    </Reveal>
                  );
                }

                if (block.k === "img") {
                  return (
                    <Reveal key={i} className="mt-12">
                      <figure>
                        <div className="relative aspect-[16/10] overflow-hidden border border-line">
                          <Image
                            src={block.src}
                            alt={block.alt}
                            fill
                            sizes="(min-width: 1024px) 768px, 100vw"
                            className="object-cover"
                          />
                        </div>
                        {block.caption && (
                          <figcaption className="mt-3 text-[14px] leading-relaxed text-tertiary">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    </Reveal>
                  );
                }

                if (block.k === "quote") {
                  return (
                    <Reveal key={i} className="mt-12">
                      <blockquote className="border-l-2 border-line-brand bg-surface p-7 text-[20px] font-medium leading-snug tracking-[-0.01em] md:text-[22px]">
                        {block.text}
                      </blockquote>
                    </Reveal>
                  );
                }

                if (block.k === "links") {
                  return (
                    <Reveal key={i} className="mt-10">
                      <div className="border border-line bg-surface p-6">
                        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                          {block.h}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-3">
                          {block.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                className="inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-line-brand hover:text-accent"
                              >
                                {item.label}
                                <ArrowUpRight className="size-3.5 text-tertiary" aria-hidden />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  );
                }

                return (
                  <Reveal key={i} className="mt-12">
                    <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
                      {block.items.map((stat) => (
                        <div key={stat.l} className="bg-surface p-7 text-center">
                          <p className="text-[34px] font-semibold tracking-[-0.03em] md:text-[40px]">
                            {stat.v}
                          </p>
                          <p className="mt-2 text-[14px] leading-relaxed text-tertiary">{stat.l}</p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                );
              })}

              {/* ── Mavzuga oid xizmatlar ── */}
              {services.length > 0 && (
                <Reveal className="mt-14">
                  <div className="border border-line bg-surface p-6">
                    <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                      {SERVICES_H[locale]}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-3">
                      {services.map((key) => (
                        <li key={key}>
                          <Link
                            href={servicePath(locale, key)}
                            className="inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-line-brand hover:text-accent"
                          >
                            {tNav(`svc.${key}.title`)}
                            <ArrowUpRight className="size-3.5 text-tertiary" aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {/* ── CTA ── */}
              <Reveal className="mt-16 border border-line bg-surface p-8 md:p-10">
                <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">
                  {cta.h}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-secondary">{cta.p}</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href={CONTACT.phoneHref}>
                    <Phone className="size-4" aria-hidden />
                    {CONTACT.phoneDisplay}
                  </Button>
                  <Button variant="secondary" href={CONTACT.telegram}>
                    <Send className="size-4" aria-hidden />
                    Telegram
                  </Button>
                </div>
              </Reveal>

              {/* ── Boshqa maqolalar ── */}
              {related.length > 0 && (
                <Reveal className="mt-14">
                  <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                    {cta.more}
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        href={blogPostPath(locale, postSlug(item, locale))}
                        className="group flex items-start justify-between gap-4 border border-line bg-surface px-6 py-5 transition-colors hover:border-line-brand"
                      >
                        <span className="text-[15px] font-medium leading-snug">
                          {item.content[locale].title}
                        </span>
                        <ArrowUpRight
                          className="mt-0.5 size-4 shrink-0 text-tertiary transition-colors group-hover:text-accent"
                          aria-hidden
                        />
                      </Link>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
