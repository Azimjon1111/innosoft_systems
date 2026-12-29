import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Wallet,
  Zap,
  Target,
  Smartphone,
  BarChart3,
  Expand,
  Phone,
  Send,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/sections/lead-form";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { ServiceArticles } from "@/components/sections/service-articles";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/components/seo/schemas";
import { PROJECTS } from "@/content/projects";
import { servicePath, projectsPath, serviceRoutes } from "@/lib/routes";
import { CONTACT, SITE_URL } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "@/content/services/types";

const BENEFIT_ICONS = [Wallet, Zap, Target, Smartphone, BarChart3, Expand];

const BREADCRUMB_LABEL: Record<Locale, { home: string; services: string }> = {
  uz: { home: "Bosh sahifa", services: "Xizmatlar" },
  ru: { home: "Главная", services: "Услуги" },
  en: { home: "Home", services: "Services" },
};

/**
 * Barcha xizmat sahifalari uchun umumiy UI.
 * Kontent content/services/* dan keladi, `visual` esa har bir xizmatga
 * mos jonli illyustratsiya (SVG komponent).
 */
export function ServicePage({
  locale,
  content,
  serviceKey,
  visual,
}: {
  locale: Locale;
  content: Record<Locale, ServiceContent>;
  serviceKey: keyof typeof serviceRoutes;
  visual?: React.ReactNode;
}) {
  const c = content[locale];
  const crumb = BREADCRUMB_LABEL[locale];
  const url = `${SITE_URL}${servicePath(locale, serviceKey)}`;
  // Agar birorta tarifda aniq raqam bo'lmasa, bu narx bo'limi emas —
  // xizmat darajalari ro'yxati. Bunda "Kelishuv" yozuvi takrorlanmaydi.
  const hasPrices = c.pricing.tiers.some((tier) => /\d/.test(tier.price));
  // Namuna sifatida ko'rsatiladigan haqiqiy loyihalar
  const samples = c.samples.slugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: c.hero.h1,
    description: c.meta.description,
    url,
    serviceType: c.hero.eyebrow,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Uzbekistan" },
    // Narx diapazoni — qidiruv natijasida ko'rinishi mumkin
    ...(hasPrices ? { offers: c.pricing.tiers.map((tier) => ({
      "@type": "Offer",
      name: `${tier.name} — ${tier.tagline}`,
      description: tier.best,
      ...(/^\d/.test(tier.price)
        ? {
            price: tier.price.replace(/[^\d]/g, ""),
            priceCurrency: "UZS",
          }
        : {}),
      url,
    })) } : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // Hub sahifasi bosh sahifaga 301 bo'lgani uchun breadcrumb 2 bosqichli
    itemListElement: [
      { "@type": "ListItem", position: 1, name: crumb.home, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: c.hero.eyebrow, item: url },
    ],
  };

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="op-title">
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
                id="op-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[60px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-[22px] md:leading-[1.55]">
                {c.hero.lead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="#pricing">
                  {c.hero.ctaSecondary}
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

        {/* ── Ta'rif / SEO matn ── */}
        <Section density="mid" surface="elevated" labelledBy="op-intro">
          <Container>
            <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-12">
              <div className={visual ? "lg:col-span-6" : "lg:col-span-8"}>
                <Reveal>
                  <h2
                    id="op-intro"
                    className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-4xl"
                  >
                    {c.intro.h}
                  </h2>
                </Reveal>

                {/* Qisqa ta'rif — qidiruv natijasida ko'chirma sifatida chiqishi uchun */}
                <Reveal index={1}>
                  <div className="mt-7 border-l-2 border-line-brand bg-surface p-6">
                    <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                      {c.definition.term}
                    </p>
                    <p className="mt-3 text-[19px] font-medium leading-snug tracking-[-0.01em] md:text-[21px]">
                      {c.definition.text}
                    </p>
                  </div>
                </Reveal>

                <div className="mt-7 space-y-5">
                  {c.intro.p.map((paragraph, i) => (
                    <Reveal key={i} index={i + 2}>
                      <p className="text-[17px] leading-relaxed text-secondary">{paragraph}</p>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Jonli illyustratsiya: bir sahifali sayt tuzilishi */}
              {visual && (
                <Reveal className="lg:col-span-6 lg:pt-4">{visual}</Reveal>
              )}
            </div>
          </Container>
        </Section>

        {/* ── Qisqa afzalliklar ro'yxati ── */}
        <Section density="mid" labelledBy="op-quick">
          <Container>
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                  {c.quickWins.eyebrow}
                </p>
                <h2
                  id="op-quick"
                  className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-4xl"
                >
                  {c.quickWins.h}
                </h2>
                <p className="mt-5 text-[17px] leading-relaxed text-secondary">{c.quickWins.sub}</p>
              </Reveal>

              <Reveal className="lg:col-span-8">
                <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                  {c.quickWins.items.map((item, i) => (
                    <li
                      key={item}
                      className="qw-item flex items-center gap-3.5 border-b border-line py-4 text-[16px] font-medium"
                      style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
                    >
                      <svg
                        className="qw-check size-5 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M5 12.5 L10 17.5 L19 7"
                          stroke="url(#qw-grad)"
                          strokeWidth="2.5"
                          strokeLinecap="square"
                        />
                        <defs>
                          <linearGradient id="qw-grad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="var(--grad-a)" />
                            <stop offset="100%" stopColor="var(--grad-b)" />
                          </linearGradient>
                        </defs>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* ── Afzalliklar ── */}
        <Section density="full" labelledBy="op-benefits">
          <Container>
            <SectionHeader
              id="op-benefits"
              eyebrow={c.benefits.eyebrow}
              title={c.benefits.h}
              subhead={c.benefits.sub}
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.benefits.items.map((item, i) => {
                const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
                return (
                  <Reveal key={item.t} as="article" index={i % 3}>
                    <SpotlightCard className="group flex h-full flex-col border border-line bg-surface p-8 transition-colors duration-200 hover:bg-surface-hover">
                      <span className="spot-sheen" aria-hidden />
                      <span
                        className="grad-line inline-flex size-11 items-center justify-center"
                        aria-hidden
                      >
                        <Icon className="size-5 text-white" strokeWidth={2} />
                      </span>
                      <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{item.t}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-secondary">{item.d}</p>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* ── Kimlarga mos ── */}
        <Section density="mid" surface="elevated" labelledBy="op-audience">
          <Container>
            <SectionHeader
              id="op-audience"
              eyebrow={c.audience.eyebrow}
              title={c.audience.h}
              subhead={c.audience.sub}
              align="left"
            />
            <ul className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {c.audience.items.map((item, i) => (
                <Reveal key={item.t} as="li" index={i % 3}>
                  <span className="grad-text font-mono text-[13px] font-semibold tracking-[0.08em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.01em]">{item.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-secondary">{item.d}</p>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>

        {/* ── Ish namunalari ── */}
        <Section density="full" labelledBy="op-samples">
          <Container>
            <SectionHeader
              id="op-samples"
              eyebrow={c.samples.eyebrow}
              title={c.samples.h}
              subhead={c.samples.sub}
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
            <Reveal className="mt-12 text-center">
              <Button variant="secondary" href={projectsPath(locale)}>
                {c.samples.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </Reveal>
          </Container>
        </Section>

        {/* ── Narxlar ── */}
        <Section id="pricing" density="full" labelledBy="op-pricing">
          <Container>
            <SectionHeader
              id="op-pricing"
              eyebrow={c.pricing.eyebrow}
              title={c.pricing.h}
              subhead={c.pricing.sub}
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {c.pricing.tiers.map((tier, i) => (
                <Reveal key={tier.name} as="article" index={i}>
                  <div
                    className={
                      tier.featured
                        ? "tier-featured relative flex h-full flex-col border-2 border-line-brand bg-surface p-8"
                        : "relative flex h-full flex-col border border-line bg-surface p-8"
                    }
                  >
                    {tier.featured && (
                      <span className="grad-line absolute -top-px left-0 right-0 h-[3px]" aria-hidden />
                    )}
                    <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                      {tier.name}
                    </p>
                    <p className="mt-2 text-[15px] text-secondary">{tier.tagline}</p>

                    {hasPrices && (
                      <p className="mt-7 flex items-baseline gap-2">
                        <span className="grad-text text-[40px] font-semibold leading-none tracking-[-0.03em]">
                          {tier.price}
                        </span>
                        {tier.priceNote && (
                          <span className="text-[15px] text-tertiary">{tier.priceNote}</span>
                        )}
                      </p>
                    )}
                    <p className={hasPrices ? "mt-3 text-[14px] text-tertiary" : "mt-6 text-[14px] text-tertiary"}>
                      {tier.term}
                    </p>

                    <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-[15px] leading-relaxed">
                          <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                          <span className="text-secondary">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-7 border-t border-line pt-5 text-[14px] leading-relaxed text-tertiary">
                      {tier.best}
                    </p>
                    <Button
                      href={CONTACT.telegram}
                      external
                      variant={tier.featured ? "primary" : "secondary"}
                      className="mt-6 w-full"
                    >
                      {tier.cta}
                    </Button>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mx-auto mt-10 max-w-3xl text-center text-[14px] leading-relaxed text-tertiary">
                {c.pricing.note}
              </p>
            </Reveal>
          </Container>
        </Section>

        {/* ── Nimalar kiradi ── */}
        <Section density="mid" surface="elevated" labelledBy="op-included">
          <Container>
            <SectionHeader
              id="op-included"
              eyebrow={c.included.eyebrow}
              title={c.included.h}
              subhead={c.included.sub}
              align="left"
            />
            <ul className="grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
              {c.included.items.map((item, i) => (
                <Reveal key={item} as="li" index={i % 3}>
                  <span className="flex gap-3 border-b border-line py-4 text-[15px] leading-relaxed">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                    <span className="text-secondary">{item}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>

        {/* ── Jarayon ── */}
        <Section density="full" labelledBy="op-process">
          <Container>
            <SectionHeader
              id="op-process"
              eyebrow={c.process.eyebrow}
              title={c.process.h}
              subhead={c.process.sub}
            />
            <ol className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
              {c.process.steps.map((step, i) => (
                <Reveal key={step.t} as="li" index={i % 5}>
                  <span className="grad-line block h-[3px] w-full" aria-hidden />
                  <span className="mt-5 flex items-baseline justify-between">
                    <span className="grad-text font-mono text-[13px] font-semibold tracking-[0.08em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[13px] text-tertiary">{step.time}</span>
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em]">{step.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-secondary">{step.d}</p>
                </Reveal>
              ))}
            </ol>
          </Container>
        </Section>

        {/* ── Shu xizmatga bog'langan maqolalar ── */}
        <ServiceArticles locale={locale} serviceKey={serviceKey} />

        {/* ── FAQ ── */}
        <Section density="mid" surface="elevated" labelledBy="op-faq">
          <Container>
            <SectionHeader
              id="op-faq"
              eyebrow={c.faq.eyebrow}
              title={c.faq.h}
              subhead={c.faq.sub}
            />
            <FaqAccordion items={c.faq.items} />
          </Container>
        </Section>

        {/* ── Yakuniy CTA ── */}
        <Section id="contact" density="mid" labelledBy="op-cta">
          <Container>
            <Reveal className="proc-active relative overflow-hidden px-6 py-12 text-center md:px-16 md:py-16">
              <h2
                id="op-cta"
                className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
              >
                {c.cta.h}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-secondary">
                {c.cta.p}
              </p>
              <div className="mx-auto mt-8 max-w-2xl text-left">
                <LeadForm />
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href={CONTACT.telegram} external>
                  <Send className="size-4" aria-hidden />
                  {c.cta.secondary}
                </Button>
                <Button variant="secondary" href={CONTACT.phoneHref}>
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </Button>
              </div>
            </Reveal>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema(c.faq.items)]} />
    </>
  );
}
