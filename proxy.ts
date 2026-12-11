import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing, type Locale } from "./i18n/routing";
import { localizePath } from "./lib/routes";
import { localizeBlogSlug } from "./lib/blog-slugs";

const intl = createMiddleware(routing);

/**
 * Aralash til-manzillarni 301 bilan to'g'rilaymiz:
 * /uz/services/landing-websites → /uz/xizmatlar/lending-saytlar.
 * Aks holda bunday kombinatsiyalar soft-404 (200 + "topilmadi") bo'lib qolardi.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = pathname.match(/^\/(uz|ru|en)(\/.*)?$/);

  if (match) {
    const locale = match[1] as Locale;
    let localized = localizePath(pathname, locale);
    // Blog: boshqa til slug'i bilan kelgan manzil (/ru/blog/<uz-slug>) → shu tildagisiga
    const post = localized.match(/^\/(?:uz|ru|en)\/blog\/([^/]+)\/?$/);
    if (post) {
      const slug = localizeBlogSlug(post[1], locale);
      if (slug !== post[1]) localized = `/${locale}/blog/${slug}`;
    }
    if (localized !== pathname) {
      const url = request.nextUrl.clone();
      url.pathname = localized;
      return NextResponse.redirect(url, 301);
    }
  }

  return intl(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
