import type { Locale } from "@/i18n/routing";

/** Kontekst reklama — e'londan arizagacha voronka. */
const L: Record<Locale, { ad: string; steps: string[]; cost: string }> = {
  uz: { ad: "Reklama", steps: ["Ko'rsatish", "Bosish", "Ariza"], cost: "Ariza narxi" },
  ru: { ad: "Реклама", steps: ["Показы", "Клики", "Заявки"], cost: "Стоимость заявки" },
  en: { ad: "Ad", steps: ["Impressions", "Clicks", "Enquiries"], cost: "Cost per enquiry" },
};

export function AdsFunnel({ locale }: { locale: Locale }) {
  const { ad, steps, cost } = L[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  const W = [560, 380, 200];
  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={steps.join(" → ")}>
      <defs>
        <linearGradient id="af2-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" /><stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* E'lon */}
      <g className="cs-node" style={d(0)}>
        <rect x="120" y="20" width="400" height="72" rx="3" fill="var(--color-surface)" stroke="url(#af2-grad)" strokeWidth="2" />
        <rect x="142" y="38" width="42" height="18" rx="2" fill="url(#af2-grad)" />
        <text x="163" y="51" textAnchor="middle" className="fill-white text-[10px] font-semibold">{ad}</text>
        <rect x="194" y="40" width="180" height="8" rx="2" fill="url(#af2-grad)" />
        <rect x="142" y="66" width="300" height="6" rx="2" fill="var(--color-line-strong)" />
        <rect x="142" y="78" width="220" height="6" rx="2" fill="var(--color-line)" />
      </g>

      {/* Voronka bosqichlari */}
      {W.map((w, i) => (
        <g key={i} className="cs-node" style={d(320 + i * 260)}>
          <rect x={(640 - w) / 2} y={124 + i * 80} width={w} height="60" rx="3"
            fill="url(#af2-grad)" opacity={0.2 + i * 0.28} />
          <text x="320" y={160 + i * 80} textAnchor="middle"
            className="fill-[var(--color-foreground)] text-[13px] font-semibold">{steps[i]}</text>
        </g>
      ))}

      {/* Bosish kursori */}
      <g className="tg-tap" aria-hidden>
        <circle cx="0" cy="0" r="15" fill="url(#af2-grad)" opacity="0.28" />
        <circle cx="0" cy="0" r="6" fill="url(#af2-grad)" />
      </g>

      {/* Ariza narxi */}
      <g className="cs-serp" style={d(1300)}>
        <rect x="120" y="368" width="400" height="52" rx="3" fill="var(--color-surface)" stroke="var(--color-line-brand)" />
        <text x="144" y="392" className="fill-[var(--color-tertiary)] text-[11px]">{cost}</text>
        <rect x="144" y="400" width="120" height="10" rx="2" fill="url(#af2-grad)" />
        <path className="af-arrow" style={d(1600)} d="M420 394 L460 394" stroke="url(#af2-grad)" strokeWidth="2.5" fill="none" />
        <path d="M456 388 l8 6 -8 6 z" fill="url(#af2-grad)" transform="rotate(90 460 394)" />
      </g>
    </svg>
  );
}
