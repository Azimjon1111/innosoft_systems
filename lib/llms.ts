import { SITE_URL, CONTACT, FOUNDING_YEAR, FOUNDER, OFFICES } from "@/lib/constants";
import { routing, type Locale } from "@/i18n/routing";
import {
  BUILT_SERVICES,
  BUILT_INDUSTRIES,
  LEGAL_KEYS,
  servicePath,
  industryPath,
  projectsPath,
  pricingPath,
  aboutPath,
  contactPath,
  officePath,
  blogPath,
  blogPostPath,
  legalPath,
  type BuiltServiceKey,
} from "@/lib/routes";
import { SERVICE_CONTENT, INDUSTRY_CONTENT } from "@/lib/catalog";
import { PRICING_TH, parsePrice, pricingRow } from "@/lib/pricing";
import { PRICING } from "@/content/pricing";
import { ABOUT, CONTACT_PAGE } from "@/content/company";
import { ORDER_SITE } from "@/content/services/order-site";
import { PROJECTS } from "@/content/projects";
import { BLOG_POSTS, postSlug } from "@/content/blog";
import uz from "@/messages/uz.json";
import ru from "@/messages/ru.json";
import en from "@/messages/en.json";

/**
 * /llms.txt va /llms-full.txt matnini kod ma'lumotlaridan yig'adi.
 *
 * Qoidalar:
 *  — sonlar (xizmatlar, sohalar, loyihalar, maqolalar) qo'lda yozilmaydi, hisoblanadi;
 *  — manzillar sitemap bilan bir xil funksiyalardan (lib/routes.ts) olinadi;
 *  — narxlar FAQAT narxlar jadvalidan (content/pricing.ts) olinadi: xizmat
 *    sahifalaridan ko'chiriladigan matnda summa uchrasa, o'sha bo'lak tashlab ketiladi;
 *  — aloqa uchun rasmiy telefon va aloqa sahifasi ko'rsatiladi.
 */

const MESSAGES = { uz, ru, en };
const LANG_NAME: Record<Locale, string> = { uz: "O'zbekcha", ru: "Русский", en: "English" };
const abs = (path: string) => `${SITE_URL}${path}`;

