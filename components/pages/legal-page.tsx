import Link from "next/link";
import { Mail, MapPin, Phone, Building2, CalendarClock, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { CONTACT, OFFICES, SITE_URL } from "@/lib/constants";
import { legalPath, LEGAL_KEYS, type LegalKey } from "@/lib/routes";
import type { Locale } from "@/i18n/routing";
import type { LegalDoc } from "@/content/legal/types";

const CRUMB_HOME: Record<Locale, string> = { uz: "Bosh sahifa", ru: "Главная", en: "Home" };

/** Footer'dagi kabi — uch huquqiy sahifaning o'zaro havolalari */
const LEGAL_LABEL: Record<LegalKey, Record<Locale, string>> = {
  privacy: {
    uz: "Maxfiylik siyosati",
    ru: "Политика конфиденциальности",
    en: "Privacy Policy",
  },
  terms: {
    uz: "Foydalanish shartlari",
    ru: "Условия использования",
    en: "Terms of Service",
  },
  cookies: { uz: "Cookie siyosati", ru: "Политика cookie", en: "Cookie Policy" },
};

/**
 * Maxfiylik / Shartlar / Cookie sahifalari uchun umumiy UI.
 * Kontent content/legal/* dan keladi.
 */
export function LegalPage({
  locale,
  docKey,
  content,
}: {
  locale: Locale;
  docKey: LegalKey;
  content: Record<Locale, LegalDoc>;
}) {
  const c = content[locale];
  const url = `${SITE_URL}${legalPath(locale, docKey)}`;
  const others = LEGAL_KEYS.filter((key) => key !== docKey);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      name: c.meta.title,
      description: c.meta.description,
      url,
      inLanguage: locale,
      dateModified: c.hero.updated,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: CRUMB_HOME[locale],
          item: `${SITE_URL}/${locale}`,
        },
        { "@type": "ListItem", position: 2, name: c.hero.h1, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* ── Hero ── */}
        <Section density="mid" labelledBy="legal-title">
          <Container>
            <Reveal className="max-w-4xl">
              <nav aria-label="breadcrumb" className="text-[13px] text-tertiary">
                <Link href={`/${locale}`} className="transition-colors hover:text-foreground">
                  {CRUMB_HOME[locale]}
                </Link>
                <span className="mx-2">/</span>
                <span className="text-secondary">{c.hero.h1}</span>
              </nav>

              <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                {c.hero.eyebrow}
              </p>
              <h1
                id="legal-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[56px]"
              >
                {c.hero.h1}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary md:text-xl md:leading-[1.6]">
                {c.hero.lead}
              </p>

              <p className="mt-8 inline-flex items-center gap-2 border border-line bg-surface px-4 py-2 text-[13px] text-tertiary">
                <CalendarClock className="size-4 text-accent" aria-hidden />
                {c.hero.updatedLabel}: <span className="text-secondary">{c.hero.updated}</span>
              </p>
            </Reveal>
          </Container>
        </Section>

        {/* ── Mundarija + matn ── */}
        <Section density="mid" surface="elevated" ariaLabel={c.hero.h1}>
          <Container>
            <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
              {/* Mundarija — kattaroq ekranlarda yopishib turadi */}
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <Reveal>
                    <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                      {c.tocTitle}
                    </p>
                    <ol className="mt-6 space-y-1 border-l border-line">
                      {c.sections.map((section, i) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="-ml-px flex gap-3 border-l border-transparent py-2 pl-5 text-[15px] leading-snug text-secondary transition-colors hover:border-line-brand hover:text-foreground"
                          >
                            <span className="w-5 shrink-0 text-[13px] tabular-nums text-tertiary">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {section.h}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </Reveal>
                </div>
              </aside>

              {/* Matn */}
              <div className="lg:col-span-8">
                <div className="space-y-14">
                  {c.sections.map((section, i) => (
                    <Reveal key={section.id} as="article" id={section.id} className="scroll-mt-28">
                      <p className="text-[13px] font-medium tabular-nums tracking-[0.14em] text-tertiary">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-[28px]">
                        {section.h}
                      </h2>

                      {section.p && (
                        <div className="mt-5 space-y-4">
                          {section.p.map((paragraph, k) => (
                            <p key={k} className="text-[17px] leading-relaxed text-secondary">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      )}

                      {section.list && (
                        <ul className="mt-6 space-y-4">
                          {section.list.map((item) => (
                            <li key={item.t} className="border-l-2 border-line-brand pl-5">
                              <p className="font-medium leading-snug">{item.t}</p>
                              {item.d && (
                                <p className="mt-1.5 text-[15px] leading-relaxed text-secondary">
                                  {item.d}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.table && (
                        <div className="mt-6 overflow-x-auto border border-line bg-surface">
                          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                            <thead>
                              <tr className="border-b border-line">
                                {section.table.head.map((cell) => (
                                  <th
                                    key={cell}
                                    scope="col"
                                    className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-tertiary"
                                  >
                                    {cell}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row) => (
                                <tr key={row[0]} className="border-b border-line last:border-0">
                                  {row.map((cell, k) => (
                                    <td
                                      key={k}
                                      className={
                                        k === 0
                                          ? "px-5 py-4 align-top font-medium"
                                          : "px-5 py-4 align-top text-secondary"
                                      }
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {section.after && (
                        <div className="mt-5 space-y-4">
                          {section.after.map((paragraph, k) => (
                            <p key={k} className="text-[17px] leading-relaxed text-secondary">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      )}

                      {section.note && (
                        <p className="mt-6 border-l-2 border-line-brand bg-surface p-5 text-[15px] leading-relaxed text-secondary">
                          {section.note}
                        </p>
                      )}
                    </Reveal>
                  ))}
                </div>

                {/* ── Aloqa ── */}
                <Reveal className="mt-16 border border-line bg-surface p-8 md:p-10">
                  <h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-[28px]">
                    {c.contact.h}
                  </h2>
                  <p className="mt-4 text-[17px] leading-relaxed text-secondary">{c.contact.p}</p>

                  <dl className="mt-8 space-y-5 text-[15px]">
                    <div className="flex items-start gap-3">
                      <Building2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                      <div>
                        <dt className="text-tertiary">{c.contact.companyLabel}</dt>
                        <dd className="mt-0.5">{c.contact.company}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                      <div>
                        <dt className="text-tertiary">{c.contact.addressLabel}</dt>
                        <dd className="mt-0.5 space-y-1">
                          {OFFICES.map((o) => (
                            <p key={o.id}>{o.address[locale]}</p>
                          ))}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                      <div>
                        <dt className="text-tertiary">{c.contact.emailLabel}</dt>
                        <dd className="mt-0.5">
                          <a href={CONTACT.emailHref} className="transition-colors hover:text-accent">
                            {CONTACT.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                      <div>
                        <dt className="text-tertiary">{c.contact.phoneLabel}</dt>
                        <dd className="mt-0.5">
                          <a href={CONTACT.phoneHref} className="transition-colors hover:text-accent">
                            {CONTACT.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </Reveal>

                {/* ── Boshqa hujjatlar ── */}
                <Reveal className="mt-12">
                  <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                    {c.related.h}
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {others.map((key) => (
                      <Link
                        key={key}
                        href={legalPath(locale, key)}
                        className="group flex items-center justify-between gap-4 border border-line bg-surface px-6 py-5 transition-colors hover:border-line-brand"
                      >
                        <span className="font-medium">{LEGAL_LABEL[key][locale]}</span>
                        <ArrowUpRight
                          className="size-4 shrink-0 text-tertiary transition-colors group-hover:text-accent"
                          aria-hidden
                        />
                      </Link>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
