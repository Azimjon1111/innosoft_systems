import type { Locale } from "@/i18n/routing";

/** IT konsalting — tahlildan yozma TZ gacha. */
const L: Record<Locale, { audit: string; doc: string; items: string[] }> = {
  uz: { audit: "Jarayon tahlili", doc: "Texnik topshiriq", items: ["Tavsiya", "Smeta", "Yo'l xaritasi"] },
  ru: { audit: "Анализ процессов", doc: "Техническое задание", items: ["Рекомендация", "Смета", "Дорожная карта"] },
  en: { audit: "Process analysis", doc: "Technical spec", items: ["Recommendation", "Budget", "Roadmap"] },
};

export function ConsultingDoc({ locale }: { locale: Locale }) {
  const { audit, doc, items } = L[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${audit} → ${doc}`}>
      <defs>
        <linearGradient id="cd-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" /><stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="cd-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" /><stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      <text x="20" y="26" className="fill-[var(--color-tertiary)] text-[12px]">{audit}</text>
      <g className="cs-node" style={d(0)}>
        <rect x="20" y="40" width="250" height="212" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="40" y={62 + i * 48} width="210" height="34" rx="2" fill="var(--color-surface)" stroke="var(--color-line)" />
            <circle cx="58" cy={79 + i * 48} r="6" fill="url(#cd-grad)" opacity={0.85 - i * 0.15} />
            <rect x="72" y={70 + i * 48} width={128 - i * 18} height="6" rx="2" fill="var(--color-line-strong)" />
            <rect x="72" y={83 + i * 48} width={84 - i * 12} height="5" rx="2" fill="var(--color-line)" />
          </g>
        ))}
      </g>

      <path className="cs-line" style={d(500)} d="M282 146 L352 146" stroke="url(#cd-line)" strokeWidth="2.5" fill="none" />
      <g className="cs-node" style={d(660)}><path d="M346 139 l10 7 -10 7 z" fill="url(#cd-grad)" /></g>

      <text x="372" y="26" className="fill-[var(--color-tertiary)] text-[12px]">{doc}</text>
      <g className="cs-node" style={d(720)}>
        <rect x="372" y="40" width="248" height="300" rx="3" fill="var(--color-surface)" stroke="url(#cd-grad)" strokeWidth="2" />
        <rect x="372" y="40" width="248" height="8" fill="url(#cd-grad)" />
        <rect x="396" y="72" width="132" height="12" rx="2" fill="url(#cd-grad)" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="396" y={102 + i * 18} width={i % 2 ? 168 : 200} height="6" rx="2" fill="var(--color-line-strong)" opacity={0.85 - i * 0.08} />
        ))}
        <rect x="396" y="224" width="200" height="1" fill="var(--color-line)" />
        {[0, 1, 2].map((i) => (
          <g key={i} className="cs-node" style={d(1000 + i * 180)}>
            <circle cx="406" cy={248 + i * 28} r="6" fill="url(#cd-grad)" />
            <path d={`M402 ${248 + i * 28} L405 ${251 + i * 28} L411 ${244 + i * 28}`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="square" />
            <text x="422" y={252 + i * 28} className="fill-[var(--color-secondary)] text-[11px]">{items[i]}</text>
          </g>
        ))}
      </g>

      <g className="cs-serp" style={d(1600)}>
        <rect x="20" y="284" width="250" height="56" rx="3" fill="var(--color-surface)" stroke="var(--color-line-brand)" />
        <circle cx="48" cy="312" r="12" fill="url(#cd-grad)" />
        <path d="M42 312 L47 317 L55 306" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
        <rect x="72" y="302" width="150" height="7" rx="2" fill="var(--color-line-strong)" />
        <rect x="72" y="316" width="104" height="6" rx="2" fill="var(--color-line)" />
      </g>
    </svg>
  );
}
