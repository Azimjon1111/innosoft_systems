import type { Locale } from "@/i18n/routing";

/**
 * IT autsorsing — jamoa illyustratsiyasi.
 * Chapda sizning kompaniyangiz, o'ngda esa biriktiriladigan jamoa:
 * mutaxassislar navbat bilan qo'shiladi va loyihaga ulanadi.
 */

const LABELS: Record<Locale, { you: string; team: string; roles: string[] }> = {
  uz: { you: "Sizning loyihangiz", team: "Bizning jamoa", roles: ["Texnik rahbar", "Backend", "Frontend", "QA / Dizayn"] },
  ru: { you: "Ваш проект", team: "Наша команда", roles: ["Техлид", "Backend", "Frontend", "QA / Дизайн"] },
  en: { you: "Your project", team: "Our team", roles: ["Tech lead", "Backend", "Frontend", "QA / Design"] },
};

export function OutsourceTeam({ locale }: { locale: Locale }) {
  const { you, team, roles } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${you} + ${team}`}>
      <defs>
        <linearGradient id="ot-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="ot-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* Sizning loyihangiz */}
      <g className="cs-node" style={d(0)}>
        <rect x="24" y="120" width="200" height="200" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <rect x="24" y="120" width="200" height="6" fill="url(#ot-grad)" />
        <rect x="48" y="152" width="104" height="10" rx="2" fill="url(#ot-grad)" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="48" y={186 + i * 40} width="152" height="28" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
            <circle cx="64" cy={200 + i * 40} r="5" fill="url(#ot-grad)" opacity="0.6" />
            <rect x="78" y={197 + i * 40} width={94 - i * 16} height="6" rx="2" fill="var(--color-line-strong)" />
          </g>
        ))}
        <text x="124" y="342" textAnchor="middle" className="fill-[var(--color-tertiary)] text-[11px]">{you}</text>
      </g>

      {/* Ulanish chiziqlari */}
      <g fill="none" stroke="url(#ot-line)" strokeWidth="2">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} className="cs-line" style={d(500 + i * 160)} d={`M226 220 C 280 220, 300 ${72 + i * 92}, 356 ${72 + i * 92}`} />
        ))}
      </g>

      {/* Jamoa */}
      <text x="360" y="26" className="fill-[var(--color-tertiary)] text-[12px]">{team}</text>
      {roles.map((role, i) => (
        <g key={role} className="cs-node" style={d(560 + i * 160)}>
          <rect x="356" y={44 + i * 92} width="260" height="56" rx="3" fill="var(--color-surface)" stroke={i === 0 ? "url(#ot-grad)" : "var(--color-line-strong)"} strokeWidth={i === 0 ? 2 : 1} />
          <circle cx="384" cy={72 + i * 92} r="14" fill="url(#ot-grad)" opacity={i === 0 ? 1 : 0.72} />
          <circle cx="384" cy={67 + i * 92} r="5" fill="#fff" opacity="0.9" />
          <path d={`M375 ${82 + i * 92} a9 9 0 0 1 18 0 z`} fill="#fff" opacity="0.9" />
          <rect x="412" y={62 + i * 92} width="120" height="8" rx="2" fill="var(--color-line-strong)" />
          <text x="412" y={88 + i * 92} className="fill-[var(--color-tertiary)] text-[11px]">{role}</text>
        </g>
      ))}
    </svg>
  );
}
