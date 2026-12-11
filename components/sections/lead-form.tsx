"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    ym?: (id: number, action: string, goal: string) => void;
  }
}

/**
 * Lead formasi: ism + telefon + xizmat turi → /api/lead → Telegram guruh.
 * Konversiya hodisalari GA4 (generate_lead) va Metrika (lead) ga yuboriladi.
 */
export function LeadForm({ variant = "card" }: { variant?: "card" | "bare" }) {
  const t = useTranslations("leadForm");
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          service: data.get("service"),
          hp: data.get("hp_check"), // honeypot
          page: pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      form.reset();
      // Konversiya hodisalari — analitika ulanganda avtomatik hisoblanadi
      window.gtag?.("event", "generate_lead", { page_path: pathname });
      if (process.env.NEXT_PUBLIC_YM_ID) {
        window.ym?.(Number(process.env.NEXT_PUBLIC_YM_ID), "reachGoal", "lead");
      }
    } catch {
      setState("error");
    }
  }

  const services = [
    "landing",
    "corporate",
    "store",
    "crm",
    "mobile",
    "bot",
    "other",
  ] as const;

  if (state === "done") {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-3 p-8 text-center",
          variant === "card" && "border border-line bg-surface"
        )}
        role="status"
      >
        <CheckCircle2 className="size-10 text-success" aria-hidden />
        <p className="text-lg font-semibold">{t("doneTitle")}</p>
        <p className="max-w-sm text-[15px] leading-relaxed text-secondary">{t("doneDesc")}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(variant === "card" && "border border-line bg-surface p-6 md:p-8")}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lf-name" className="mb-2 block text-[13px] font-medium text-secondary">
            {t("name")}
          </label>
          <input
            id="lf-name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder={t("namePh")}
            className="w-full border border-line bg-bg px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-tertiary focus:border-line-brand"
          />
        </div>
        <div>
          <label htmlFor="lf-phone" className="mb-2 block text-[13px] font-medium text-secondary">
            {t("phone")}
          </label>
          <input
            id="lf-phone"
            name="phone"
            type="tel"
            required
            pattern="[0-9+()\-\s]{7,}"
            autoComplete="tel"
            placeholder="+998 90 123 45 67"
            className="w-full border border-line bg-bg px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-tertiary focus:border-line-brand"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="lf-service" className="mb-2 block text-[13px] font-medium text-secondary">
          {t("service")}
        </label>
        <select
          id="lf-service"
          name="service"
          defaultValue=""
          className="w-full appearance-none border border-line bg-bg px-4 py-3 text-[15px] outline-none transition-colors focus:border-line-brand"
        >
          <option value="" disabled>
            {t("servicePh")}
          </option>
          {services.map((key) => (
            <option key={key} value={t(`services.${key}`)}>
              {t(`services.${key}`)}
            </option>
          ))}
        </select>
      </div>

      {/* Honeypot — odam ko'rmaydi, bot to'ldiradi. Nomi ATAYLAB ma'nosiz:
          "company" / "website" kabi nomlarni brauzer avtoto'ldirishi o'zi
          to'ldirib qo'yadi va haqiqiy mijoz arizasi bot deb yo'qotiladi. */}
      <input
        type="text"
        name="hp_check"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        data-1p-ignore
        data-lpignore="true"
        data-form-type="other"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <button
        type="submit"
        disabled={state === "sending"}
        className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2 bg-primary-solid px-6 py-3.5 text-[15px] font-semibold text-[#050816] transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <Send className="size-4" aria-hidden />
        )}
        {t("submit")}
      </button>

      {state === "error" && (
        <p className="mt-3 text-[14px] text-red-400" role="alert">
          {t("error")}
        </p>
      )}
      <p className="mt-4 text-[12.5px] leading-relaxed text-tertiary">{t("privacy")}</p>
    </form>
  );
}
