import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Phone, Send } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { LeadForm } from "@/components/sections/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/components/seo/schemas";
import { ORDER_SITE } from "@/content/services/order-site";
import { servicePath } from "@/lib/routes";
import { CONTACT, SITE_URL } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };

/** «Sayt buyurtma berish» — mega-menyu CTA'si olib keladigan konversiya sahifasi */
export function OrderPage({ locale }: { locale: Locale }) {
  const c = ORDER_SITE[locale];
  const url = `${SITE_URL}${servicePath(locale, "sayt-buyurtma")}`;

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
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: c.hero.h1, item: url },
      ],
    },
    faqSchema(c.faq.items),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="order-title">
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
                id="order-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[60px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-[22px] md:leading-[1.55]">
                {c.hero.lead}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href={CONTACT.phoneHref}>
                  <Phone className="size-4" aria-hidden />
                  {c.hero.call}: {CONTACT.phoneDisplay}
                </Button>
                <Button variant="secondary" href={CONTACT.telegram}>
                  <Send className="size-4" aria-hidden />
                  Telegram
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

        {/* ── Jarayon ── */}
        <Section density="mid" surface="elevated" labelledBy="order-steps">
          <Container>
            <SectionHeader id="order-steps" eyebrow={c.hero.eyebrow} title={c.steps.h} subhead={c.steps.sub} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.steps.items.map((step, i) => (
                <Reveal key={step.t} index={i}>
                  <div className="h-full border border-line bg-surface p-7">
                    <p className="text-[15px] font-medium tabular-nums text-tertiary">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-4 text-lg font-semibold tracking-[-0.01em]">{step.t}</p>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-secondary">{step.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* ── Sayt turlari va narxlar ── */}
        <Section density="mid" labelledBy="order-types">
          <Container>
            <SectionHeader id="order-types" eyebrow={c.hero.eyebrow} title={c.types.h} subhead={c.types.sub} />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {c.types.items.map((item, i) => (
                <Reveal key={item.key} index={Math.min(i, 2)}>
                  <Link
                    href={servicePath(locale, item.key)}
                    className="group flex h-full flex-col justify-between border border-line bg-surface p-7 transition-colors hover:border-line-brand"
                  >
                    <div>
                      <p className="text-xl font-semibold tracking-[-0.015em] transition-colors group-hover:text-accent">
                        {item.name}
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-secondary">{item.d}</p>
                    </div>
                    <div className="mt-7 flex items-end justify-between gap-4 border-t border-line pt-5">
                      <div>
                        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-tertiary">
                          {c.types.fromLabel}
                        </p>
                        <p className="mt-1 text-2xl font-semibold tracking-[-0.02em]">{item.from}</p>
                      </div>
                      <ArrowUpRight
                        className="mb-1 size-5 shrink-0 text-tertiary transition-colors group-hover:text-accent"
                        aria-hidden
                      />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* ── Nega biz ── */}
        <Section density="mid" surface="elevated" labelledBy="order-why">
          <Container>
            <SectionHeader id="order-why" eyebrow={c.hero.eyebrow} title={c.why.h} />
            <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
              {c.why.items.map((item, i) => (
                <Reveal key={item.t} index={i} className="flex gap-4">
                  <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="text-lg font-semibold tracking-[-0.01em]">{item.t}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-secondary">{item.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* ── FAQ ── */}
        <Section density="mid" labelledBy="order-faq">
          <Container>
            <SectionHeader id="order-faq" eyebrow={c.hero.eyebrow} title={c.faq.h} align="center" />
            <FaqAccordion items={c.faq.items} />
          </Container>
        </Section>

        {/* ── CTA ── */}
        <Section id="contact" density="mid" surface="elevated" labelledBy="order-cta">
          <Container size="narrow">
            <Reveal className="border border-line bg-surface p-8 text-center md:p-14">
              <h2 id="order-cta" className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                {c.cta.h}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-secondary">
                {c.cta.p}
              </p>
              <div className="mx-auto mt-9 max-w-xl text-left">
                <LeadForm variant="bare" />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Button variant="secondary" href={CONTACT.phoneHref}>
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </Button>
                <Button variant="secondary" href={CONTACT.telegram}>
                  <Send className="size-4" aria-hidden />
                  Telegram
                  <ArrowRight className="size-4" aria-hidden />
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
