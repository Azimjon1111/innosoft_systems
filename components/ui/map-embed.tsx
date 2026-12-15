"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Google Maps embed — bosilganda yuklanadi. Iframe darrov yuklanmaydi:
 * u ~330 KB tashqi skript tortadi va mobil LCP/TBT'ni buzadi (PageSpeed audit, 2026-12).
 */
export function MapEmbed({
  query,
  title,
  showLabel,
  note,
  height = 380,
}: {
  /** Koordinata ("41.30,69.28") yoki manzil matni */
  query: string;
  title: string;
  showLabel: string;
  note?: string;
  height?: number;
}) {
  const [active, setActive] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;

  if (active) {
    return (
      <iframe
        src={src}
        title={title}
        width="100%"
        height={height}
        style={{ border: 0, display: "block", filter: "grayscale(0.15)" }}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      aria-label={`${showLabel}: ${title}`}
      style={{ height }}
      className="flex w-full flex-col items-center justify-center gap-3 bg-bg-elevated text-secondary transition-colors hover:text-foreground"
    >
      <MapPin className="size-8 text-accent" aria-hidden />
      <span className="text-[16px] font-semibold">{showLabel}</span>
      {note ? <span className="text-[13px] text-tertiary">{note}</span> : null}
    </button>
  );
}
