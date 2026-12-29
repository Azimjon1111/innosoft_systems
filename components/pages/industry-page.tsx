import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight, Check, Phone, Send } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/sections/lead-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/components/seo/schemas";
import { PROJECTS } from "@/content/projects";
import { industryPath, industryRoutes, servicePath, projectsPath, serviceRoutes } from "@/lib/routes";
import { CONTACT, SITE_URL } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";

const CRUMB: Record<Locale, { home: string; industries: string }> = {
  uz: { home: "Bosh sahifa", industries: "Sohalar" },
  ru: { home: "Главная", industries: "Отрасли" },
  en: { home: "Home", industries: "Industries" },
};

import type { IndustryContent } from "@/content/industries/types";

/** Barcha soha sahifalari uchun umumiy UI — "14 g'oya + daromad effekti" qolipida */
export async function IndustryPage({
  locale,
  content,
  industryKey,
}: {
  locale: Locale;
  content: Record<Locale, IndustryContent>;
  industryKey: keyof typeof industryRoutes;
}) {
  const c = content[locale];
  const crumb = CRUMB[locale];
  const url = `${SITE_URL}${industryPath(locale, industryKey)}`;
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const samples = (c.samples?.slugs ?? [])
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const schema: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: c.hero.h1,
      description: c.meta.description,
      url,
      serviceType: c.hero.eyebrow,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Uzbekistan" },
      // G'oyalar ro'yxati — xizmat tarkibi sifatida. Alohida ItemList emas:
      // u karusel deb tekshiriladi va har elementda URL talab qiladi.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: c.ideas.h,
        itemListElement: c.ideas.items.map((idea) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: idea.t, description: idea.d },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: crumb.home, item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: c.hero.h1, item: url },
      ],
    },
  ];

  if (c.faq) schema.push(faqSchema(c.faq.items) as (typeof schema)[number]);

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="rest-title">
          <Container>
            <Reveal className="max-w-4xl">
              <nav aria-label="breadcrumb" className="text-[13px] text-tertiary">
                <Link href={`/${locale}`} className="transition-colors hover:text-foreground">
                  {crumb.home}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-secondary">{c.hero.eyebrow}</span>
              </nav>

              <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                {c.hero.eyebrow}
              </p>
              <h1
                id="rest-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[60px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-[22px] md:leading-[1.55]">
                {c.hero.lead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="#ideas">
                  {c.hero.ctaPrimary}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                <Button variant="secondary" href={CONTACT.phoneHref}>
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </Button>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-tertiary">
                {c.hero.proof.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </Section>

        {/* ── Nega kerak — statistika ── */}
        <Section density="mid" surface="elevated" labelledBy="rest-why">
          <Container>
            <SectionHeader id="rest-why" eyebrow={c.hero.eyebrow} title={c.why.h} subhead={c.why.sub} />
            <Reveal>
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {c.why.stats.map((stat) => (
                  <div key={stat.l} className="bg-surface p-8 text-center lg:p-10">
                    <p className="text-[42px] font-semibold leading-none tracking-[-0.03em] md:text-[52px]">
                      {stat.v}
                    </p>
                    <p className="mt-4 text-[14px] leading-relaxed text-secondary">{stat.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal index={1}>
              <p className="mt-6 text-center text-[13px] text-tertiary">{c.why.source}</p>
            </Reveal>
          </Container>
        </Section>

        {/* ── 14 g'oya ── */}
        <Section id="ideas" density="mid" labelledBy="rest-ideas">
          <Container>
            <SectionHeader
              id="rest-ideas"
              eyebrow={c.ideas.eyebrow}
              title={c.ideas.h}
              subhead={c.ideas.sub}
            />
            <div className="space-y-6">
              {c.ideas.items.map((idea, i) => (
                <Reveal as="article" key={idea.t} index={Math.min(i, 2)}>
                  <div className="grid border border-line bg-surface transition-colors hover:border-line-brand lg:grid-cols-12">
                    {/* Matn qismi */}
                    <div className="p-8 lg:col-span-8 lg:p-10">
                      <div className="flex items-baseline gap-5">
                        <span className="text-[15px] font-medium tabular-nums text-tertiary">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-xl font-semibold leading-snug tracking-[-0.015em] md:text-[26px]">
                          {idea.t}
                        </h3>
                      </div>
                      <p className="mt-4 text-[16px] leading-relaxed text-secondary md:pl-[52px]">
                        {idea.d}
                      </p>
                      <ul className="mt-6 grid gap-x-8 gap-y-2.5 md:grid-cols-2 md:pl-[52px]">
                        {idea.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-secondary">
                            <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Daromad effekti */}
                    <div className="flex flex-col justify-center border-t border-line bg-bg-elevated p-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-10">
                      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-tertiary">
                        {c.ideas.effectLabel}
                      </p>
                      <p className="mt-3 text-[44px] font-semibold leading-none tracking-[-0.03em] md:text-[52px]">
                        {idea.metric.v}
                      </p>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-secondary">
                        {idea.metric.l}
                      </p>
                      <p className="mt-4 border-t border-line pt-4 text-[13px] leading-relaxed text-tertiary">
                        {idea.metric.note}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* ── Umumiy natijalar ── */}
        <Section density="mid" surface="elevated" labelledBy="rest-results">
          <Container>
            <SectionHeader
              id="rest-results"
              eyebrow={c.ideas.eyebrow}
              title={c.results.h}
              subhead={c.results.sub}
            />
            <Reveal>
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {c.results.stats.map((stat) => (
                  <div key={stat.l} className="bg-surface p-8 text-center lg:p-10">
                    <p className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-accent md:text-[44px]">
                      {stat.v}
                    </p>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-secondary">{stat.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* ── Aloqador xizmatlar — kontent ichki bog'lanishi ── */}
        {c.related && (
          <Section density="mid" labelledBy="rest-related">
            <Container>
              <SectionHeader
                id="rest-related"
                eyebrow={c.hero.eyebrow}
                title={c.related.h}
                align="center"
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {c.related.keys.map((key, i) => (
                  <Reveal key={key} index={i}>
                    <Link
                      href={servicePath(locale, key as keyof typeof serviceRoutes)}
                      className="group flex h-full flex-col justify-between border border-line bg-surface p-6 transition-colors hover:border-line-brand"
                    >
                      <div>
                        <p className="text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent">
                          {tNav(`svc.${key}.title`)}
                        </p>
                        <p className="mt-2 text-[14px] leading-relaxed text-tertiary">
                          {tNav(`svc.${key}.desc`)}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-5 size-4 text-tertiary transition-colors group-hover:text-accent"
                        aria-hidden
                      />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* ── Namuna loyihalar ── */}
        {samples.length > 0 && c.samples && (
          <Section density="mid" surface="elevated" labelledBy="rest-samples">
            <Container>
              <SectionHeader
                id="rest-samples"
                eyebrow={c.hero.eyebrow}
                title={c.samples.h}
                align="center"
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {samples.map((project, i) => (
                  <Reveal key={project.slug} as="article" index={i}>
                    <Link
                      href={projectsPath(locale)}
                      className="sample-tile bento-tile group relative block overflow-hidden border border-line bg-surface"
                    >
                      <span className="relative block aspect-[16/10] overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.title[locale]}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover"
                        />
                        <span className="sample-sweep" aria-hidden />
                      </span>
                      <span className="block p-6">
                        <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-tertiary">
                          {project.category?.title[locale]}
                        </span>
                        <span className="mt-2 block text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
                          {project.title[locale]}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* ── FAQ ── */}
        {c.faq && (
          <Section density="mid" labelledBy="rest-faq">
            <Container>
              <SectionHeader
                id="rest-faq"
                eyebrow={c.hero.eyebrow}
                title={c.faq.h}
                align="center"
              />
              <FaqAccordion items={c.faq.items} />
            </Container>
          </Section>
        )}

        {/* ── CTA ── */}
        <Section id="contact" density="mid" labelledBy="rest-cta">
          <Container size="narrow">
            <Reveal className="border border-line bg-surface p-8 text-center md:p-14">
              <h2 id="rest-cta" className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                {c.cta.h}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-secondary">
                {c.cta.p}
              </p>
              <div className="mx-auto mt-8 max-w-2xl text-left">
                <LeadForm />
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href={CONTACT.phoneHref}>
                  <Phone className="size-4" aria-hidden />
                  {c.cta.call}: {CONTACT.phoneDisplay}
                </Button>
                <Button variant="secondary" href={CONTACT.telegram}>
                  <Send className="size-4" aria-hidden />
                  Telegram
                </Button>
              </div>
            </Reveal>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
