import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { BLOG_POSTS, getPost, postSlug } from "@/content/blog";
import { FOUNDER } from "@/lib/constants";

/**
 * Har maqola uchun brendli og:image (1200×630). Maqola muqovasi tashqi stok rasm
 * bo'lgani uchun ijtimoiy tarmoq va qidiruv ko'rinishida brend yo'qolardi —
 * endi sarlavha, rukn va muallif logotip bilan birga chiqadi.
 * Build paytida statik yaratiladi (generateStaticParams sahifa bilan bir xil).
 */
export const alt = "Innosoft Systems — blog maqolasi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: postSlug(post, locale) }))
  );
}

// Aktivlar bir marta, modul darajasida o'qiladi (so'rovga bog'liq emas)
const font = await readFile(
  join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf")
);
const logoSvg = (await readFile(join(process.cwd(), "public/assets/img/logo.svg"), "utf8"))
  // Logo yorug' fon uchun chizilgan: to'q harflar oq, ko'k "soft" qorong'i fonda ochroq
  .replace("#1d1d1b", "#ffffff")
  .replace("#0983c6", "#4ca0fb");
const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;
const avatarSrc = `data:image/jpeg;base64,${(
  await readFile(join(process.cwd(), "public/assets/img/team/azimjon-bekmuratov-112.jpg"))
).toString("base64")}`;

const ACCENT = "#4ca0fb";

/** Sarlavha uzunligiga qarab shrift: uzun matn ham 3 qatorga sig'sin */
function titleSize(title: string): number {
  if (title.length <= 40) return 76;
  if (title.length <= 60) return 66;
  if (title.length <= 80) return 56;
  return 48;
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = hasLocale(routing.locales, locale) ? getPost(slug, locale as Locale) : undefined;
  const c = post?.content[locale as Locale];
  const title = c?.title ?? "Innosoft Systems";
  const category = c?.category ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 72px 48px",
          color: "#ffffff",
          fontFamily: "Geist",
          backgroundColor: "#050816",
          backgroundImage:
            "radial-gradient(circle at 92% 4%, rgba(37,99,235,0.5) 0%, rgba(5,8,22,0) 52%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 60px 60px, 60px 60px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={196} height={32} alt="" />
            <div
              style={{
                display: "flex",
                marginTop: 8,
                fontSize: 15,
                letterSpacing: 13,
                color: "#8a94a6",
                textTransform: "uppercase",
              }}
            >
              Systems
            </div>
          </div>
          {category ? (
            <div
              style={{
                display: "flex",
                padding: "9px 20px",
                border: "1px solid rgba(255,255,255,0.28)",
                fontSize: 20,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#cbd5e1",
              }}
            >
              {category}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 96, height: 5, backgroundColor: ACCENT, marginBottom: 32 }} />
          <div
            style={{
              display: "block",
              fontSize: titleSize(title),
              lineHeight: 1.14,
              letterSpacing: -1.5,
              lineClamp: 3,
              // Geist faqat Regular — sarlavha logotip yonida ingichka ko'rinmasin
              WebkitTextStroke: "1.6px #ffffff",
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarSrc}
              width={56}
              height={56}
              alt=""
              style={{ borderRadius: 28, objectFit: "cover" }}
            />
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 18 }}>
              <div style={{ display: "flex", fontSize: 24, color: "#ffffff" }}>{FOUNDER.name}</div>
              <div style={{ display: "flex", fontSize: 18, color: "#8a94a6", marginTop: 2 }}>
                {FOUNDER.jobTitle[(locale as Locale) in FOUNDER.jobTitle ? (locale as Locale) : "en"]}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#94a3b8", letterSpacing: 0.5 }}>
            innosoft-systems.uz
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Geist", data: font, style: "normal", weight: 400 }],
    }
  );
}
