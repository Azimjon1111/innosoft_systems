import type { Locale } from "@/i18n/routing";

/**
 * MVP sprintlari — jonli illyustratsiya.
 * Yuqorida sprintlar navbat bilan to'ladi (progress), o'rtada har
 * sprintdan keyingi "ishlaydigan versiya" belgisi paydo bo'ladi,
 * pastda esa foydalanuvchilar grafigi o'sib boradi.
 * Butunlay SVG + CSS: qo'shimcha rasm yuklanmaydi.
 */

const LABELS: Record<Locale, { sprints: string; users: string; live: string }> = {
  uz: { sprints: "Sprintlar", users: "Foydalanuvchilar", live: "Ishga tushdi" },
  ru: { sprints: "Спринты", users: "Пользователи", live: "Запущено" },
  en: { sprints: "Sprints", users: "Users", live: "Live" },
};

const SPRINT_X = [24, 176, 328, 480];

export function MvpSprints({ locale }: { locale: Locale }) {
  const { sprints, users, live } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${sprints} → ${users} → ${live}`}>
      <defs>
        <linearGradient id="mvp-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="mvp-fill" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="400">
          <stop offset="0%" stopColor="var(--grad-a)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--grad-a)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <text x="24" y="26" className="fill-[var(--color-tertiary)] text-[12px]">
        {sprints}
      </text>

      {/* ── Sprintlar ── */}
      {SPRINT_X.map((x, i) => (
        <g key={i} className="mvp-in" style={d(i * 180)}>
          <rect
            x={x}
            y="44"
            width="136"
            height="94"
            rx="3"
            fill="var(--color-surface)"
            stroke="var(--color-line-strong)"
          />
          <rect x={x + 14} y="60" width="42" height="7" rx="2" fill="var(--color-line-strong)" />
          {/* Progress: sprint to'ladi */}
          <rect x={x + 14} y="80" width="108" height="8" rx="2" fill="var(--color-line)" />
          <rect
            className="mvp-fill-bar"
            style={{ ...d(i * 180 + 220), transformOrigin: `${x + 14}px 84px` } as React.CSSProperties}
            x={x + 14}
            y="80"
            width="108"
            height="8"
            rx="2"
            fill="url(#mvp-grad)"
          />
          {/* Ishlaydigan versiya belgisi */}
          <g className="mvp-check" style={d(i * 180 + 520)}>
            <circle cx={x + 24} cy="114" r="9" fill="url(#mvp-grad)" />
            <path d={`M${x + 19} 114 L${x + 23} 118 L${x + 30} 109`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
            <rect x={x + 40} y="110" width={62 - i * 8} height="7" rx="2" fill="var(--color-line-strong)" />
          </g>
        </g>
      ))}

      {/* Sprintlar orasidagi strelkalar */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className="mvp-arrow"
          style={d(140 + i * 180)}
          d={`M${SPRINT_X[i] + 138} 91 L${SPRINT_X[i + 1] - 4} 91`}
          stroke="url(#mvp-grad)"
          strokeWidth="2"
          fill="none"
        />
      ))}

      {/* ── Foydalanuvchilar grafigi ── */}
      <g className="mvp-in" style={d(820)}>
        <rect
          x="24"
          y="176"
          width="592"
          height="240"
          rx="3"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <text x="46" y="206" className="fill-[var(--color-secondary)] text-[12px] font-medium">
          {users}
        </text>
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1="46"
            y1={272 + i * 44}
            x2="594"
            y2={272 + i * 44}
            stroke="var(--color-line)"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* O'suvchi maydon va chiziq */}
      <path
        className="mvp-area"
        style={d(1120)}
        d="M46 396 L156 380 L266 352 L376 306 L486 258 L594 224 L594 396 Z"
        fill="url(#mvp-fill)"
      />
      <path
        className="mvp-curve"
        style={d(1120)}
        d="M46 396 L156 380 L266 352 L376 306 L486 258 L594 224"
        fill="none"
        stroke="url(#mvp-grad)"
        strokeWidth="3"
        strokeLinecap="square"
      />

      {/* Ishga tushish nuqtasi */}
      <g className="mvp-live" style={d(1600)}>
        <circle cx="376" cy="306" r="7" fill="url(#mvp-grad)" stroke="var(--color-bg)" strokeWidth="3" />
        <rect
          x="298"
          y="256"
          width="156"
          height="34"
          rx="3"
          fill="var(--color-bg-elevated)"
          stroke="var(--color-line-brand)"
        />
        <circle cx="318" cy="273" r="5" fill="url(#mvp-grad)" />
        <text x="332" y="277" className="fill-[var(--color-secondary)] text-[11px] font-medium">
          {live}
        </text>
      </g>
    </svg>
  );
}
