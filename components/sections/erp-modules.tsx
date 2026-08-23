import type { Locale } from "@/i18n/routing";

/**
 * ERP modullari — jonli illyustratsiya.
 * Markazda yagona ma'lumotlar bazasi, atrofida modullar navbat bilan
 * ulanadi va ular orasida ma'lumot oqimi harakatlanadi.
 */

const LABELS: Record<Locale, { core: string; mods: string[] }> = {
  uz: { core: "Yagona baza", mods: ["Ombor", "Ishlab chiqarish", "Sotuv", "Moliya", "Xaridlar", "Kadrlar"] },
  ru: { core: "Единая база", mods: ["Склад", "Производство", "Продажи", "Финансы", "Закупки", "Кадры"] },
  en: { core: "One database", mods: ["Warehouse", "Production", "Sales", "Finance", "Purchasing", "HR"] },
};

const POS = [
  { x: 96, y: 60 }, { x: 320, y: 34 }, { x: 544, y: 60 },
  { x: 96, y: 348 }, { x: 320, y: 380 }, { x: 544, y: 348 },
];

export function ErpModules({ locale }: { locale: Locale }) {
  const { core, mods } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${core}: ${mods.join(", ")}`}>
      <defs>
        <linearGradient id="erp-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="erp-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* Bog'lovchi chiziqlar */}
      <g fill="none" stroke="url(#erp-line)" strokeWidth="2" opacity="0.75">
        {POS.map((p, i) => (
          <path key={i} className="cs-line" style={d(320 + i * 110)} d={`M320 220 L${p.x + 56} ${p.y + 30}`} />
        ))}
      </g>

      {/* Markaziy baza */}
      <g className="cs-node" style={d(0)}>
        <ellipse cx="320" cy="196" rx="72" ry="18" fill="url(#erp-grad)" />
        <rect x="248" y="196" width="144" height="48" fill="url(#erp-grad)" />
        <ellipse cx="320" cy="244" rx="72" ry="18" fill="url(#erp-grad)" />
        <ellipse cx="320" cy="196" rx="72" ry="18" fill="#fff" opacity="0.22" />
        <text x="320" y="278" textAnchor="middle" className="fill-[var(--color-secondary)] text-[12px] font-medium">
          {core}
        </text>
      </g>

      {/* Modullar */}
      {POS.map((p, i) => (
        <g key={mods[i]} className="cs-node" style={d(420 + i * 110)}>
          <rect x={p.x} y={p.y} width="112" height="60" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
          <circle cx={p.x + 18} cy={p.y + 20} r="6" fill="url(#erp-grad)" />
          <rect x={p.x + 32} y={p.y + 16} width="58" height="7" rx="2" fill="var(--color-line-strong)" />
          <rect x={p.x + 14} y={p.y + 36} width="76" height="6" rx="2" fill="var(--color-line)" />
          <text x={p.x + 56} y={p.y + 76} textAnchor="middle" className="fill-[var(--color-tertiary)] text-[11px]">
            {mods[i]}
          </text>
        </g>
      ))}

      {/* Ma'lumot oqimi */}
      {[0, 2, 4].map((i) => (
        <circle key={i} className="erp-flow" style={{ ...d(1400 + i * 300), offsetPath: `path("M320 220 L${POS[i].x + 56} ${POS[i].y + 30}")` } as React.CSSProperties} r="4" fill="url(#erp-grad)" />
      ))}
    </svg>
  );
}
