import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { MapEmbed } from "@/components/ui/map-embed";
import { LeadForm } from "@/components/sections/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { CONTACT_PAGE, OFFICE_PAGE } from "@/content/company";
import { contactPath, officePath } from "@/lib/routes";
import { CONTACT, OFFICES, SITE_URL } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };
const MAPS_LINK = "https://maps.app.goo.gl/ChX199cr3tXeJJcQ8";

/** «Aloqa» — NAP, xarita va lead-forma (lokal SEO poydevori) */
export function ContactPage({ locale }: { locale: Locale }) {
  const c = CONTACT_PAGE[locale];
  const url = `${SITE_URL}${contactPath(locale)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": `${url}#webpage`,
      name: c.meta.title,
      description: c.meta.description,
      url,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: c.hero.eyebrow, item: url },
      ],
    },
  ];

  const cardCls =
    "flex items-start gap-4 border border-line bg-surface p-6 transition-colors hover:border-line-brand";

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="contact-title">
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
                id="contact-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[56px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-xl md:leading-[1.6]">
                {c.hero.lead}
              </p>
            </Reveal>

            {/* NAP kartalari */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Reveal index={0}>
                <a href={CONTACT.phoneHref} className={cardCls}>
                  <Phone className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.cards.phoneL}</span>
                    <span className="mt-1 block text-[17px] font-semibold">{CONTACT.phoneDisplay}</span>
                    <span className="mt-1 block text-[13px] text-tertiary">{c.cards.phoneD}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal index={1}>
                <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" className={cardCls}>
                  <Send className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.cards.tgL}</span>
                    <span className="mt-1 block text-[17px] font-semibold">@innosoft_systems</span>
                    <span className="mt-1 block text-[13px] text-tertiary">{c.cards.tgD}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal index={2}>
                <a href={CONTACT.emailHref} className={cardCls}>
                  <Mail className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.cards.mailL}</span>
                    <span className="mt-1 block break-all text-[16px] font-semibold">{CONTACT.email}</span>
                    <span className="mt-1 block text-[13px] text-tertiary">{c.cards.mailD}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal index={3}>
                <div className={cardCls}>
                  <Clock className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.cards.hoursL}</span>
                    <span className="mt-1 block text-[16px] font-semibold leading-snug">{c.cards.hours}</span>
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Uchta ofis */}
            <Reveal className="mt-14 max-w-3xl">
              <h2 id="offices-title" className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">
                {c.offices.h}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-secondary">{c.offices.sub}</p>
            </Reveal>
            <ul aria-labelledby="offices-title" className="mt-6 grid gap-4 md:grid-cols-3">
              {OFFICES.map((o, i) => (
                <Reveal as="li" key={o.id} index={i}>
                  <div className="flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-line-brand">
                    <h3 className="flex items-start gap-3 text-[17px] font-semibold leading-snug">
                      <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                      {o.name[locale]}
                    </h3>
                    <address className="mt-3 text-[15px] not-italic leading-relaxed text-secondary">
                      {o.address[locale]}
                    </address>
                    <p className="mt-3 flex items-center gap-2 text-[14px] text-tertiary">
                      <Clock className="size-4 shrink-0 text-accent" aria-hidden />
                      {c.cards.hours}
                    </p>
                    <a
                      href={o.mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 pt-1 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
                    >
                      {c.offices.open}
                      <ExternalLink className="size-4" aria-hidden />
                    </a>
                    <Link
                      href={officePath(locale, o.slug)}
                      className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
                    >
                      {OFFICE_PAGE[locale].seeOffice}
                    </Link>
                  </div>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>

        {/* ── Xarita + forma ── */}
        <Section id="contact" density="mid" surface="elevated" ariaLabel={c.map.h}>
          <Container>
            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">{c.map.h}</h2>
                <p className="mt-2 flex items-start gap-2 text-[15px] leading-relaxed text-secondary">
                  <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                  {CONTACT.address[locale]}
                </p>
                <div className="mt-5 overflow-hidden border border-line">
                  <MapEmbed
                    query={OFFICES[0].embedQuery}
                    title={c.map.h}
                    showLabel={OFFICE_PAGE[locale].showMap}
                    note={OFFICE_PAGE[locale].mapNote}
                  />
                </div>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
                >
                  {c.map.open}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              </Reveal>

              <Reveal index={1}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">{c.form.h}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-secondary">{c.form.sub}</p>
                <div className="mt-5">
                  <LeadForm />
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
