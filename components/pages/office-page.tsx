import Link from "next/link";
import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { MapEmbed } from "@/components/ui/map-embed";
import { LeadForm } from "@/components/sections/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { CONTACT_PAGE, OFFICE_PAGE } from "@/content/company";
import { contactPath, officePath, pricingPath } from "@/lib/routes";
import { CONTACT, OFFICES, OG_IMAGE, OG_LOCALE, SITE_URL, type Office } from "@/lib/constants";
import { pageTitle } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };
const PRICING_LABEL: Record<Locale, string> = {
  uz: "Xizmatlar va narxlar",
  ru: "Услуги и цены",
  en: "Services and prices",
};

export function getOffice(slug: string): Office | undefined {
  return OFFICES.find((o) => o.slug === slug);
}

/** Har bir ofis sahifasi faqat o'z tilida (aloqa → uz, kontakty → ru, contact → en) ochiladi */
export function officeStaticParams(locale: Locale) {
  return OFFICES.map((o) => ({ locale, office: o.slug }));
}

function fill(tpl: string, o: Office, locale: Locale): string {
  return tpl.replace("{name}", o.name[locale]).replace("{address}", o.address[locale]);
}

export function officeMetadata(locale: Locale, slug: string): Metadata {
  const o = getOffice(slug);
  if (!o) return {};
  const c = OFFICE_PAGE[locale];
  const url = `${SITE_URL}${officePath(locale, o.slug)}`;
  const title = `${o.name[locale]} — ${c.titleSuffix}`;
  const description = fill(c.descTpl, o, locale);
  return {
    title: pageTitle(title),
    description,
    alternates: {
      canonical: url,
      languages: {
        uz: `${SITE_URL}${officePath("uz", o.slug)}`,
        ru: `${SITE_URL}${officePath("ru", o.slug)}`,
        en: `${SITE_URL}${officePath("en", o.slug)}`,
        "x-default": `${SITE_URL}${officePath("uz", o.slug)}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Innosoft Systems",
      images: [OG_IMAGE],
      locale: OG_LOCALE[locale],
    },
    robots: { index: true, follow: true },
  };
}

/** Ofis sahifasi — lokal SEO: NAP, xarita, ish vaqti, boshqa ofislar, forma */
export function OfficePage({ locale, office }: { locale: Locale; office: Office }) {
  const c = OFFICE_PAGE[locale];
  const contact = CONTACT_PAGE[locale];
  const url = `${SITE_URL}${officePath(locale, office.slug)}`;
  const others = OFFICES.filter((o) => o.id !== office.id);
  const h1 = office.name[locale];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${url}#office`,
      name: "Innosoft Systems",
      alternateName: h1,
      url,
      image: `${SITE_URL}${OG_IMAGE.url}`,
      telephone: CONTACT.phoneDisplay.replace(/\s/g, ""),
      email: CONTACT.email,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: office.streetAddress,
        addressLocality: "Tashkent",
        ...(office.postalCode ? { postalCode: office.postalCode } : {}),
        addressCountry: "UZ",
      },
      ...(office.geo
        ? { geo: { "@type": "GeoCoordinates", latitude: office.geo.latitude, longitude: office.geo.longitude } }
        : {}),
      hasMap: office.mapHref,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "21:00",
        },
      ],
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "City", name: "Tashkent" },
      sameAs: [office.mapHref],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: CRUMB_HOME[locale], item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: c.crumbContact, item: `${SITE_URL}${contactPath(locale)}` },
        { "@type": "ListItem", position: 3, name: h1, item: url },
      ],
    },
  ];

  const cardCls = "flex items-start gap-4 border border-line bg-surface p-6";

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        <Section density="mid" labelledBy="office-title">
          <Container>
            <Reveal className="max-w-4xl">
              <nav aria-label="breadcrumb" className="text-[13px] text-tertiary">
                <Link href={`/${locale}`} className="transition-colors hover:text-foreground">
                  {CRUMB_HOME[locale]}
                </Link>
                <span className="mx-2">/</span>
                <Link href={contactPath(locale)} className="transition-colors hover:text-foreground">
                  {c.crumbContact}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-secondary">{h1}</span>
              </nav>
              <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                Innosoft Systems
              </p>
              <h1
                id="office-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[56px]"
              >
                {h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-xl md:leading-[1.6]">
                {fill(c.leadTpl, office, locale)}
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <Reveal index={0}>
                <div className={cardCls}>
                  <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.addressL}</span>
                    <address className="mt-1 text-[16px] font-semibold not-italic leading-snug">
                      {office.address[locale]}
                      {office.postalCode ? `, ${office.postalCode}` : ""}
                    </address>
                  </span>
                </div>
              </Reveal>
              <Reveal index={1}>
                <a href={CONTACT.phoneHref} className={`${cardCls} transition-colors hover:border-line-brand`}>
                  <Phone className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.phoneL}</span>
                    <span className="mt-1 block text-[17px] font-semibold">{CONTACT.phoneDisplay}</span>
                  </span>
                </a>
              </Reveal>
              <Reveal index={2}>
                <div className={cardCls}>
                  <Clock className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    <span className="block text-[13px] text-tertiary">{c.hoursL}</span>
                    <span className="mt-1 block text-[16px] font-semibold leading-snug">{c.hours}</span>
                  </span>
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>

        <Section id="contact" density="mid" surface="elevated" ariaLabel={c.mapH}>
          <Container>
            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">{c.mapH}</h2>
                <div className="mt-5 overflow-hidden border border-line">
                  <MapEmbed
                    query={office.embedQuery}
                    title={`${h1} — ${office.address[locale]}`}
                    showLabel={c.showMap}
                    note={c.mapNote}
                  />
                </div>
                <a
                  href={office.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
                >
                  {c.route}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              </Reveal>

              <Reveal index={1}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">{c.formH}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-secondary">{c.formSub}</p>
                <div className="mt-5">
                  <LeadForm />
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>

        <Section density="mid" labelledBy="office-services">
          <Container>
            <Reveal className="max-w-3xl">
              <h2 id="office-services" className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">
                {c.servicesH}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-secondary">{c.servicesP}</p>
              <Link
                href={pricingPath(locale)}
                className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
              >
                {PRICING_LABEL[locale]}
              </Link>
            </Reveal>

            <Reveal className="mt-12 max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">{c.othersH}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-secondary">{c.othersSub}</p>
            </Reveal>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((o, i) => (
                <Reveal as="li" key={o.id} index={i}>
                  <Link
                    href={officePath(locale, o.slug)}
                    className="flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-line-brand"
                  >
                    <span className="flex items-start gap-3 text-[17px] font-semibold leading-snug">
                      <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                      {o.name[locale]}
                    </span>
                    <span className="mt-3 text-[15px] leading-relaxed text-secondary">{o.address[locale]}</span>
                    <span className="mt-4 text-[15px] font-semibold text-accent">{c.seeOffice}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
            <Link
              href={contactPath(locale)}
              className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
            >
              {c.allContacts} — {contact.hero.eyebrow}
            </Link>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
