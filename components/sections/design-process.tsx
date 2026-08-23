import type { Locale } from "@/i18n/routing";

/**
 * UX/UI dizayn — wireframe'dan tayyor ekranga.
 * Chapda kulrang karkas, o'ngda tayyor rangli ekran; o'rtada
 * o'tish strelkasi. Pastda dizayn tizimi elementlari.
 */

const LABELS: Record<Locale, { wire: string; visual: string; system: string }> = {
  uz: { wire: "Karkas", visual: "Tayyor ekran", system: "Dizayn tizimi" },
  ru: { wire: "Каркас", visual: "Готовый экран", system: "Дизайн-система" },
  en: { wire: "Wireframe", visual: "Final screen", system: "Design system" },
};

export function DesignProcess({ locale }: { locale: Locale }) {
  const { wire, visual, system } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${wire} → ${visual} → ${system}`}>
      <defs>
        <linearGradient id="dp-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="dp-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* Karkas */}
      <g className="cs-node" style={d(0)}>
        <rect x="16" y="30" width="250" height="250" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" strokeDasharray="5 4" />
        <rect x="38" y="54" width="120" height="14" rx="2" fill="var(--color-line-strong)" />
        <rect x="38" y="78" width="206" height="8" rx="2" fill="var(--color-line)" />
        <rect x="38" y="92" width="164" height="8" rx="2" fill="var(--color-line)" />
        <rect x="38" y="120" width="96" height="30" rx="2" fill="var(--color-line-strong)" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={38 + i * 70} y="172" width="60" height="72" rx="2" fill="var(--color-line)" opacity="0.6" />
        ))}
        <text x="141" y="302" textAnchor="middle" className="fill-[var(--color-tertiary)] text-[12px]">{wire}</text>
      </g>

      {/* O'tish */}
      <path className="cs-line" style={d(400)} d="M278 155 L358 155" stroke="url(#dp-line)" strokeWidth="2.5" fill="none" />
      <g className="cs-node" style={d(560)}>
        <path d="M352 148 l10 7 -10 7 z" fill="url(#dp-grad)" />
      </g>

      {/* Tayyor ekran */}
      <g className="cs-node" style={d(620)}>
        <rect x="374" y="30" width="250" height="250" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <rect x="374" y="30" width="250" height="58" fill="url(#dp-grad)" opacity="0.14" />
        <rect x="396" y="50" width="120" height="14" rx="2" fill="url(#dp-grad)" />
        <rect x="396" y="102" width="206" height="8" rx="2" fill="var(--color-line-strong)" />
        <rect x="396" y="116" width="150" height="8" rx="2" fill="var(--color-line)" />
        <rect x="396" y="140" width="106" height="32" rx="2" fill="url(#dp-grad)" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={396 + i * 72} y="192" width="62" height="56" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
            <circle cx={412 + i * 72} cy="210" r="6" fill="url(#dp-grad)" opacity={0.9 - i * 0.2} />
            <rect x={404 + i * 72} y="226" width="44" height="5" rx="2" fill="var(--color-line-strong)" />
            <rect x={404 + i * 72} y="236" width="30" height="5" rx="2" fill="var(--color-line)" />
          </g>
        ))}
        <text x="499" y="302" textAnchor="middle" className="fill-[var(--color-tertiary)] text-[12px]">{visual}</text>
      </g>

      {/* Dizayn tizimi */}
      <g className="cs-node" style={d(1000)}>
        <rect x="16" y="326" width="608" height="98" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <text x="40" y="352" className="fill-[var(--color-secondary)] text-[12px] font-medium">{system}</text>
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} className="cs-node" style={d(1160 + i * 90)} cx={56 + i * 34} cy="392" r="13" fill="url(#dp-grad)" opacity={1 - i * 0.13} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="cs-node" style={d(1400 + i * 110)}>
          <rect x={280 + i * 116} y="374" width="98" height="34" rx="2" fill="var(--color-bg-elevated)" stroke={i === 0 ? "url(#dp-grad)" : "var(--color-line)"} />
          <rect x={296 + i * 116} y="388" width={62 - i * 12} height="6" rx="2" fill={i === 0 ? "url(#dp-grad)" : "var(--color-line-strong)"} />
        </g>
      ))}
    </svg>
  );
}
