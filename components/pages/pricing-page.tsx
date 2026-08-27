import Link from "next/link";
import { ArrowUpRight, Info, MapPin, Phone, Send } from "lucide-react";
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
import { PRICING } from "@/content/pricing";
import { servicePath, pricingPath } from "@/lib/routes";
import { CONTACT, SITE_URL } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };
const TH: Record<Locale, { svc: string; price: string; time: string }> = {
  uz: { svc: "Xizmat", price: "Narx (dan)", time: "Muddat" },
  ru: { svc: "Услуга", price: "Цена (от)", time: "Срок" },
  en: { svc: "Service", price: "Price (from)", time: "Timeline" },
};

/** Jamlovchi narxlar sahifasi — barcha xizmatlarga ichki hub */
export function PricingPage({ locale }: { locale: Locale }) {
  const c = PRICING[locale];
  const th = TH[locale];
  const url = `${SITE_URL}${pricingPath(locale)}`;

  const schema: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: c.meta.title,
      description: c.meta.description,
      url,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: c.hero.eyebrow, item: url },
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
        <Section density="mid" labelledBy="pr-title">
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
                id="pr-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[56px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-xl md:leading-[1.6]">
                {c.hero.lead}
              </p>
              <p className="mt-7 flex max-w-2xl items-start gap-3 border border-line bg-surface p-4 text-[14px] leading-relaxed text-secondary">
                <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {c.note}
              </p>
            </Reveal>
          </Container>
        </Section>

        {/* ── Narx jadvallari ── */}
        <Section density="mid" surface="elevated" ariaLabel={c.hero.h1}>
          <Container>
            <div className="space-y-14">
              {c.groups.map((group, gi) => (
                <Reveal key={group.h} index={Math.min(gi, 2)}>
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">
                    {group.h}
                  </h2>
                  <div className="mt-5 overflow-x-auto border border-line bg-surface">
                    <table className="w-full min-w-[720px] border-collapse text-left">
                      <thead>
                        <tr className="border-b border-line">
                          <th scope="col" className="px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-tertiary">
                            {th.svc}
                          </th>
                          <th scope="col" className="w-[180px] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-tertiary">
                            {th.price}
                          </th>
                          <th scope="col" className="w-[140px] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-tertiary">
                            {th.time}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.rows.map((row) => (
                          <tr key={row.key} className="group border-b border-line transition-colors last:border-0 hover:bg-surface-hover">
                            <td className="px-6 py-5">
                              <Link href={servicePath(locale, row.key)} className="block">
                                <span className="inline-flex items-center gap-2 text-[16px] font-semibold transition-colors group-hover:text-accent">
                                  {row.name}
                                  <ArrowUpRight className="size-3.5 text-tertiary" aria-hidden />
                                </span>
                                <span className="mt-1 block text-[13.5px] leading-relaxed text-tertiary">
                                  {row.d}
                                </span>
                              </Link>
                            </td>
                            <td className="px-6 py-5 align-top text-[16px] font-semibold tabular-nums">
                              {row.from}
                            </td>
                            <td className="px-6 py-5 align-top text-[14px] text-secondary">{row.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* IT konsalting */}
            <Reveal className="mt-14 grid gap-6 border border-line bg-surface p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">{c.consulting.h}</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-secondary">
                  {c.consulting.p}
                </p>
              </div>
              <div className="flex gap-4">
                {c.consulting.items.map((item) => (
                  <div key={item.t} className="border border-line bg-bg px-6 py-4 text-center">
                    <p className="inline-flex items-center gap-1.5 text-[13px] text-tertiary">
                      <MapPin className="size-3.5" aria-hidden />
                      {item.t}
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.02em]">{item.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* ── FAQ ── */}
        <Section density="mid" labelledBy="pr-faq">
          <Container>
            <SectionHeader id="pr-faq" eyebrow={c.hero.eyebrow} title={c.faq.h} align="center" />
            <FaqAccordion items={c.faq.items} />
          </Container>
        </Section>

        {/* ── CTA + forma ── */}
        <Section density="mid" surface="elevated" labelledBy="pr-cta">
          <Container size="narrow">
            <Reveal className="text-center">
              <h2 id="pr-cta" className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                {c.cta.h}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-secondary">
                {c.cta.p}
              </p>
            </Reveal>
            <Reveal index={1} className="mt-8">
              <LeadForm />
            </Reveal>
            <Reveal index={2} className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Button variant="secondary" href={CONTACT.phoneHref}>
                <Phone className="size-4" aria-hidden />
                {CONTACT.phoneDisplay}
              </Button>
              <Button variant="secondary" href={CONTACT.telegram}>
                <Send className="size-4" aria-hidden />
                Telegram
              </Button>
            </Reveal>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
