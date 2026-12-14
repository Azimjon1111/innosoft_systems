import { SITE_URL, CONTACT, FOUNDING_YEAR, FOUNDER, MAP_LISTINGS, OFFICES } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";
import type { PricingContent } from "@/content/pricing";
import { servicePath, aboutPath } from "@/lib/routes";
import { parsePrice } from "@/lib/pricing";

/**
 * Asoschi — Organization.founder va BlogPosting.author uchun. Shaxsiy Telegram
 * profili kompaniyaniki emas, shuning uchun u Person.sameAs'da turadi.
 */
export function founderSchema(locale: Locale) {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: FOUNDER.name,
    givenName: FOUNDER.givenName,
    familyName: FOUNDER.familyName,
    jobTitle: FOUNDER.jobTitle[locale],
    description: FOUNDER.bio[locale][0],
    image: `${SITE_URL}${FOUNDER.image}`,
    url: `${SITE_URL}${aboutPath(locale)}#founder`,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    sameAs: [CONTACT.telegram],
  };
}

/** Ish vaqti — footerdagi yozuv bilan bir xil bo'lishi shart (hamma ofis uchun) */
const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "21:00",
  },
];

/** Uchala ofis — Organization.location (Place). Geo faqat koordinatasi aniq ofisda bor. */
function officeLocations(locale: Locale) {
  return OFFICES.map((o) => ({
    "@type": "Place",
    "@id": `${SITE_URL}/#office-${o.id}`,
    name: o.name[locale],
    address: {
      "@type": "PostalAddress",
      streetAddress: o.streetAddress,
      addressLocality: "Tashkent",
      ...(o.postalCode ? { postalCode: o.postalCode } : {}),
      addressCountry: "UZ",
    },
    ...(o.geo ? { geo: { "@type": "GeoCoordinates", latitude: o.geo.latitude, longitude: o.geo.longitude } } : {}),
    hasMap: o.mapHref,
    telephone: CONTACT.phoneDisplay.replace(/\s/g, ""),
    openingHoursSpecification: OPENING_HOURS,
  }));
}

/**
 * @param knowsAbout — kompaniya ixtisosligi: xizmatlar ro'yxatidagi nomlar
 *   (sahifa tilida). Layout ularni nav.svc tarjimalaridan yig'ib beradi.
 */
export function organizationSchema(locale: Locale, opts: { knowsAbout?: string[] } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: "Innosoft Systems",
    url: SITE_URL,
    // To'liq brend logosi ("systems" qatori bilan) — oq fonli versiya Google uchun
    logo: `${SITE_URL}/assets/img/white.png`,
    email: CONTACT.email,
    telephone: CONTACT.phoneDisplay.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: OFFICES[0].streetAddress,
      addressLocality: "Tashkent",
      postalCode: "700093",
      addressCountry: "UZ",
    },
    // Ish boshlangan yil — «Biz haqimizda» sahifasidagi yo'l xaritasi bilan bir xil.
    foundingDate: FOUNDING_YEAR,
    founder: founderSchema(locale),
    areaServed: [
      { "@type": "Country", name: "Uzbekistan", sameAs: "https://en.wikipedia.org/wiki/Uzbekistan" },
      { "@type": "City", name: "Tashkent", sameAs: "https://en.wikipedia.org/wiki/Tashkent" },
    ],
    ...(opts.knowsAbout?.length ? { knowsAbout: opts.knowsAbout } : {}),
    priceRange: "$$",
    // Google Business Profile bilan bog'lash
    hasMap: "https://maps.app.goo.gl/ChX199cr3tXeJJcQ8",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.3057459,
      longitude: 69.2813832,
    },
    // Ish vaqti — footerdagi yozuv bilan bir xil bo'lishi shart
    openingHoursSpecification: OPENING_HOURS,
    // Uchta ofis (asosiy manzil yuqoridagi `address`)
    location: officeLocations(locale),
    sameAs: [CONTACT.instagram, CONTACT.linkedin, MAP_LISTINGS.google.href, MAP_LISTINGS.yandex.href, MAP_LISTINGS.twogis.href],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneDisplay.replace(/\s/g, ""),
      contactType: "sales",
      availableLanguage: ["uz", "ru", "en"],
    },
  };
}

export function webSiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Innosoft Systems",
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/${locale}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function servicesSchema(
  locale: Locale,
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: item.name,
        url: item.url,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "UZ",
      },
    })),
  };
}

/**
 * Narxlar sahifasi — jadvaldagi har bir tarif uchun Offer.
 *
 * Summalar alohida yozilmaydi: sahifada ko'rinadigan matndan ("4 mln so'm",
 * "$200") parsePrice orqali ajratiladi — schema va ko'rinadigan narx farq qila
 * olmaydi. Jadval narxlari boshlang'ich («dan»), shuning uchun price bilan birga
 * priceSpecification.minPrice beriladi. Summasi yo'q qatorlar («Kelishuv asosida»)
 * narxsiz Offer bo'lib chiqadi.
 */
export function pricingCatalogSchema(locale: Locale, c: PricingContent, pageUrl: string) {
  const org = { "@id": `${SITE_URL}/#organization` };
  const area = { "@type": "Country", name: "Uzbekistan" };

  const offer = (o: {
    name: string;
    description: string;
    serviceName: string;
    serviceDescription?: string;
    url: string;
    priceText: string;
    startingPrice: boolean;
  }) => {
    const p = parsePrice(o.priceText);
    return {
      "@type": "Offer",
      name: o.name,
      description: o.description,
      url: o.url,
      ...(p
        ? {
            price: p.amount,
            priceCurrency: p.currency,
            ...(o.startingPrice
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: p.amount,
                    priceCurrency: p.currency,
                  },
                }
              : {}),
          }
        : {}),
      offeredBy: org,
      areaServed: area,
      itemOffered: {
        "@type": "Service",
        name: o.serviceName,
        ...(o.serviceDescription ? { description: o.serviceDescription } : {}),
        url: o.url,
        provider: org,
        areaServed: area,
      },
    };
  };

  const consultingUrl = `${SITE_URL}${servicePath(locale, "it-konsalting")}`;

  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${pageUrl}#offers`,
    name: c.hero.h1,
    description: c.note,
    url: pageUrl,
    itemListElement: [
      ...c.groups.map((group) => ({
        "@type": "OfferCatalog",
        name: group.h,
        itemListElement: group.rows.map((row) =>
          offer({
            name: row.name,
            description: `${row.from} · ${row.time}. ${row.d}`,
            serviceName: row.name,
            serviceDescription: row.d,
            url: `${SITE_URL}${servicePath(locale, row.key)}`,
            priceText: row.from,
            startingPrice: true,
          })
        ),
      })),
      {
        "@type": "OfferCatalog",
        name: c.consulting.h,
        description: c.consulting.p,
        itemListElement: c.consulting.items.map((item) =>
          offer({
            name: `${c.consulting.h} — ${item.t}`,
            description: `${item.v}. ${c.consulting.p}`,
            serviceName: c.consulting.h,
            url: consultingUrl,
            priceText: item.v,
            startingPrice: false,
          })
        ),
      },
    ],
  };
}
