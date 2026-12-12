import { MapPin, Star } from "lucide-react";
import { GOOGLE_REVIEW_URL, MAP_LISTINGS } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";

const TEXT: Record<
  Locale,
  { heading: string; review: string; google: (n: number) => string; yandex: (n: number) => string; twogis: string }
> = {
  uz: {
    heading: "Bizni xaritalarda toping",
    review: "Google'da sharh qoldiring",
    google: (n) => `${n} ta sharh`,
    yandex: (n) => `${n} ta baho`,
    twogis: "Xaritada ochish",
  },
  ru: {
    heading: "Мы на картах",
    review: "Оставить отзыв в Google",
    google: (n) => `${n} отзывов`,
    yandex: (n) => `${n} оценок`,
    twogis: "Открыть в 2ГИС",
  },
  en: {
    heading: "Find us on maps",
    review: "Leave a Google review",
    google: (n) => `${n} reviews`,
    yandex: (n) => `${n} ratings`,
    twogis: "Open in 2GIS",
  },
};

/** Footer: Google Maps, Yandex Xaritalar va 2GIS kartochkalari + sharh qoldirish havolasi */
export function MapListings({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const badges = [
    { key: "google", name: "Google Maps", href: MAP_LISTINGS.google.href, color: "text-[#ea4335]", rating: MAP_LISTINGS.google.rating, note: t.google(MAP_LISTINGS.google.count) },
    { key: "yandex", name: locale === "uz" ? "Yandex Xaritalar" : locale === "ru" ? "Яндекс Карты" : "Yandex Maps", href: MAP_LISTINGS.yandex.href, color: "text-[#fc3f1d]", rating: MAP_LISTINGS.yandex.rating, note: t.yandex(MAP_LISTINGS.yandex.count) },
    { key: "twogis", name: locale === "ru" ? "2ГИС" : "2GIS", href: MAP_LISTINGS.twogis.href, color: "text-[#19aa1e]", rating: null, note: t.twogis },
  ];

  return (
    <div className="mt-14 border-t border-line pt-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-tertiary">{t.heading}</p>
        <ul className="flex flex-wrap gap-3">
          {badges.map((b) => (
            <li key={b.key}>
              <a
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-md border border-line px-4 py-3 transition-colors duration-200 hover:border-line-brand"
              >
                <MapPin className={`size-5 shrink-0 ${b.color}`} aria-hidden />
                <span className="flex flex-col leading-tight">
                  <span className="text-[15px] font-semibold text-foreground">{b.name}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-secondary">
                    {b.rating !== null && (
                      <>
                        <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
                        <span className="font-medium text-foreground">{b.rating.toFixed(1)}</span>
                        <span aria-hidden>·</span>
                      </>
                    )}
                    {b.note}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] font-medium text-accent underline decoration-line-brand decoration-2 underline-offset-4 transition-colors hover:text-foreground"
        >
          {t.review}
        </a>
      </div>
    </div>
  );
}
