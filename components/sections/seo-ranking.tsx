import type { Locale } from "@/i18n/routing";

/** SEO — qidiruv natijalarida ko'tarilish. */
const L: Record<Locale, { serp: string; you: string; growth: string }> = {
  uz: { serp: "Qidiruv natijalari", you: "Sizning saytingiz", growth: "Organik trafik" },
  ru: { serp: "Результаты поиска", you: "Ваш сайт", growth: "Органический трафик" },
  en: { serp: "Search results", you: "Your site", growth: "Organic traffic" },
};

export function SeoRanking({ locale }: { locale: Locale }) {
  const { serp, you, growth } = L[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${serp}: ${you}`}>
      <defs>
        <linearGradient id="sr-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" /><stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="sr-fill" gradientUnits="userSpaceOnUse" x1="0" y1="270" x2="0" y2="400">
          <stop offset="0%" stopColor="var(--grad-a)" stopOpacity="0.3" /><stop offset="100%" stopColor="var(--grad-a)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <text x="20" y="26" className="fill-[var(--color-tertiary)] text-[12px]">{serp}</text>
      <g className="cs-node" style={d(0)}>
        <rect x="20" y="40" width="300" height="200" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="38" y={58 + i * 44} width="264" height="34" rx="2" fill="var(--color-surface)" stroke="var(--color-line)" />
            <rect x="52" y={68 + i * 44} width={140 - i * 14} height="7" rx="2" fill="var(--color-line-strong)" />
            <rect x="52" y={80 + i * 44} width={196 - i * 20} height="5" rx="2" fill="var(--color-line)" />
          </g>
        ))}
      </g>

      {/* Sizning saytingiz yuqoriga ko'tariladi */}
      <g className="sr-rise">
        <rect x="38" y="58" width="264" height="34" rx="2" fill="var(--color-surface)" stroke="url(#sr-grad)" strokeWidth="2" />
        <rect x="52" y="68" width="150" height="7" rx="2" fill="url(#sr-grad)" />
        <rect x="52" y="80" width="204" height="5" rx="2" fill="var(--color-line-strong)" />
        <circle cx="288" cy="75" r="7" fill="url(#sr-grad)" />
        <path d="M288 71 v8 M284 75 l4 -4 4 4" stroke="#fff" strokeWidth="1.6" fill="none" />
      </g>
      <text x="20" y="262" className="fill-[var(--color-tertiary)] text-[11px]">{you}</text>

      {/* Trafik grafigi */}
      <g className="cs-node" style={d(700)}>
        <rect x="344" y="40" width="276" height="200" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <text x="364" y="66" className="fill-[var(--color-secondary)] text-[12px] font-medium">{growth}</text>
      </g>
      <path className="mvp-area" style={d(1000)} d="M364 216 L416 208 L468 192 L520 162 L572 126 L600 106 L600 216 Z" fill="url(#sr-fill)" />
      <path className="mvp-curve" style={d(1000)} d="M364 216 L416 208 L468 192 L520 162 L572 126 L600 106" fill="none" stroke="url(#sr-grad)" strokeWidth="3" strokeLinecap="square" />

      {/* Uch ustun: texnik, kontent, havolalar */}
      {[0, 1, 2].map((i) => (
        <g key={i} className="cs-node" style={d(1300 + i * 180)}>
          <rect x={20 + i * 208} y="288" width="184" height="128" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
          <circle cx={44 + i * 208} cy="316" r="9" fill="url(#sr-grad)" opacity={0.95 - i * 0.2} />
          <rect x={62 + i * 208} y="311" width={92 - i * 10} height="8" rx="2" fill="var(--color-line-strong)" />
          {[0, 1, 2].map((j) => (
            <rect key={j} x={40 + i * 208} y={342 + j * 20} width={140 - j * 22} height="6" rx="2" fill="var(--color-line)" />
          ))}
        </g>
      ))}
    </svg>
  );
}
