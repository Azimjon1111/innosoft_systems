"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { servicePath, projectsPath, industryPath, pricingPath, localizePath, contactPath } from "@/lib/routes";
import { serviceGroups } from "@/lib/nav";
import type { Locale } from "@/i18n/routing";

const LOCALES: Locale[] = ["uz", "ru", "en"];
const LOCALE_LABELS: Record<Locale, string> = {
  uz: "O'zbekcha (UZ)",
  ru: "Русский (RU)",
  en: "English (EN)",
};

type MenuId = "services" | "industries" | null;

// Alohida sahifasi bor sohalar → industryRoutes kaliti; qolganlari bosh sahifadagi bo'limga
const INDUSTRY_LINKS: Partial<
  Record<
    string,
    | "restoranlar"
    | "klinikalar"
    | "ishlab-chiqarish"
    | "savdo"
    | "talim"
    | "logistika"
    | "qurilish"
    | "moliya"
    | "kochmas-mulk"
  >
> = {
  restaurants: "restoranlar",
  healthcare: "klinikalar",
  manufacturing: "ishlab-chiqarish",
  retail: "savdo",
  education: "talim",
  logistics: "logistika",
  construction: "qurilish",
  finance: "moliya",
  realestate: "kochmas-mulk",
};

const INDUSTRY_KEYS = [
  "restaurants",
  "healthcare",
  "construction",
  "manufacturing",
  "education",
  "finance",
  "retail",
  "logistics",
  "realestate",
  "government",
] as const;

/**
 * EPAM uslubidagi header: doim solid qora fon, chapda hamburger (barcha
 * ekranlarda) → to'liq ekran menyu, o'rtada nav + hover mega panellar,
 * o'ngda til tanlagich va outlined-uppercase CTA.
 */
/** Menyu akkordeoni: 0fr → 1fr grid o'tishi bilan silliq ochiladi/yopiladi */
function MenuAccordion({
  id,
  label,
  delay,
  open,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  delay: number;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
      className="menu-item border-b border-line"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`menu-acc-${id}`}
        className="flex w-full cursor-pointer items-center justify-between py-5 text-left text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent lg:text-3xl"
      >
        {label}
        <ChevronDown
          className={cn(
            "size-5 shrink-0 text-tertiary transition-transform duration-300 lg:size-6",
            open && "rotate-180"
          )}
          aria-hidden
        />
      </button>
      <div id={`menu-acc-${id}`} className="menu-acc" data-open={open}>
        <div className="menu-acc-inner">{children}</div>
      </div>
    </div>
  );
}

