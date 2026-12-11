import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { BLOG_POSTS, postSlug } from "@/content/blog";
import { blogPath, blogPostPath } from "@/lib/routes";
import { formatBlogDate } from "@/lib/date";
import type { Locale } from "@/i18n/routing";

export async function BlogPreview({ locale }: { locale: Locale }) {
  const t = await getTranslations("blog");
  const posts = BLOG_POSTS.slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <Section id="blog" labelledBy="blog-title" density="mid">
      <Container>
        <SectionHeader
          id="blog-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subhead={t("subhead")}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post, i) => {
            const c = post.content[locale];
            return (
              <Reveal as="article" key={post.slug} index={i}>
                <Link
                  href={blogPostPath(locale, postSlug(post, locale))}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition-colors duration-200 hover:border-line-strong"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={post.cover}
                      alt={c.coverAlt}
                      fill
                      sizes="(min-width: 768px) 400px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-[15px] leading-relaxed text-secondary">
                      {c.excerpt}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-tertiary">
                      <span>{formatBlogDate(post.date, locale)}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5" aria-hidden />
                        {post.readingMinutes} {t("readTime")}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            href={blogPath(locale)}
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
          >
            {t("viewAll")}
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
