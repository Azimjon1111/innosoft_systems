import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { IndustriesShowcase, type IndustryItem } from "./industries-showcase";
import { industryPath, type industryRoutes } from "@/lib/routes";
import type { Locale } from "@/i18n/routing";

const INDUSTRY_KEYS = [
  "healthcare",
  "construction",
  "manufacturing",
  "education",
  "finance",
  "retail",
  "logistics",
  "realestate",
  "government",
] as const;

// Har sohaning alohida sahifasi (government'dan tashqari)
const PAGE_KEY: Partial<Record<(typeof INDUSTRY_KEYS)[number], keyof typeof industryRoutes>> = {
  healthcare: "klinikalar",
  construction: "qurilish",
  manufacturing: "ishlab-chiqarish",
  education: "talim",
  finance: "moliya",
  retail: "savdo",
  logistics: "logistika",
  realestate: "kochmas-mulk",
};

export async function Industries() {
  const t = await getTranslations("industries");
  const locale = (await getLocale()) as Locale;

  const items: IndustryItem[] = INDUSTRY_KEYS.map((key) => {
    const pageKey = PAGE_KEY[key];
    return {
      key,
      title: t(`items.${key}.title`),
      desc: t(`items.${key}.desc`),
      image: `/assets/img/industries/${key}.webp`,
      href: pageKey ? industryPath(locale, pageKey) : undefined,
    };
  });

  return (
    <Section id="industries" labelledBy="industries-title" density="mid" surface="elevated">
      <Container>
        <SectionHeader
          id="industries-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subhead={t("subhead")}
        />
        <Reveal>
          <IndustriesShowcase items={items} />
        </Reveal>
      </Container>
    </Section>
  );
}