export function SiteHeader({
  locale,
  alternates,
}: {
  locale: Locale;
  /** Sahifaning boshqa tillardagi aniq manzillari (masalan, slug'i tarjima qilingan maqola) */
  alternates?: Partial<Record<Locale, string>>;
}) {
  const t = useTranslations("nav");
  const tInd = useTranslations("industries");
  const tA11y = useTranslations("a11y");
  const pathname = usePathname();

  const [open, setOpen] = useState<MenuId>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // Menyu ichidagi ochiq akkordeon (bir vaqtda bittasi)
  const [acc, setAcc] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  // Boshlang'ich tema — no-flash script o'rnatgan atributdan
  useEffect(() => {
    setTheme(
      document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
    );
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      if (next === "light") {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("theme", next);
      } catch {}
      return next;
    });
  }, []);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // To'liq ekran menyu ochiq bo'lsa scroll qulflanadi
  useEffect(() => {
    if (!menuOpen) setAcc(null);
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const scheduleOpen = useCallback((id: MenuId) => {
    if (openTimer.current) clearTimeout(openTimer.current);
    // EPAM uslubi: 120ms kechikish — tasodifiy hoverdan himoya
    openTimer.current = setTimeout(() => setOpen(id), 120);
  }, []);

  const closeAll = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current);
    setOpen(null);
    setLangOpen(false);
  }, []);

  /**
   * «Bepul konsultatsiya»: sahifada ariza formasi (#contact) bo'lsa — shu yerga siljiydi,
   * bo'lmasa aloqa sahifasiga o'tadi. Avval href="#contact" edi va forma yo'q sahifalarda
   * (xizmat, soha, blog…) tugma hech narsa qilmasdi.
   */
  const onConsult = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      closeAll();
      setMenuOpen(false);
      const el = document.getElementById("contact");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [closeAll]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAll();
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [closeAll]);

  // Til almashtirilganda manzil segmentlari ham tarjima qilinadi
  const switchLocalePath = (target: Locale) => alternates?.[target] ?? localizePath(pathname, target);

  const topLink =
    "relative flex h-full items-center gap-1 text-[15px] font-medium text-secondary transition-colors duration-200 hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100";

  return (
    <header
      onMouseLeave={closeAll}
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg"
    >
      <a
        href="#main"
        className="btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary-solid focus:px-4 focus:py-2 focus:text-[#050816]"
      >
        {tA11y("skipToContent")}
      </a>

      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center px-4 sm:px-6 md:px-10">
        {/* EPAM uslubi: hamburger logodan OLDIN, barcha ekranlarda */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen);
            closeAll();
          }}
          aria-expanded={menuOpen}
          aria-controls="fullscreen-menu"
          aria-label={menuOpen ? t("menuClose") : t("menuOpen")}
          className={cn(
            "burger mr-4 inline-flex size-11 shrink-0 items-center justify-center text-foreground transition-colors hover:text-accent sm:mr-6",
            menuOpen && "is-open"
          )}
        >
          {/* 3 chiziq → X morfi */}
          <span className="burger-box" aria-hidden>
            <span className="burger-bar" />
            <span className="burger-bar" />
            <span className="burger-bar" />
          </span>
        </button>

        <Link
          href={`/${locale}`}
          aria-label={tA11y("homeLink")}
          className="shrink-0"
          onClick={() => {
            closeAll();
            setMenuOpen(false);
          }}
        >
          <Image
            src="/assets/img/logo-dark.png"
            alt="Innosoft Systems"
            width={160}
            height={44}
            priority
            className="logo-for-dark"
          />
          <Image
            src="/assets/img/transparent.png"
            alt="Innosoft Systems"
            width={160}
            height={44}
            priority
            className="logo-for-light"
          />
        </Link>

        {/* Desktop nav — markazda */}
        <nav
          aria-label={t("mainNav")}
          className={cn(
            "ml-12 hidden h-full items-center gap-8 lg:flex",
            menuOpen && "pointer-events-none opacity-0"
          )}
        >
          <button
            type="button"
            onMouseEnter={() => scheduleOpen("services")}
            onClick={() => setOpen(open === "services" ? null : "services")}
            aria-expanded={open === "services"}
            aria-controls="mega-services"
            className={cn(topLink, open === "services" && "text-foreground after:scale-x-100")}
          >
            {t("services")}
            <ChevronDown
              className={cn("size-4 transition-transform duration-200", open === "services" && "rotate-180")}
              aria-hidden
            />
          </button>

          <button
            type="button"
            onMouseEnter={() => scheduleOpen("industries")}
            onClick={() => setOpen(open === "industries" ? null : "industries")}
            aria-expanded={open === "industries"}
            aria-controls="mega-industries"
            className={cn(topLink, open === "industries" && "text-foreground after:scale-x-100")}
          >
            {t("industries")}
            <ChevronDown
              className={cn("size-4 transition-transform duration-200", open === "industries" && "rotate-180")}
              aria-hidden
            />
          </button>

          <Link
            href={projectsPath(locale)}
            onMouseEnter={closeAll}
            className={topLink}
            onClick={closeAll}
          >
            {t("caseStudies")}
          </Link>

          <Link href={pricingPath(locale)} onMouseEnter={closeAll} className={topLink} onClick={closeAll}>
            {t("pricing")}
          </Link>

          <Link href={`/${locale}/blog`} className={topLink}>
            {t("blog")}
          </Link>
        </nav>

        {/* O'ng blok: tema + til + CTA */}
        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          {/* Light/Dark toggle — EPAM uslubida */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={tA11y("toggleTheme")}
            className="inline-flex size-10 items-center justify-center text-secondary transition-colors duration-200 hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="size-[18px]" aria-hidden />
            ) : (
              <Moon className="size-[18px]" aria-hidden />
            )}
          </button>

          {/* Til tanlagich — EPAM "Global (EN)" uslubida */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen(!langOpen)}
              aria-expanded={langOpen}
              aria-label={tA11y("switchLanguage")}
              className="flex items-center gap-1 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-secondary transition-colors duration-200 hover:text-foreground"
            >
              {locale}
              <ChevronDown
                className={cn("size-3.5 transition-transform duration-200", langOpen && "rotate-180")}
                aria-hidden
              />
            </button>
            {langOpen && (
              <ul className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-md border border-line bg-bg-elevated py-1 shadow-xl">
                {LOCALES.map((l) => (
                  <li key={l}>
                    <Link
                      href={switchLocalePath(l)}
                      aria-current={l === locale ? "true" : undefined}
                      onClick={() => setLangOpen(false)}
                      className={cn(
                        "block px-4 py-2.5 text-sm transition-colors duration-150 hover:bg-white/[0.05]",
                        l === locale ? "font-semibold text-foreground" : "text-secondary"
                      )}
                    >
                      {LOCALE_LABELS[l]}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* CTA — EPAM uslubidagi outlined uppercase tugma */}
          <Link
            href={contactPath(locale)}
            onClick={onConsult}
            className="outline-cta hidden h-11 items-center border border-white/40 px-6 text-[13px] font-semibold uppercase tracking-[0.1em] text-foreground transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050816] sm:inline-flex"
          >
            {t("cta")}
          </Link>
        </div>
      </div>

      {/* ── Mega panellar (desktop hover) ── */}
      <div
        className={cn(
          "absolute inset-x-0 top-full hidden border-b border-line bg-bg-elevated/95 backdrop-blur-xl transition-all duration-200 ease-out lg:block",
          open && !menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16">
          {open === "services" && (
            <div id="mega-services" className="grid grid-cols-5 gap-10 py-10">
              {(Object.keys(serviceGroups) as (keyof typeof serviceGroups)[]).map((group) => (
                <div key={group}>
                  <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.14em] text-tertiary">
                    {t(group)}
                  </p>
                  <ul className="space-y-1">
                    {serviceGroups[group].map((key) => (
                      <li key={key}>
                        <Link
                          href={servicePath(locale, key)}
                          onClick={closeAll}
                          className="group/item block rounded-md px-3 py-2 -mx-3 transition-colors duration-150 hover:bg-white/[0.04]"
                        >
                          <span className="block text-[15px] font-medium text-foreground/90 transition-colors group-hover/item:text-foreground">
                            {t(`svc.${key}.title`)}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-tertiary">
                            {t(`svc.${key}.desc`)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="flex flex-col justify-between rounded-lg border border-line-brand bg-primary-dim p-6">
                <div>
                  <p className="text-lg font-semibold">{t("featuredTitle")}</p>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">{t("featuredDesc")}</p>
                </div>
                <Link
                  href={servicePath(locale, "sayt-buyurtma")}
                  onClick={closeAll}
                  className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
                >
                  {t("featuredCta")}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          )}

          {open === "industries" && (
            <div id="mega-industries" className="grid grid-cols-3 gap-x-10 gap-y-1 py-10">
              {INDUSTRY_KEYS.map((key) => {
                const inner = (
                  <>
                    <span className="block text-[15px] font-medium text-foreground/90 group-hover/item:text-foreground">
                      {tInd(`items.${key}.title`)}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-tertiary">
                      {tInd(`items.${key}.desc`)}
                    </span>
                  </>
                );
                const cls =
                  "group/item rounded-md px-3 py-2.5 -mx-3 transition-colors duration-150 hover:bg-white/[0.04]";
                const linkKey = INDUSTRY_LINKS[key];
                return linkKey ? (
                  <Link
                    key={key}
                    href={industryPath(locale, linkKey)}
                    onClick={closeAll}
                    className={cls}
                  >
                    {inner}
                  </Link>
                ) : (
                  <a key={key} href="#industries" onClick={closeAll} className={cls}>
                    {inner}
                  </a>
                );
              })}
            </div>
          )}

        </div>
      </div>

      {/* ── To'liq ekran menyu (EPAM hamburger, barcha ekranlarda) ── */}
      {/* Panel DOM'da doim turadi — yopilish animatsiyasi ham ko'rinsin */}
      <nav
        id="fullscreen-menu"
        aria-label={t("mainNav")}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={cn(
          "menu-panel fixed inset-x-0 bottom-0 top-[76px] z-40",
          menuOpen && "is-open"
        )}
      >
        <div className="menu-sheet absolute inset-0 overflow-y-auto bg-bg">
          <div className="mx-auto w-full max-w-[1440px] px-6 pb-32 pt-6 md:px-10 lg:px-16 lg:pb-16 lg:pt-12">
            <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-12">
              {/* Asosiy navigatsiya */}
              <div className="lg:col-span-8">
                <MenuAccordion
                  id="services"
                  label={t("services")}
                  delay={0}
                  open={acc === "services"}
                  onToggle={() => setAcc(acc === "services" ? null : "services")}
                >
                  <div className="grid grid-cols-1 gap-x-10 pb-8 sm:grid-cols-2 lg:grid-cols-4">
                    {(Object.keys(serviceGroups) as (keyof typeof serviceGroups)[]).map((group) => (
                      <div key={group} className="mt-4">
                        <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-tertiary">
                          {t(group)}
                        </p>
                        <ul className="space-y-1">
                          {serviceGroups[group].map((key) => (
                            <li key={key}>
                              <Link
                                href={servicePath(locale, key)}
                                onClick={() => setMenuOpen(false)}
                                className="block py-1.5 text-[15px] text-secondary transition-colors hover:text-foreground"
                              >
                                {t(`svc.${key}.title`)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/${locale}#services`}
                    onClick={() => setMenuOpen(false)}
                    className="mb-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent transition-colors hover:text-foreground"
                  >
                    {t("allServices")}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </MenuAccordion>

                <MenuAccordion
                  id="industries"
                  label={t("industries")}
                  delay={60}
                  open={acc === "industries"}
                  onToggle={() => setAcc(acc === "industries" ? null : "industries")}
                >
                  <ul className="grid grid-cols-1 gap-x-10 pb-6 sm:grid-cols-2 lg:grid-cols-3">
                    {INDUSTRY_KEYS.map((key) => (
                      <li key={key}>
                        {INDUSTRY_LINKS[key] ? (
                          <Link
                            href={industryPath(locale, INDUSTRY_LINKS[key])}
                            onClick={() => setMenuOpen(false)}
                            className="block py-1.5 text-[15px] text-secondary transition-colors hover:text-foreground"
                          >
                            {tInd(`items.${key}.title`)}
                          </Link>
                        ) : (
                          <a
                            href="#industries"
                            onClick={() => setMenuOpen(false)}
                            className="block py-1.5 text-[15px] text-secondary transition-colors hover:text-foreground"
                          >
                            {tInd(`items.${key}.title`)}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </MenuAccordion>

                <Link
                  href={projectsPath(locale)}
                  onClick={() => setMenuOpen(false)}
                  style={{ "--d": "120ms" } as React.CSSProperties}
                  className="menu-item flex items-center justify-between border-b border-line py-5 text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent lg:text-3xl"
                >
                  {t("caseStudies")}
                  <ArrowRight className="size-5 text-tertiary lg:size-6" aria-hidden />
                </Link>

                <Link
                  href={pricingPath(locale)}
                  onClick={() => setMenuOpen(false)}
                  style={{ "--d": "150ms" } as React.CSSProperties}
                  className="menu-item flex items-center justify-between border-b border-line py-5 text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent lg:text-3xl"
                >
                  {t("pricing")}
                  <ArrowRight className="size-5 text-tertiary lg:size-6" aria-hidden />
                </Link>

                <Link
                  href={`/${locale}/blog`}
                  onClick={() => setMenuOpen(false)}
                  style={{ "--d": "180ms" } as React.CSSProperties}
                  className="menu-item flex items-center justify-between border-b border-line py-5 text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent lg:text-3xl"
                >
                  {t("blog")}
                  <ArrowRight className="size-5 text-tertiary lg:size-6" aria-hidden />
                </Link>

                <Link
                  href={contactPath(locale)}
                  onClick={onConsult}
                  style={{ "--d": "240ms" } as React.CSSProperties}
                  className="menu-item flex items-center justify-between border-b border-line py-5 text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent lg:text-3xl"
                >
                  {t("contact")}
                  <ArrowRight className="size-5 text-tertiary lg:size-6" aria-hidden />
                </Link>
              </div>

              {/* Yon panel: til + CTA (desktop) */}
              <div
                style={{ "--d": "300ms" } as React.CSSProperties}
                className="menu-item mt-10 lg:col-span-4 lg:mt-0"
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-tertiary">
                  {tA11y("switchLanguage")}
                </p>
                <ul className="mt-3 space-y-1">
                  {LOCALES.map((l) => (
                    <li key={l}>
                      <Link
                        href={switchLocalePath(l)}
                        onClick={() => setMenuOpen(false)}
                        aria-current={l === locale ? "true" : undefined}
                        className={cn(
                          "block py-1.5 text-[15px] transition-colors",
                          l === locale
                            ? "font-semibold text-foreground"
                            : "text-secondary hover:text-foreground"
                        )}
                      >
                        {LOCALE_LABELS[l]}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={contactPath(locale)}
                  onClick={onConsult}
                  className="outline-cta mt-10 hidden h-12 items-center justify-center border border-white/40 px-8 text-[13px] font-semibold uppercase tracking-[0.1em] text-foreground transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050816] lg:inline-flex"
                >
                  {t("cta")}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Pastki yopishgan CTA — faqat kichik ekranlar */}
        <div className="menu-bar absolute inset-x-0 bottom-0 border-t border-line bg-bg p-4 lg:hidden">
          <Link
            href={contactPath(locale)}
            onClick={onConsult}
            className="outline-cta flex h-[52px] w-full items-center justify-center border border-white/40 text-[13px] font-semibold uppercase tracking-[0.1em] text-foreground"
          >
            {t("cta")}
          </Link>
        </div>
      </nav>
    </header>
  );
}
