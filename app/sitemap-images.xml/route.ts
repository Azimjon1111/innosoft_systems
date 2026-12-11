import { NextResponse } from "next/server";
import { SITE_URL, absUrl } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import { projectsPath, blogPostPath } from "@/lib/routes";
import { PROJECTS } from "@/content/projects";
import { BLOG_POSTS, postSlug } from "@/content/blog";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Rasm sitemap'i: portfolio muqovalari va blog rasmlari.
 * Google Images'da 49 loyiha muqovasi va maqola illyustratsiyalari indekslanadi.
 */
export function GET() {
  const urls: string[] = [];

  // Portfolio sahifasi — har tilda, barcha loyiha muqovalari bilan
  for (const locale of routing.locales) {
    const images = PROJECTS.map(
      (p) =>
        `    <image:image><image:loc>${esc(SITE_URL + p.image)}</image:loc><image:title>${esc(
          p.title[locale]
        )}</image:title></image:image>`
    ).join("\n");
    urls.push(
      `  <url>\n    <loc>${SITE_URL}${projectsPath(locale)}</loc>\n${images}\n  </url>`
    );
  }

  // Blog maqolalari — muqova + kontentdagi rasmlar
  for (const post of BLOG_POSTS) {
    for (const locale of routing.locales) {
      const c = post.content[locale];
      const imgs = [
        { src: post.cover, alt: c.coverAlt },
        ...c.blocks.flatMap((b) => (b.k === "img" ? [{ src: b.src, alt: b.alt }] : [])),
      ];
      const images = imgs
        .map(
          (im) =>
            `    <image:image><image:loc>${esc(absUrl(im.src))}</image:loc><image:title>${esc(
              im.alt
            )}</image:title></image:image>`
        )
        .join("\n");
      urls.push(
        `  <url>\n    <loc>${SITE_URL}${blogPostPath(locale, postSlug(post, locale))}</loc>\n${images}\n  </url>`
      );
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
