import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Eski (innobek) saytda indekslangan URL'lar uchun 301 xaritasi —
  // GSC'dagi signal yangi sahifalarga o'tsin, 404 to'planmasin
  // Xavfsizlik headerlari (CSP ataylab yo'q: tashqi rasm, shrift va analitika manbalari bor)
  async headers() {
    return [
      {
        // Statik rasm/video/shriftlar: 31 kun (Vercel default max-age=0 har safar qayta tekshiradi)
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2678400, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // www → asosiy domen (www'siz). Canonical, sitemap va hreflang hammasi
      // www'siz manzilni ko'rsatadi; ikkala host 200 qaytarsa Google ularni
      // alohida indekslaydi va signal bo'linadi. Birinchi turishi shart.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.innosoft-systems.uz" }],
        destination: "https://innosoft-systems.uz/:path*",
        permanent: true,
      },
      // Eski geo-sahifalar (126 ta hudud) → korporativ saytlar xizmati
      // (har til ostida uchala nom ham uchraydi: /ru/hududlar/…, /uz/regions/… — GSC'da 404 edi)
      { source: "/uz/:seg(hududlar|regiony|regions)/:slug*", destination: "/uz/xizmatlar/korporativ-saytlar", permanent: true },
      { source: "/ru/:seg(hududlar|regiony|regions)/:slug*", destination: "/ru/uslugi/korporativnye-sayty", permanent: true },
      { source: "/en/:seg(hududlar|regiony|regions)/:slug*", destination: "/en/services/corporate-websites", permanent: true },
      // Eski shablon (theme demo) sahifalari — Google hali ham eslab yuradi
      { source: "/uz/:seg(project|project-2|project-details)/:rest*", destination: "/uz/loyihalar", permanent: true },
      { source: "/ru/:seg(project|project-2|project-details)/:rest*", destination: "/ru/proekty", permanent: true },
      { source: "/en/:seg(project|project-2|project-details)/:rest*", destination: "/en/projects", permanent: true },
      { source: "/:seg(project|project-2|project-details)/:rest*", destination: "/uz/loyihalar", permanent: true },
      { source: "/:locale(uz|ru|en)/:seg(service|service-2|service-3|service-4|service-details|team-details)/:rest*", destination: "/:locale", permanent: true },
      { source: "/:seg(home|service|service-2|service-3|service-4|service-details|team-details)/:rest*", destination: "/uz", permanent: true },
      // Portfolio'da sxemasiz yozilgan havola (bernhardt.uz) hosil qilgan manzillar
      { source: "/:locale(uz|ru|en)/bernhardt.uz", destination: "/:locale", permanent: true },
      // Hamkor logotiplari: Google "-c" qo'shimchali manzilni eslab qolgan
      { source: "/assets/img/partners/:file(.+\\.webp)-c", destination: "/assets/img/partners/:file", permanent: true },
      // Eski loyiha sahifalari (/uz/projects/<slug>) — yangi saytda alohida loyiha
      // sahifasi yo'q, hammasi portfolio ro'yxatiga boradi (bitta sakrashda)
      { source: "/uz/:seg(projects|loyihalar|proekty)/:slug+", destination: "/uz/loyihalar", permanent: true },
      { source: "/ru/:seg(projects|loyihalar|proekty)/:slug+", destination: "/ru/proekty", permanent: true },
      { source: "/en/:seg(projects|loyihalar|proekty)/:slug+", destination: "/en/projects", permanent: true },
      // Eski blog manzillari
      { source: "/:locale(uz|ru|en)/blog-details/:slug*", destination: "/:locale/blog", permanent: true },
      // O'chirilgan SMM xizmati → kontekst reklama
      { source: "/uz/xizmatlar/smm-marketing", destination: "/uz/xizmatlar/kontekst-reklama", permanent: true },
      { source: "/ru/uslugi/smm-marketing", destination: "/ru/uslugi/kontekstnaya-reklama", permanent: true },
      { source: "/ru/uslugi/smm-prodvijenie", destination: "/ru/uslugi/kontekstnaya-reklama", permanent: true },
      { source: "/en/services/smm-marketing", destination: "/en/services/google-ads", permanent: true },
      // Hali qurilmagan sayt-redizayn → korporativ saytlar
      { source: "/uz/xizmatlar/sayt-redizayn", destination: "/uz/xizmatlar/korporativ-saytlar", permanent: true },
      { source: "/ru/uslugi/redizayn-sayta", destination: "/ru/uslugi/korporativnye-sayty", permanent: true },
      { source: "/en/services/website-redesign", destination: "/en/services/corporate-websites", permanent: true },
      // Eski statik sahifalar → bosh sahifa
      { source: "/:locale(uz|ru|en)/team", destination: "/:locale", permanent: true },
      { source: "/:locale(uz|ru|en)/careers", destination: "/:locale", permanent: true },
      { source: "/:locale(uz|ru|en)/faq", destination: "/:locale", permanent: true },
      // Eski pricing → yangi narxlar sahifasi (en o'z joyida qoladi)
      { source: "/uz/pricing", destination: "/uz/narxlar", permanent: true },
      { source: "/ru/pricing", destination: "/ru/tseny", permanent: true },
      // Xizmatlar hub sahifalari (yangi saytda alohida sahifa yo'q)
      { source: "/uz/xizmatlar", destination: "/uz", permanent: true },
      { source: "/ru/uslugi", destination: "/ru", permanent: true },
      { source: "/en/services", destination: "/en", permanent: true },
    ];
  },
  images: {
    minimumCacheTTL: 2678400,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "admin.innosoft-systems.uz" },
      { protocol: "https", hostname: "innosoft-systems.uz" },
      // Eski saytdan ko'chirilgan blog maqolalaridagi rasmlar
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default withNextIntl(nextConfig);
