import type { Locale } from "@/i18n/routing";

/**
 * Mobil ilova — bitta koddan ikkala platforma.
 * Markazda kod bloki, undan chapga iOS va o'ngga Android telefoni
 * chiqadi; pastda store rozetkalari va push-bildirishnoma.
 */

const LABELS: Record<Locale, { code: string; push: string }> = {
  uz: { code: "Bitta kod", push: "Yangi buyurtma" },
  ru: { code: "Один код", push: "Новый заказ" },
  en: { code: "One codebase", push: "New order" },
};

function Phone({ x, label, d }: { x: number; label: string; d: React.CSSProperties }) {
  return (
    <g className="cs-node" style={d}>
      <rect x={x} y="120" width="150" height="270" rx="22" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeWidth="2" />
      <rect x={x + 50} y="132" width="50" height="6" rx="3" fill="var(--color-line-strong)" />
      <rect x={x + 14} y="152" width="122" height="62" rx="3" fill="url(#md-grad)" opacity="0.16" />
      <rect x={x + 28} y="172" width="66" height="9" rx="2" fill="url(#md-grad)" />
      <rect x={x + 28} y="188" width="94" height="6" rx="2" fill="var(--color-line-strong)" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x + 14} y={228 + i * 40} width="122" height="32" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
          <circle cx={x + 30} cy={244 + i * 40} r="5" fill="url(#md-grad)" opacity={0.85 - i * 0.18} />
          <rect x={x + 44} y={241 + i * 40} width={62 - i * 10} height="6" rx="2" fill="var(--color-line-strong)" />
        </g>
      ))}
      <rect x={x + 14} y="352" width="122" height="26" rx="2" fill="url(#md-grad)" />
      <text x={x + 75} y="410" textAnchor="middle" className="fill-[var(--color-tertiary)] text-[12px] font-medium">{label}</text>
    </g>
  );
}

export function MobileDevices({ locale }: { locale: Locale }) {
  const { code, push } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${code}: iOS, Android`}>
      <defs>
        <linearGradient id="md-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="md-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* Bitta kod bloki */}
      <g className="cs-node" style={d(0)}>
        <rect x="236" y="16" width="168" height="62" rx="3" fill="url(#md-grad)" />
        <rect x="256" y="34" width="72" height="8" rx="2" fill="#fff" opacity="0.9" />
        <rect x="256" y="50" width="112" height="6" rx="2" fill="#fff" opacity="0.55" />
        <text x="320" y="98" textAnchor="middle" className="fill-[var(--color-secondary)] text-[12px] font-medium">{code}</text>
      </g>

      {/* Ikkiga ajralish */}
      <g fill="none" stroke="url(#md-line)" strokeWidth="2">
        <path className="cs-line" style={d(240)} d="M320 106 L320 118 M320 118 C 320 118, 150 118, 90 132" />
        <path className="cs-line" style={d(240)} d="M320 118 C 320 118, 490 118, 550 132" />
      </g>

      <Phone x={16} label="iOS" d={d(520)} />
      <Phone x={474} label="Android" d={d(680)} />

      {/* Push-bildirishnoma */}
      <g className="md-push" style={d(1400)}>
        <rect x="212" y="180" width="216" height="46" rx="4" fill="var(--color-surface)" stroke="var(--color-line-brand)" />
        <circle cx="240" cy="203" r="12" fill="url(#md-grad)" />
        <path d="M240 197 v8 M235 203 h10" stroke="#fff" strokeWidth="1.8" />
        <rect x="262" y="192" width="112" height="7" rx="2" fill="var(--color-line-strong)" />
        <text x="262" y="216" className="fill-[var(--color-tertiary)] text-[11px]">{push}</text>
      </g>

      {/* Store rozetkalari */}
      <g className="cs-node" style={d(1700)}>
        {["App Store", "Play Market"].map((n, i) => (
          <g key={n}>
            <rect x={196 + i * 132} y="256" width="124" height="34" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
            <circle cx={214 + i * 132} cy="273" r="7" fill="url(#md-grad)" />
            <text x={228 + i * 132} y="277" className="fill-[var(--color-tertiary)] text-[10px] font-medium">{n}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
