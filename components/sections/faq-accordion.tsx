"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Savol-javob akkordeoni. Menyudagi bilan bir xil animatsiya tili:
 * grid-template-rows 0fr → 1fr, shuning uchun balandlikni bilish shart emas.
 * Javob matni DOMda doim turadi — qidiruv tizimi uni o'qiy oladi.
 */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                className="flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left text-lg font-semibold tracking-[-0.01em] transition-colors hover:text-accent md:text-xl"
              >
                {item.q}
                <Plus
                  className={cn(
                    "mt-1 size-5 shrink-0 text-tertiary transition-transform duration-300",
                    isOpen && "rotate-45"
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div id={`faq-a-${i}`} className="menu-acc" data-open={isOpen}>
              <div className="menu-acc-inner">
                <p className="pb-6 pr-10 text-[15px] leading-relaxed text-secondary md:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
