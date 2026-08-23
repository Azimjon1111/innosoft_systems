import type { Locale } from "@/i18n/routing";

/**
 * Vizitka sayt — jonli illyustratsiya.
 * Chapda qog'oz vizitka: QR-kod "skanerlanadi" va o'ngdagi telefonda
 * sayt ochiladi. Pastda mahalliy qidiruv natijasi va xarita nuqtasi
 * paydo bo'ladi. Butunlay SVG + CSS: qo'shimcha rasm yuklanmaydi.
 */

const LABELS: Record<Locale, { pages: string[]; near: string }> = {
  uz: { pages: ["Bosh sahifa", "Xizmatlar", "Aloqa"], near: "Yaqin atrofda" },
  ru: { pages: ["Главная", "Услуги", "Контакты"], near: "Рядом с вами" },
  en: { pages: ["Home", "Services", "Contact"], near: "Near you" },
};

export function CardSiteVisual({ locale }: { locale: Locale }) {
  const { pages, near } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={pages.join(" · ")}>
      <defs>
        <linearGradient id="cv-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <clipPath id="cv-phone-clip">
          <rect x="396" y="60" width="150" height="280" rx="16" />
        </clipPath>
      </defs>

      {/* ── Qog'oz vizitka ── */}
      <g className="cv-in" style={d(0)}>
        <rect
          x="24"
          y="96"
          width="300"
          height="176"
          rx="4"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <rect x="24" y="96" width="8" height="176" fill="url(#cv-grad)" />
        <rect x="56" y="124" width="112" height="12" rx="2" fill="url(#cv-grad)" />
        <rect x="56" y="148" width="150" height="7" rx="2" fill="var(--color-line-strong)" />
        <rect x="56" y="188" width="96" height="6" rx="2" fill="var(--color-line)" />
        <rect x="56" y="204" width="124" height="6" rx="2" fill="var(--color-line)" />
        <rect x="56" y="220" width="80" height="6" rx="2" fill="var(--color-line)" />

        {/* QR-kod */}
        <rect x="230" y="176" width="72" height="72" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) =>
            (r + c) % 2 === 0 ? (
              <rect key={`${r}-${c}`} x={238 + c * 15} y={184 + r * 15} width="11" height="11" rx="1" fill="url(#cv-grad)" opacity={0.35 + ((r + c) % 3) * 0.25} />
            ) : null
          )
        )}
      </g>

      {/* Skanerlash nuri */}
      <g className="cv-scan" aria-hidden>
        <rect x="230" y="176" width="72" height="3" fill="url(#cv-grad)" />
      </g>

      {/* ── Telefonda sayt ── */}
      <g className="cv-in" style={d(420)}>
        <rect
          x="388"
          y="52"
          width="166"
          height="296"
          rx="22"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
          strokeWidth="2"
        />
        <rect x="444" y="62" width="54" height="7" rx="3.5" fill="var(--color-line-strong)" />
      </g>

      <g clipPath="url(#cv-phone-clip)">
        {/* Muqova */}
        <g className="cv-in" style={d(620)}>
          <rect x="396" y="60" width="150" height="96" fill="url(#cv-grad)" opacity="0.16" />
          <rect x="414" y="88" width="86" height="11" rx="2" fill="url(#cv-grad)" />
          <rect x="414" y="108" width="110" height="6" rx="2" fill="var(--color-line-strong)" />
          <rect x="414" y="122" width="72" height="6" rx="2" fill="var(--color-line)" />
        </g>
        {/* Menyu — vizitka saytda bir necha sahifa bo'ladi */}
        {pages.map((page, i) => (
          <g key={page} className="cv-page" style={d(820 + i * 200)}>
            <rect
              x="414"
              y={176 + i * 46}
              width="114"
              height="34"
              rx="2"
              fill="var(--color-bg-elevated)"
              stroke="var(--color-line)"
            />
            <circle cx="428" cy={193 + i * 46} r="5" fill="url(#cv-grad)" />
            <text x="442" y={197 + i * 46} className="fill-[var(--color-secondary)] text-[10px]">
              {page}
            </text>
          </g>
        ))}
        {/* Qo'ng'iroq tugmasi */}
        <g className="cv-call" style={d(1420)}>
          <rect x="414" y="314" width="114" height="30" rx="2" fill="url(#cv-grad)" />
          <rect x="440" y="326" width="62" height="7" rx="2" fill="#fff" opacity="0.9" />
        </g>
      </g>

      {/* ── Mahalliy qidiruv natijasi ── */}
      <g className="cv-serp" style={d(1600)}>
        <rect
          x="24"
          y="316"
          width="300"
          height="88"
          rx="3"
          fill="var(--color-surface)"
          stroke="var(--color-line-brand)"
        />
        <circle cx="52" cy="348" r="10" fill="url(#cv-grad)" />
        <path d="M52 343 L52 353 M47 348 L57 348" stroke="#fff" strokeWidth="1.6" />
        <text x="72" y="345" className="fill-[var(--color-secondary)] text-[11px] font-medium">
          {near}
        </text>
        <rect x="72" y="356" width="180" height="6" rx="2" fill="var(--color-line-strong)" />
        <rect x="48" y="378" width="120" height="6" rx="2" fill="url(#cv-grad)" opacity="0.55" />
        <rect x="180" y="378" width="72" height="6" rx="2" fill="var(--color-line)" />
      </g>
    </svg>
  );
}
