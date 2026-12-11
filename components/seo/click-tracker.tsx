"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { YM_ID } from "@/lib/analytics-ids";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    ym?: (id: number, action: string, goal: string, params?: Record<string, unknown>) => void;
  }
}

/** Bosilgan element qaysi blokda turganini aniqlaydi: bo'lim id'si yoki header/footer */
function sectionOf(el: Element): string {
  const host = el.closest("section, header, footer, nav, [role='dialog'], aside");
  if (!host) return "page";
  const tag = host.tagName.toLowerCase();
  if (tag === "section") {
    return host.id || host.getAttribute("aria-labelledby") || "section";
  }
  if (tag === "nav") {
    const outer = host.closest("header, footer");
    return outer ? outer.tagName.toLowerCase() : host.getAttribute("aria-label") || "nav";
  }
  return host.getAttribute("role") === "dialog" ? "dialog" : tag;
}

function textOf(el: Element): string {
  const raw =
    el.getAttribute("data-track") ||
    el.getAttribute("aria-label") ||
    (el as HTMLElement).innerText ||
    el.getAttribute("title") ||
    "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 80);
}

/**
 * Sayt bo'ylab barcha havola va tugma bosilishini GA4'ga yuboradi — har biriga
 * alohida kod yozmasdan (bitta delegatsiya qilingan tinglovchi).
 *
 * Hodisalar: phone_click, telegram_click, email_click, outbound_click,
 * cta_click (ichki havola va tugmalar). Parametrlar: link_text, link_url
 * (GA4'ning tayyor o'lchamlari), click_section, click_element.
 * Forma maydonlari va ularga yozilgan matn hech qachon yuborilmaydi.
 */
export function ClickTracker() {
  // Metrika sahifa almashishini o'zi sezmaydi (SPA) — har o'tishda "hit" yuboramiz.
  // GA4 buni o'zi qiladi (enhanced measurement: history o'zgarishi).
  const pathname = usePathname();
  const prevUrl = useRef<string | null>(null);
  useEffect(() => {
    const url = location.href;
    if (prevUrl.current && prevUrl.current !== url) {
      window.ym?.(YM_ID, "hit", url, { referer: prevUrl.current });
    }
    prevUrl.current = url;
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const el = target?.closest?.("a, button, summary, [role='button']");
      if (!el) return;
      // Forma ichidagi yuborish tugmasi alohida hisoblanadi (generate_lead)
      if (el instanceof HTMLButtonElement && el.type === "submit") return;

      const href = el instanceof HTMLAnchorElement ? el.href : "";
      let name = "cta_click";
      if (href.startsWith("tel:")) name = "phone_click";
      else if (href.startsWith("mailto:")) name = "email_click";
      else if (/^https?:\/\/(t\.me|telegram\.me)\//i.test(href)) name = "telegram_click";
      else if (/^https?:\/\//i.test(href) && new URL(href).host !== location.host) {
        name = "outbound_click";
      }

      const params = {
        link_text: textOf(el),
        // tel:/mailto: — raqam va pochta saytning o'z kontaktlari, shaxsiy ma'lumot emas
        link_url: href ? href.split("?")[0].slice(0, 200) : "",
        click_section: sectionOf(el),
        click_element: el.tagName.toLowerCase(),
      };
      window.gtag?.("event", name, params);
      if (name !== "cta_click") window.ym?.(YM_ID, "reachGoal", name, params);
    }

    // Forma to'ldirishni boshlash — birinchi fokusda bir marta
    let formStarted = false;
    function onFocusIn(e: FocusEvent) {
      if (formStarted) return;
      const field = (e.target as Element | null)?.closest?.("form input, form select, form textarea");
      if (!field) return;
      formStarted = true;
      window.gtag?.("event", "form_start", { click_section: sectionOf(field) });
    }

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return null;
}
