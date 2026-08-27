import { notFound } from "next/navigation";

/**
 * Catch-all: [locale] ostidagi mos kelmagan barcha yo'llar shu yerga tushadi
 * va lokalizatsiyalangan not-found.tsx render bo'ladi (haqiqiy 404 status bilan).
 * Aks holda Next builtin, havolasiz 404 sahifasini ko'rsatardi.
 */
export default function CatchAll() {
  notFound();
}
