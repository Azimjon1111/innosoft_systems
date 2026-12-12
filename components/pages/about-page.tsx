import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { JsonLd } from "@/components/seo/json-ld";
import { ABOUT } from "@/content/company";
import { aboutPath, contactPath, projectsPath } from "@/lib/routes";
import { CONTACT, FOUNDER, SITE_URL } from "@/lib/constants";
import { founderSchema } from "@/components/seo/schemas";
import type { Locale } from "@/i18n/routing";

const FOUNDER_UI: Record<Locale, { eyebrow: string; cta: string }> = {
  uz: { eyebrow: "Asoschi", cta: "Telegramda yozish" },
  ru: { eyebrow: "Основатель", cta: "Написать в Telegram" },
  en: { eyebrow: "Founder", cta: "Message on Telegram" },
};

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };

/** «Biz haqimizda» — E-E-A-T va brend ishonchi sahifasi */
export function AboutPage({ locale }: { locale: Locale }) {
  const c = ABOUT[locale];
  const url = `${SITE_URL}${aboutPath(locale)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${url}#webpage`,
      name: c.meta.title,
      description: c.meta.description,
      url,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: { "@id": `${SITE_URL}/#founder` },
    },
    { "@context": "https://schema.org", ...founderSchema(locale) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: c.hero.eyebrow, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="about-title">
          <Container>
            <Reveal className="max-w-4xl">
              <nav aria-label="breadcrumb" className="text-[13px] text-tertiary">
                <Link href={`/${locale}`} className="transition-colors hover:text-foreground">
                  {CRUMB_HOME[locale]}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-secondary">{c.hero.eyebrow}</span>
              </nav>
              <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                {c.hero.eyebrow}
              </p>
              <h1
                id="about-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[60px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-[22px] md:leading-[1.55]">
                {c.hero.lead}
              </p>
            </Reveal>

            {/* Jonli hisoblagichli statistika */}
            <Reveal index={1} className="mt-14">
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {c.stats.map((stat) => (
                  <div key={stat.l} className="bg-surface p-8 text-center lg:p-10">
                    <p className="text-[44px] font-semibold leading-none tracking-[-0.03em] md:text-[54px]">
                      <Counter value={Number(stat.v)} />
                      {stat.suffix}
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-secondary">{stat.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* ── Missiya ── */}
        <Section density="mid" surface="elevated" labelledBy="about-mission">
          <Container>
            <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <h2
                  id="about-mission"
                  className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-4xl"
                >
                  {c.mission.h}
                </h2>
              </Reveal>
              <div className="space-y-5 lg:col-span-8">
                {c.mission.p.map((paragraph, i) => (
                  <Reveal key={i} index={i + 1}>
                    <p className="text-[17px] leading-relaxed text-secondary md:text-[19px] md:leading-[1.7]">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* ── Asoschi ── */}
        <div id="founder" className="scroll-mt-24">
          <Section density="mid" labelledBy="about-founder">
            <Container>
              <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
                <Reveal className="lg:col-span-4">
                  <Image
                    src={FOUNDER.image}
                    alt={`${FOUNDER.name}, ${FOUNDER.jobTitle[locale]}`}
                    width={640}
                    height={640}
                    sizes="(min-width: 1024px) 360px, 70vw"
                    className="aspect-square w-full max-w-[360px] border border-line object-cover"
                  />
                </Reveal>
                <Reveal index={1} className="lg:col-span-8">
                  <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                    {FOUNDER_UI[locale].eyebrow}
                  </p>
                  <h2
                    id="about-founder"
                    className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-4xl"
                  >
                    {FOUNDER.name}
                  </h2>
                  <p className="mt-2 text-lg text-secondary">{FOUNDER.jobTitle[locale]}</p>
                  <div className="mt-5 max-w-2xl space-y-3 text-[17px] leading-relaxed text-secondary">
                    {FOUNDER.bio[locale].map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <ul className="mt-7 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                    {FOUNDER.stats[locale].map((stat) => (
                      <li key={stat.l} className="border border-line bg-surface px-4 py-3">
                        <p className="text-2xl font-semibold tracking-[-0.02em] text-foreground">{stat.v}</p>
                        <p className="mt-1 text-[13px] leading-snug text-tertiary">{stat.l}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button href={CONTACT.telegram} variant="secondary" external>
                      {FOUNDER_UI[locale].cta}
                    </Button>
                  </div>
                </Reveal>
              </div>
            </Container>
          </Section>
        </div>

        {/* ── Tamoyillar ── */}
        <Section density="mid" labelledBy="about-values">
          <Container>
            <SectionHeader id="about-values" eyebrow={c.hero.eyebrow} title={c.values.h} subhead={c.values.sub} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.values.items.map((item, i) => (
                <Reveal key={item.t} index={i}>
                  <div className="h-full border border-line bg-surface p-7">
                    <p className="text-[15px] font-medium tabular-nums text-tertiary">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-4 text-lg font-semibold leading-snug tracking-[-0.01em]">
                      {item.t}
                    </p>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-secondary">{item.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* ── Timeline ── */}
        <Section density="mid" surface="elevated" labelledBy="about-timeline">
          <Container>
            <SectionHeader
              id="about-timeline"
              eyebrow={c.hero.eyebrow}
              title={c.timeline.h}
              subhead={c.timeline.sub}
            />
            <div className="mx-auto max-w-3xl">
              <ol className="relative border-l border-line-strong pl-8">
                {c.timeline.items.map((item, i) => (
                  <Reveal as="li" key={item.y} index={Math.min(i, 3)} className="relative pb-10 last:pb-0">
                    <span
                      className="absolute -left-[37px] top-1 flex size-[18px] items-center justify-center border border-line-brand bg-bg"
                      aria-hidden
                    >
                      <span className="size-[6px] bg-accent" />
                    </span>
                    <p className="font-mono text-[13px] font-medium tracking-[0.1em] text-accent">
                      {item.y}
                    </p>
                    <p className="mt-1.5 text-xl font-semibold tracking-[-0.01em]">{item.t}</p>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-secondary">
                      {item.d}
                    </p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </Container>
        </Section>

        {/* ── Ishonch dalillari ── */}
        <Section density="mid" labelledBy="about-proof">
          <Container>
            <SectionHeader id="about-proof" eyebrow={c.hero.eyebrow} title={c.proof.h} />
            <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
              {c.proof.items.map((item, i) => (
                <Reveal key={item.t} index={i} className="flex gap-4">
                  {i === 0 ? (
                    <ShieldCheck className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  ) : (
                    <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  )}
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.01em]">{item.t}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-secondary">{item.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* ── CTA ── */}
        <Section density="mid" surface="elevated" labelledBy="about-cta">
          <Container size="narrow">
            <Reveal className="border border-line bg-surface p-8 text-center md:p-14">
              <h2 id="about-cta" className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                {c.cta.h}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-secondary">
                {c.cta.p}
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button href={contactPath(locale)}>
                  {c.cta.contact}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                <Button variant="secondary" href={projectsPath(locale)}>
                  {c.cta.portfolio}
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
