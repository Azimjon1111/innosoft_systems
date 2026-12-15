import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { PROJECTS } from "@/content/projects";
import { JsonLd } from "@/components/seo/json-ld";
import { CONTACT, SITE_URL, absUrl } from "@/lib/constants";
import { projectsPath } from "@/lib/routes";
import type { Locale } from "@/i18n/routing";

/** Portfolio ro'yxati sahifasi — uch tilda bir xil UI, statik ma'lumot */
export async function PortfolioPage({ locale }: { locale: Locale }) {
  const t = await getTranslations("portfolio");
  const url = `${SITE_URL}${projectsPath(locale)}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      name: t("title"),
      description: t("subhead"),
      url,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title[locale],
            image: absUrl(p.image),
            creator: { "@id": `${SITE_URL}/#organization` },
          },
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader locale={locale} />
      <main id="main">
        {/* Sahifa sarlavhasi — pastki bo'shliq kichik: filtr va loyihalar darhol ko'rinsin */}
        <Section density="mid" labelledBy="portfolio-title" className="pb-8 md:pb-10">
          <Container>
            <Reveal className="max-w-3xl">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                {t("eyebrow")}
              </p>
              <h1
                id="portfolio-title"
                className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl lg:text-[56px]"
              >
                {t("title")}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-secondary md:text-[22px] md:leading-[1.55]">
                {t("subhead")}
              </p>
            </Reveal>
          </Container>
        </Section>

        {/* Filtr + grid */}
        <Section
          density="mid"
          surface="elevated"
          ariaLabel={t("title")}
          className="pt-8 md:pt-10"
        >
          <Container>
            <PortfolioGrid
              projects={PROJECTS}
              locale={locale}
              labels={{
                all: t("all"),
                counter: t("counter"),
                visit: t("visit"),
                duration: t("duration"),
                empty: t("empty"),
              }}
            />
          </Container>
        </Section>

        {/* Yakuniy CTA */}
        <Section density="mid" ariaLabel={t("ctaTitle")}>
          <Container>
            <Reveal className="proc-active relative overflow-hidden rounded-xl px-6 py-12 text-center md:px-16 md:py-16">
              <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
                {t("ctaTitle")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-secondary">
                {t("ctaDesc")}
              </p>
              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group mt-9 inline-flex h-12 items-center gap-3 rounded-md bg-primary-solid px-7 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#050816] transition-colors duration-200 hover:bg-primary-hover"
              >
                {t("ctaAction")}
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden
                />
              </a>
            </Reveal>
          </Container>
        </Section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
