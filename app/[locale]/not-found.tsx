import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, Home, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { servicePath, projectsPath, blogPath } from "@/lib/routes";
import { CONTACT } from "@/lib/constants";
import type { Locale } from "@/i18n/routing";

/** Lokalizatsiyalangan 404 — foydalanuvchini bo'sh sahifada qoldirmaymiz */
export default async function NotFound() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "notFound" });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  const popular = [
    "korporativ-saytlar",
    "internet-dukonlar",
    "mobile-ilovlar",
    "crm-tizimlar",
  ] as const;

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main">
        <section className="flex min-h-[70svh] items-center py-24" aria-labelledby="nf-title">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-accent">
                {t("eyebrow")}
              </p>
              <p
                aria-hidden
                className="mt-4 text-[120px] font-semibold leading-none tracking-[-0.05em] text-foreground/15 md:text-[180px]"
              >
                404
              </p>
              <h1
                id="nf-title"
                className="mt-2 text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
              >
                {t("title")}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-secondary">{t("desc")}</p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button href={`/${locale}`}>
                  <Home className="size-4" aria-hidden />
                  {t("home")}
                </Button>
                <Button variant="secondary" href={CONTACT.phoneHref}>
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </Button>
              </div>

              {/* Ichki havolalar — bot ham, foydalanuvchi ham yo'lini topsin */}
              <div className="mt-14 border-t border-line pt-10 text-left">
                <p className="text-center text-[13px] font-medium uppercase tracking-[0.14em] text-tertiary">
                  {t("popular")}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {popular.map((key) => (
                    <li key={key}>
                      <Link
                        href={servicePath(locale, key)}
                        className="group flex items-center justify-between gap-3 border border-line bg-surface px-5 py-4 transition-colors hover:border-line-brand"
                      >
                        <span className="text-[15px] font-medium">
                          {tNav(`svc.${key}.title`)}
                        </span>
                        <ArrowRight
                          className="size-4 shrink-0 text-tertiary transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={projectsPath(locale)}
                      className="group flex items-center justify-between gap-3 border border-line bg-surface px-5 py-4 transition-colors hover:border-line-brand"
                    >
                      <span className="text-[15px] font-medium">{tNav("caseStudies")}</span>
                      <ArrowRight className="size-4 shrink-0 text-tertiary transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={blogPath(locale)}
                      className="group flex items-center justify-between gap-3 border border-line bg-surface px-5 py-4 transition-colors hover:border-line-brand"
                    >
                      <span className="text-[15px] font-medium">{tNav("blog")}</span>
                      <ArrowRight className="size-4 shrink-0 text-tertiary transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
