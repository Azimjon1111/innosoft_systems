import type { Locale } from "@/i18n/routing";

/**
 * Korporativ sayt tuzilmasi — jonli illyustratsiya.
 * Bosh sahifadan bo'limlarga chiziqlar chizilib boradi, bo'limlar
 * navbat bilan paydo bo'ladi, har birining ostida ichki sahifalar
 * ko'rinadi. Yuqorida til belgisi uz → ru → en bo'lib almashadi.
 * Butunlay SVG + CSS: qo'shimcha rasm yuklanmaydi.
 */

const LABELS: Record<Locale, { root: string; nodes: string[] }> = {
  uz: {
    root: "Bosh sahifa",
    nodes: ["Xizmatlar", "Loyihalar", "Yangiliklar", "Aloqa"],
  },
  ru: {
    root: "Главная",
    nodes: ["Услуги", "Проекты", "Новости", "Контакты"],
  },
  en: {
    root: "Home",
    nodes: ["Services", "Projects", "News", "Contact"],
  },
};

const COL_X = [96, 256, 416, 552];

export function CorporateStructure({ locale }: { locale: Locale }) {
  const { root, nodes } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${root} → ${nodes.join(", ")}`}>
      <defs>
        <linearGradient id="cs-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        {/* Chiziqlar uchun alohida gradient: to'g'ri chiziqning bounding box'i
            nol balandlikda bo'ladi va objectBoundingBox gradienti ishlamaydi */}
        <linearGradient id="cs-grad-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* ── Bosh sahifa ── */}
      <g className="cs-node" style={d(0)}>
        <rect x="230" y="26" width="180" height="62" rx="3" fill="url(#cs-grad)" />
        <rect x="248" y="44" width="86" height="9" rx="2" fill="#fff" opacity="0.9" />
        <rect x="248" y="60" width="128" height="7" rx="2" fill="#fff" opacity="0.55" />
        <text
          x="320"
          y="106"
          textAnchor="middle"
          className="fill-[var(--color-secondary)] text-[13px] font-medium"
        >
          {root}
        </text>
      </g>

      {/* Til belgisi — uz / ru / en almashadi */}
      <g className="cs-node" style={d(200)}>
        <rect
          x="426"
          y="34"
          width="46"
          height="22"
          rx="2"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <text x="449" y="49" textAnchor="middle" className="fill-[var(--color-secondary)] text-[11px] font-semibold">
          <tspan className="cs-lang cs-lang-1">UZ</tspan>
          <tspan className="cs-lang cs-lang-2" x="449">RU</tspan>
          <tspan className="cs-lang cs-lang-3" x="449">EN</tspan>
        </text>
      </g>

      {/* ── Bog'lovchi chiziqlar ── */}
      <g fill="none" stroke="url(#cs-grad-line)" strokeWidth="2">
        <path className="cs-line" style={d(320)} d="M320 118 L320 152" />
        <path className="cs-line" style={d(420)} d="M96 152 L552 152" />
        {COL_X.map((x, i) => (
          <path key={x} className="cs-line" style={d(560 + i * 90)} d={`M${x} 152 L${x} 186`} />
        ))}
      </g>

      {/* ── Bo'limlar ── */}
      {COL_X.map((x, i) => (
        <g key={nodes[i]} className="cs-node" style={d(620 + i * 90)}>
          <rect
            x={x - 62}
            y="186"
            width="124"
            height="54"
            rx="3"
            fill="var(--color-surface)"
            stroke="var(--color-line-strong)"
          />
          <circle cx={x - 44} cy="206" r="5" fill="url(#cs-grad)" />
          <rect x={x - 32} y="202" width="58" height="7" rx="2" fill="var(--color-line-strong)" />
          <rect x={x - 44} y="220" width="76" height="6" rx="2" fill="var(--color-line)" />
          <text
            x={x}
            y="258"
            textAnchor="middle"
            className="fill-[var(--color-tertiary)] text-[12px]"
          >
            {nodes[i]}
          </text>
        </g>
      ))}

      {/* ── Ichki sahifalar ── */}
      {COL_X.map((x, i) =>
        [0, 1, 2].map((j) => (
          <g key={`${x}-${j}`} className="cs-node" style={d(900 + i * 90 + j * 60)}>
            <rect
              x={x - 48}
              y={282 + j * 30}
              width="96"
              height="20"
              rx="2"
              fill="var(--color-bg-elevated)"
              stroke="var(--color-line)"
            />
            <rect x={x - 38} y={289 + j * 30} width={54 - j * 12} height="6" rx="2" fill="var(--color-line-strong)" />
          </g>
        ))
      )}

      {/* ── Google natijasi: har bir sahifa alohida chiqadi ── */}
      <g className="cs-serp" style={d(1500)}>
        <rect
          x="196"
          y="386"
          width="248"
          height="40"
          rx="3"
          fill="var(--color-surface)"
          stroke="var(--color-line-brand)"
        />
        <circle cx="216" cy="406" r="7" fill="url(#cs-grad)" />
        <rect x="232" y="396" width="120" height="7" rx="2" fill="url(#cs-grad)" />
        <rect x="232" y="410" width="188" height="6" rx="2" fill="var(--color-line-strong)" />
      </g>
    </svg>
  );
}
