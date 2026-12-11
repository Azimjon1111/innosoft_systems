import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { getPostsForService, postSlug } from "@/content/blog";
import { blogPostPath } from "@/lib/routes";
import type { Locale } from "@/i18n/routing";

const COPY: Record<Locale, { eyebrow: string; title: string; subhead: string }> = {
  uz: {
    eyebrow: "Blog",
    title: "Shu xizmat bo'yicha maqolalar",
    subhead: "Qaror qabul qilishdan oldin o'qib chiqishga arziydigan amaliy qo'llanmalar.",
  },
  ru: {
    eyebrow: "Блог",
    title: "Статьи по этой услуге",
    subhead: "Практические материалы, которые стоит прочитать до принятия решения.",
  },
  en: {
    eyebrow: "Blog",
    title: "Articles about this service",
    subhead: "Practical guides worth reading before you decide.",
  },
};

/** Xizmat sahifasidan shu xizmatga bog'langan maqolalarga havolalar (klasterning qaytish yo'li) */
export function ServiceArticles({ locale, serviceKey }: { locale: Locale; serviceKey: string }) {
  const posts = getPostsForService(serviceKey, 9);
  if (posts.length < 2) return null;
  const copy = COPY[locale];

  return (
    <Section density="mid" labelledBy="op-articles">
      <Container>
        <SectionHeader id="op-articles" eyebrow={copy.eyebrow} title={copy.title} subhead={copy.subhead} />
        <ul className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => {
            const c = post.content[locale];
            return (
              <Reveal as="li" key={post.slug} index={i} className="bg-surface">
                <Link
                  href={blogPostPath(locale, postSlug(post, locale))}
                  className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-surface-hover"
                >
                  <h3 className="flex items-start justify-between gap-3 text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent">
                    {c.title}
                    <ArrowUpRight
                      className="mt-0.5 size-4 shrink-0 text-tertiary transition-colors group-hover:text-accent"
                      aria-hidden
                    />
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-secondary">{c.excerpt}</p>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