/** Matnda pul summasi bormi (mln/млн/so'm/сум/UZS/$ ...) */
const PRICE_RE =
  /\d[\d\s.,]*\s?(?:mln|млн|million|ming|тыс|so['ʻ’`]m|сум|UZS|USD)|[$€]\s?\d|\d\s?[$€]|\d{1,3}(?:[\s ]\d{3}){2,}/i;
const hasPrice = (text: string) => PRICE_RE.test(text);
/** Summa uchramasa matnni, aks holda bo'sh qiymat qaytaradi */
const priceFree = (text: string | undefined) => (text && !hasPrice(text) ? text : undefined);

const serviceName = (locale: Locale, key: BuiltServiceKey) => MESSAGES[locale].nav.svc[key].title;

/** Xizmatning bir gaplik ta'rifi — narxsiz */
function serviceSummary(locale: Locale, key: BuiltServiceKey): string {
  if (key === "sayt-buyurtma") {
    return priceFree(ORDER_SITE[locale].hero.lead) ?? MESSAGES[locale].nav.svc[key].desc;
  }
  return priceFree(SERVICE_CONTENT[key][locale].definition.text) ?? MESSAGES[locale].nav.svc[key].desc;
}

/** "4M UZS (4,000,000 UZS)" — jadvaldagi matn va uning aniq soni */
function priceWithNumber(display: string): string {
  const p = parsePrice(display);
  if (!p || p.currency !== "UZS") return display;
  return `${display} (${p.amount.toLocaleString("en-US")} UZS)`;
}

/**
 * Jadval qatorining narx va muddati: "Price (from): 4M UZS (4,000,000 UZS) · Timeline: 1–2 weeks".
 * Summa bo'lmasa ("On request") sarlavhadagi "(from)" tashlanadi: "Price: On request".
 */
function priceAndTime(locale: Locale, row: { from: string; time: string }): string {
  const th = PRICING_TH[locale];
  const label = parsePrice(row.from) ? th.price : th.price.replace(/\s*\(.*\)$/, "");
  return `${label}: ${priceWithNumber(row.from)} · ${th.time}: ${row.time}`;
}

/** Xizmatning narx satri — faqat narxlar jadvalidan; jadvalda yo'q bo'lsa undefined */
function servicePriceLine(locale: Locale, key: BuiltServiceKey): string | undefined {
  const row = pricingRow(locale, key);
  if (row) return `${priceAndTime(locale, row)}. ${row.d}`;
  if (key === "it-konsalting") {
    const c = PRICING[locale].consulting;
    return `${c.h}: ${c.items.map((i) => `${i.t} — ${i.v}`).join("; ")}`;
  }
  return undefined;
}

/** Boshqa tillardagi manzillar: "([O'zbekcha](…) · [Русский](…))" */
function alternates(path: (l: Locale) => string, current: Locale): string {
  const links = routing.locales
    .filter((l) => l !== current)
    .map((l) => `[${LANG_NAME[l]}](${abs(path(l))})`);
  return `(${links.join(" · ")})`;
}

function stat(s: { v: string; suffix?: string; l: string }): string {
  return `${s.v}${s.suffix ?? ""} ${s.l.charAt(0).toLowerCase()}${s.l.slice(1)}`;
}

const counts = () => ({
  services: BUILT_SERVICES.length,
  industries: BUILT_INDUSTRIES.length,
  projects: PROJECTS.length,
  posts: BLOG_POSTS.length,
});

// ───────────────────────────── /llms.txt ─────────────────────────────

export function buildLlmsTxt(): string {
  const L: Locale = "en";
  const n = counts();
  const about = ABOUT[L];
  const pricing = PRICING[L];
  const contact = CONTACT_PAGE[L];
  const out: string[] = [];

  out.push("# Innosoft Systems", "");
  out.push(`> ${about.hero.lead}`, "");
  out.push(
    `Innosoft Systems (${SITE_URL}) publishes every page in Uzbek (uz), Russian (ru) and English (en). ` +
      `Links below point to the English page; the Uzbek and Russian versions follow in brackets. ` +
      `All URLs match ${SITE_URL}/sitemap.xml. A longer version with page content is at ${SITE_URL}/llms-full.txt.`,
    ""
  );

  out.push("## Key facts", "");
  out.push("- Brand name: Innosoft Systems");
  out.push(`- Founder: ${FOUNDER.name}, ${FOUNDER.jobTitle[L]}`);
  out.push(`- Offices (${OFFICES.length}, Tashkent): ${OFFICES.map((o) => `${o.name[L]} — ${o.address[L]}`).join("; ")}`);
  out.push(`- In business since ${FOUNDING_YEAR}: ${about.timeline.items.map((i) => `${i.y} — ${i.t}`).join("; ")}`);
  out.push(`- In numbers: ${about.stats.map(stat).join("; ")}`);
  out.push(
    `- On this site: ${n.services} service pages, ${n.industries} industry solution pages, ` +
      `${n.projects} published portfolio projects, ${n.posts} blog articles`
  );
  out.push("- Working languages: Uzbek, Russian, English", "");

  out.push("## Company", "");
  out.push(`- [Home](${abs(`/${L}`)}): ${MESSAGES[L].meta.description} ${alternates((l) => `/${l}`, L)}`);
  out.push(`- [About](${abs(aboutPath(L))}): ${about.meta.description} ${alternates(aboutPath, L)}`);
  out.push(
    `- [Pricing](${abs(pricingPath(L))}): ${pricing.hero.lead} ${alternates(pricingPath, L)}`
  );
  out.push(
    `- [Portfolio](${abs(projectsPath(L))}): ${n.projects} published projects. ${MESSAGES[L].portfolio.subhead} ${alternates(projectsPath, L)}`
  );
  out.push(`- [Blog](${abs(blogPath(L))}): ${n.posts} articles. ${alternates(blogPath, L)}`);
  out.push(`- [Contact](${abs(contactPath(L))}): ${contact.hero.lead} ${alternates(contactPath, L)}`, "");

  out.push(`## Services (${n.services} pages)`, "");
  for (const key of BUILT_SERVICES) {
    const row = pricingRow(L, key);
    const price = row ? ` ${priceAndTime(L, row)}.` : "";
    out.push(
      `- [${serviceName(L, key)}](${abs(servicePath(L, key))}): ${serviceSummary(L, key)}${price} ${alternates(
        (l) => servicePath(l, key),
        L
      )}`
    );
  }
  out.push("");

  out.push(`## Industry solutions (${n.industries} pages)`, "");
  for (const key of BUILT_INDUSTRIES) {
    const c = INDUSTRY_CONTENT[key][L];
    const desc = priceFree(c.meta.description) ?? priceFree(c.hero.lead) ?? "";
    out.push(
      `- [${c.hero.h1}](${abs(industryPath(L, key))}): ${desc} ${alternates((l) => industryPath(l, key), L)}`
    );
  }
  out.push("");

  out.push("## Pricing", "");
  out.push(
    `Starting prices exactly as published on the pricing page (${abs(pricingPath(L))}); UZS is the Uzbekistani so'm. ${pricing.note}`,
    ""
  );
  for (const group of pricing.groups) {
    out.push(`### ${group.h}`, "");
    for (const row of group.rows) {
      out.push(`- ${row.name} — ${priceAndTime(L, row)}. ${row.d}`);
    }
    out.push("");
  }
  out.push(`### ${pricing.consulting.h}`, "");
  out.push(pricing.consulting.p, "");
  for (const item of pricing.consulting.items) out.push(`- ${item.t} — ${item.v}`);
  out.push("");

  out.push("## Contact", "");
  out.push(`- ${contact.cards.phoneL}: ${CONTACT.phoneDisplay}`);
  out.push(
    `- Contact page and request form: ${abs(contactPath(L))} ${alternates(contactPath, L)}`
  );
  for (const o of OFFICES) {
    out.push(`- ${contact.cards.addrL} — ${o.name[L]}: ${o.address[L]}, Uzbekistan — ${abs(officePath(L, o.slug))}`);
  }
  out.push(`- ${contact.cards.hoursL}: ${contact.cards.hours}`, "");

  out.push("## Optional", "");
  out.push(`- [llms-full.txt](${SITE_URL}/llms-full.txt): company facts, pricing and the content of every service and industry page in English, Uzbek and Russian`);
  out.push(`- [Sitemap](${SITE_URL}/sitemap.xml): all indexable URLs in three languages`);
  for (const key of LEGAL_KEYS) {
    out.push(`- [${MESSAGES[L].footer[key]}](${abs(legalPath(L, key))}) ${alternates((l) => legalPath(l, key), L)}`);
  }
  out.push("", "### Recent blog articles", "");
  for (const post of BLOG_POSTS.slice(0, 10)) {
    out.push(
      `- [${post.content[L].title}](${abs(blogPostPath(L, postSlug(post, L)))}) — ${post.updated ?? post.date}`
    );
  }
  out.push("");

  return out.join("\n");
}

// ─────────────────────────── /llms-full.txt ───────────────────────────

const FAQ_PER_PAGE = 3;

/** Savol-javoblardan summa uchramaydigan dastlabki bir nechtasi */
function pickFaq(items: { q: string; a: string }[]): { q: string; a: string }[] {
  return items.filter((i) => !hasPrice(i.q) && !hasPrice(i.a)).slice(0, FAQ_PER_PAGE);
}

function pushFaq(out: string[], heading: string, items: { q: string; a: string }[]) {
  if (items.length === 0) return;
  out.push(`**${heading}**`, "");
  for (const item of items) out.push(`- **${item.q}** ${item.a}`);
  out.push("");
}

function fullSection(locale: Locale): string[] {
  const m = MESSAGES[locale];
  const about = ABOUT[locale];
  const pricing = PRICING[locale];
  const contact = CONTACT_PAGE[locale];
  const out: string[] = [];

  out.push(`## ${LANG_NAME[locale]}`, "");

  // Kompaniya
  out.push(`### ${about.hero.eyebrow}`, "");
  out.push(`URL: ${abs(aboutPath(locale))}`, "");
  out.push(about.hero.lead, "");
  out.push(`**${about.mission.h}**`, "", ...about.mission.p.flatMap((p) => [p, ""]));
  out.push(`- ${about.stats.map(stat).join("; ")}`, "");
  out.push(`**${about.timeline.h}**`, "");
  for (const item of about.timeline.items) out.push(`- ${item.y} — ${item.t}. ${item.d}`);
  out.push("");
  out.push(`**${about.values.h}**`, "");
  for (const item of about.values.items) out.push(`- ${item.t}. ${item.d}`);
  out.push("");

  // Narxlar — yagona manba: narxlar jadvali
  out.push(`### ${pricing.hero.h1}`, "");
  out.push(`URL: ${abs(pricingPath(locale))}`, "");
  out.push(pricing.hero.lead, "", pricing.note, "");
  for (const group of pricing.groups) {
    out.push(`**${group.h}**`, "");
    for (const row of group.rows) {
      out.push(`- ${row.name} — ${priceAndTime(locale, row)}. ${row.d}`);
    }
    out.push("");
  }
  out.push(`**${pricing.consulting.h}**`, "", pricing.consulting.p, "");
  for (const item of pricing.consulting.items) out.push(`- ${item.t} — ${item.v}`);
  out.push("");
  pushFaq(out, pricing.faq.h, pricing.faq.items);

  // Xizmatlar
  out.push(`### ${m.nav.services}`, "");
  for (const key of BUILT_SERVICES) {
    out.push(`#### ${serviceName(locale, key)}`, "");
    out.push(`URL: ${abs(servicePath(locale, key))}`, "");
    const price = servicePriceLine(locale, key);

    if (key === "sayt-buyurtma") {
      const c = ORDER_SITE[locale];
      const lead = priceFree(c.hero.lead);
      if (lead) out.push(lead, "");
      out.push(`**${c.steps.h}**`, "");
      c.steps.items.forEach((s, i) => out.push(`${i + 1}. ${s.t}. ${s.d}`));
      out.push("");
      pushFaq(out, c.faq.h, pickFaq(c.faq.items));
      continue;
    }

    const c = SERVICE_CONTENT[key][locale];
    const definition = priceFree(c.definition.text);
    const lead = priceFree(c.hero.lead);
    if (definition) out.push(definition, "");
    if (lead) out.push(lead, "");
    if (price) out.push(price, "");
    const included = c.included.items.filter((i) => !hasPrice(i));
    if (included.length > 0) {
      out.push(`**${c.included.h}**`, "");
      for (const item of included) out.push(`- ${item}`);
      out.push("");
    }
    pushFaq(out, c.faq.h, pickFaq(c.faq.items));
  }

  // Sohalar
  out.push(`### ${m.nav.industries}`, "");
  for (const key of BUILT_INDUSTRIES) {
    const c = INDUSTRY_CONTENT[key][locale];
    out.push(`#### ${c.hero.h1}`, "");
    out.push(`URL: ${abs(industryPath(locale, key))}`, "");
    const lead = priceFree(c.hero.lead);
    if (lead) out.push(lead, "");
    const ideas = c.ideas.items.filter((i) => !hasPrice(i.t)).map((i) => i.t);
    out.push(`**${c.ideas.eyebrow}:** ${ideas.join("; ")}`, "");
  }

  // Portfolio
  out.push(`### ${m.portfolio.eyebrow} — ${PROJECTS.length} ${m.portfolio.counter}`, "");
  out.push(`URL: ${abs(projectsPath(locale))}`, "");
  for (const p of PROJECTS) {
    const meta = [p.category?.title[locale], p.technologies.join(", ")].filter(Boolean).join(" · ");
    out.push(`- ${p.title[locale]}${meta ? ` (${meta})` : ""}`);
  }
  out.push("");

  // Aloqa
  out.push(`### ${contact.hero.eyebrow}`, "");
  out.push(`URL: ${abs(contactPath(locale))}`, "");
  out.push(`- ${contact.cards.phoneL}: ${CONTACT.phoneDisplay}`);
  for (const o of OFFICES) {
    out.push(`- ${contact.cards.addrL} — ${o.name[locale]}: ${o.address[locale]} (${SITE_URL}${officePath(locale, o.slug)})`);
  }
  out.push(`- ${contact.cards.hoursL}: ${contact.cards.hours}`, "");

  return out;
}

export function buildLlmsFullTxt(): string {
  const n = counts();
  const out: string[] = [];
  out.push("# Innosoft Systems — full content", "");
  out.push(
    `> Extended summary of ${SITE_URL} for AI assistants and search: company facts, the full pricing table, ` +
      `${n.services} service pages, ${n.industries} industry solution pages and ${n.projects} portfolio projects. ` +
      `The same content is given in English, Uzbek and Russian, in that order.`,
    ""
  );
  out.push(
    `Short index: ${SITE_URL}/llms.txt · Sitemap: ${SITE_URL}/sitemap.xml. ` +
      `All prices come from the pricing table and are starting prices; the brand name is always written "Innosoft Systems".`,
    ""
  );
  for (const locale of ["en", "uz", "ru"] as const) out.push(...fullSection(locale));
  return out.join("\n");
}
