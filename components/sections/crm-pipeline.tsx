import type { Locale } from "@/i18n/routing";

/**
 * CRM voronkasi — jonli illyustratsiya.
 * Kanban ustunlari navbat bilan chiqadi, bitim kartochkasi ustunlar
 * bo'ylab o'ngga siljiydi, pastda esa konversiya diagrammasi o'sadi.
 * Butunlay SVG + CSS: qo'shimcha rasm yuklanmaydi.
 */

const LABELS: Record<Locale, { cols: string[]; report: string }> = {
  uz: { cols: ["Yangi", "Aloqada", "Taklif", "Bitim"], report: "Konversiya" },
  ru: { cols: ["Новый", "В работе", "Оферта", "Сделка"], report: "Конверсия" },
  en: { cols: ["New", "In progress", "Proposal", "Won"], report: "Conversion" },
};

const COL_X = [24, 176, 328, 480];
const BAR_H = [46, 68, 92, 120];

export function CrmPipeline({ locale }: { locale: Locale }) {
  const { cols, report } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={cols.join(" → ")}>
      <defs>
        <linearGradient id="crm-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* ── Kanban ustunlari ── */}
      {COL_X.map((x, i) => (
        <g key={cols[i]} className="crm-col" style={d(i * 140)}>
          <rect
            x={x}
            y="16"
            width="136"
            height="250"
            rx="3"
            fill="var(--color-bg-elevated)"
            stroke="var(--color-line)"
          />
          <rect x={x + 14} y="32" width={i === 3 ? 44 : 58} height="8" rx="2" fill="url(#crm-grad)" />
          <text x={x + 14} y="62" className="fill-[var(--color-tertiary)] text-[11px]">
            {cols[i]}
          </text>

          {/* Ustundagi kartochkalar */}
          {[0, 1].map((j) => (
            <g key={j}>
              <rect
                x={x + 12}
                y={78 + j * 62}
                width="112"
                height="50"
                rx="2"
                fill="var(--color-surface)"
                stroke="var(--color-line)"
              />
              <circle cx={x + 26} cy={96 + j * 62} r="6" fill="url(#crm-grad)" opacity="0.5" />
              <rect x={x + 38} y={92 + j * 62} width={62 - j * 14} height="6" rx="2" fill="var(--color-line-strong)" />
              <rect x={x + 24} y={110 + j * 62} width={48} height="6" rx="2" fill="var(--color-line)" />
            </g>
          ))}
        </g>
      ))}

      {/* ── Siljiyotgan bitim kartochkasi ── */}
      <g className="crm-card" aria-hidden>
        <rect x="0" y="0" width="112" height="50" rx="2" fill="var(--color-surface)" stroke="url(#crm-grad)" strokeWidth="2" />
        <circle cx="14" cy="18" r="6" fill="url(#crm-grad)" />
        <rect x="26" y="14" width="62" height="6" rx="2" fill="var(--color-line-strong)" />
        <rect x="12" y="32" width="54" height="6" rx="2" fill="url(#crm-grad)" opacity="0.6" />
      </g>

      {/* ── Hisobot ── */}
      <g className="crm-col" style={d(700)}>
        <rect
          x="24"
          y="296"
          width="592"
          height="128"
          rx="3"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <text x="44" y="322" className="fill-[var(--color-secondary)] text-[12px] font-medium">
          {report}
        </text>
      </g>

      {/* Diagramma ustunlari o'sadi */}
      {BAR_H.map((h, i) => (
        <rect
          key={i}
          className="crm-bar"
          style={{ ...d(900 + i * 130), transformOrigin: `0px 404px` } as React.CSSProperties}
          x={44 + i * 64}
          y={404 - h}
          width="40"
          height={h}
          rx="2"
          fill="url(#crm-grad)"
          opacity={0.35 + i * 0.2}
        />
      ))}

      {/* O'sish chizig'i */}
      <path
        className="crm-line"
        style={d(1400)}
        d="M64 358 L128 336 L192 312 L256 284"
        fill="none"
        stroke="url(#crm-grad)"
        strokeWidth="2.5"
        strokeLinecap="square"
      />

      {/* KPI raqamlari */}
      <g className="crm-col" style={d(1500)}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={352 + i * 88} y="330" width="64" height="9" rx="2" fill="url(#crm-grad)" />
            <rect x={352 + i * 88} y="348" width={48 - i * 8} height="6" rx="2" fill="var(--color-line-strong)" />
            <rect x={352 + i * 88} y="362" width={36} height="6" rx="2" fill="var(--color-line)" />
          </g>
        ))}
      </g>
    </svg>
  );
}
