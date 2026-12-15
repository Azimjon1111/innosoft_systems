import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["uz", "ru", "en"],
  defaultLocale: "uz",
  localePrefix: "always",
  // HTTP Link: rel="alternate" sarlavhalari lokalizatsiyalangan slug'larni bilmaydi
  // (/uz/services/... kabi noto'g'ri manzil beradi). Hreflang har sahifaning metadata'sida.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
