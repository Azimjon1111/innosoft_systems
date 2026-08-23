import type { Locale } from "@/i18n/routing";

/**
 * Avtomatlashtirish — «oldin / keyin» illyustratsiyasi.
 * Chapda qo'lda bajariladigan uzun zanjir, o'ngda esa avtomatik
 * oqim: ariza kelib, o'zi qayta ishlanadi va hujjat chiqadi.
 */

const LABELS: Record<Locale, { before: string; after: string; saved: string }> = {
  uz: { before: "Qo'lda", after: "Avtomatik", saved: "Vaqt tejaldi" },
  ru: { before: "Вручную", after: "Автоматически", saved: "Время сэкономлено" },
  en: { before: "Manual", after: "Automated", saved: "Time saved" },
};

export function AutomationFlow({ locale }: { locale: Locale }) {
  const { before, after, saved } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${before} → ${after}`}>
      <defs>
        <linearGradient id="af-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* ── Oldin: qo'lda ── */}
      <text x="24" y="26" className="fill-[var(--color-tertiary)] text-[12px]">{before}</text>
      <g className="cs-node" style={d(0)}>
        <rect x="24" y="40" width="264" height="176" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={44 + (i % 2) * 8} y={62 + i * 30} width="180" height="20" rx="2" fill="var(--color-surface)" stroke="var(--color-line)" />
            <circle cx={56 + (i % 2) * 8} cy={72 + i * 30} r="4" fill="var(--color-tertiary)" opacity="0.5" />
            <rect x={68 + (i % 2) * 8} y={69 + i * 30} width={92 - i * 8} height="5" rx="2" fill="var(--color-line-strong)" />
            <path d={`M236 ${72 + i * 30} l7 -5 v10 z`} fill="var(--color-tertiary)" opacity="0.45" />
          </g>
        ))}
      </g>

      {/* ── Keyin: avtomatik ── */}
      <text x="352" y="26" className="fill-[var(--color-tertiary)] text-[12px]">{after}</text>
      <g className="cs-node" style={d(400)}>
        <rect x="352" y="40" width="264" height="176" rx="3" fill="var(--color-surface)" stroke="url(#af-grad)" strokeWidth="2" />
        <rect x="376" y="70" width="216" height="34" rx="2" fill="url(#af-grad)" opacity="0.16" />
        <circle cx="396" cy="87" r="8" fill="url(#af-grad)" />
        <rect x="412" y="83" width="120" height="7" rx="2" fill="var(--color-line-strong)" />
        <path className="af-arrow" style={d(700)} d="M484 112 L484 140" stroke="url(#af-grad)" strokeWidth="2.5" fill="none" />
        <rect x="376" y="148" width="216" height="46" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        <circle cx="398" cy="171" r="9" fill="url(#af-grad)" />
        <path d="M393 171 L397 175 L404 166" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
        <rect x="416" y="160" width="140" height="7" rx="2" fill="url(#af-grad)" opacity="0.7" />
        <rect x="416" y="175" width="96" height="6" rx="2" fill="var(--color-line)" />
      </g>

      {/* ── Tejalgan vaqt ── */}
      <g className="cs-node" style={d(900)}>
        <rect x="24" y="256" width="592" height="160" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <text x="48" y="286" className="fill-[var(--color-secondary)] text-[12px] font-medium">{saved}</text>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect className="crm-bar" style={{ ...d(1100 + i * 140), transformOrigin: "0px 396px" } as React.CSSProperties}
            x={64 + i * 140} y={396 - (40 + i * 26)} width="44" height={40 + i * 26} rx="2" fill="var(--color-line)" />
          <rect className="crm-bar" style={{ ...d(1200 + i * 140), transformOrigin: "0px 396px" } as React.CSSProperties}
            x={116 + i * 140} y={396 - (30 - i * 6)} width="44" height={30 - i * 6} rx="2" fill="url(#af-grad)" />
        </g>
      ))}
    </svg>
  );
}
