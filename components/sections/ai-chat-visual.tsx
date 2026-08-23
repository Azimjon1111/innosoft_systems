import type { Locale } from "@/i18n/routing";

/**
 * AI chatbot — jonli suhbat illyustratsiyasi.
 * Mijoz savoli chiqadi, bot "yozmoqda" nuqtalari yonadi, so'ng javob
 * paydo bo'ladi va pastda ariza CRM'ga tushadi. Chapda bilim bazasi.
 */

const LABELS: Record<Locale, { kb: string; typing: string; lead: string }> = {
  uz: { kb: "Bilim bazasi", typing: "yozmoqda…", lead: "Ariza CRM'ga tushdi" },
  ru: { kb: "База знаний", typing: "печатает…", lead: "Заявка ушла в CRM" },
  en: { kb: "Knowledge base", typing: "typing…", lead: "Enquiry sent to CRM" },
};

export function AiChatVisual({ locale }: { locale: Locale }) {
  const { kb, typing, lead } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${kb} → ${lead}`}>
      <defs>
        <linearGradient id="ai-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <linearGradient id="ai-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="440">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* Bilim bazasi */}
      <g className="cs-node" style={d(0)}>
        <rect x="16" y="96" width="150" height="180" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <text x="32" y="122" className="fill-[var(--color-tertiary)] text-[11px]">{kb}</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="32" y={138 + i * 32} width="118" height="22" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
            <circle cx="45" cy={149 + i * 32} r="4" fill="url(#ai-grad)" opacity={0.8 - i * 0.12} />
            <rect x="56" y={146 + i * 32} width={78 - i * 12} height="6" rx="2" fill="var(--color-line-strong)" />
          </g>
        ))}
      </g>
      <path className="cs-line" style={d(240)} d="M168 186 L214 186" stroke="url(#ai-line)" strokeWidth="2" fill="none" />

      {/* Suhbat oynasi */}
      <g className="cs-node" style={d(180)}>
        <rect x="216" y="24" width="408" height="316" rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <rect x="216" y="24" width="408" height="42" rx="4" fill="var(--color-bg-elevated)" />
        <circle cx="242" cy="45" r="11" fill="url(#ai-grad)" />
        <rect x="260" y="41" width="86" height="8" rx="2" fill="var(--color-line-strong)" />
      </g>

      {/* Mijoz savoli */}
      <g className="cs-node" style={d(420)}>
        <rect x="340" y="88" width="260" height="46" rx="3" fill="url(#ai-grad)" opacity="0.16" />
        <rect x="360" y="102" width="180" height="7" rx="2" fill="var(--color-line-strong)" />
        <rect x="360" y="116" width="118" height="6" rx="2" fill="var(--color-line)" />
      </g>

      {/* "yozmoqda" */}
      <g className="ai-typing" style={d(760)}>
        <rect x="240" y="150" width="96" height="30" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        {[0, 1, 2].map((i) => (
          <circle key={i} className={`ai-dot ai-dot-${i + 1}`} cx={262 + i * 18} cy="165" r="4" fill="url(#ai-grad)" />
        ))}
        <text x="240" y="198" className="fill-[var(--color-tertiary)] text-[10px]">{typing}</text>
      </g>

      {/* Bot javobi */}
      <g className="cs-node" style={d(1500)}>
        <rect x="240" y="150" width="300" height="80" rx="3" fill="var(--color-bg-elevated)" stroke="url(#ai-grad)" />
        <rect x="260" y="170" width="240" height="7" rx="2" fill="var(--color-line-strong)" />
        <rect x="260" y="186" width="196" height="6" rx="2" fill="var(--color-line)" />
        <rect x="260" y="202" width="132" height="6" rx="2" fill="var(--color-line)" />
      </g>

      {/* Ariza tugmasi */}
      <g className="cs-node" style={d(1800)}>
        <rect x="240" y="248" width="160" height="34" rx="2" fill="url(#ai-grad)" />
        <rect x="266" y="262" width="108" height="7" rx="2" fill="#fff" opacity="0.9" />
      </g>

      {/* CRM tasdig'i */}
      <g className="cs-serp" style={d(2100)}>
        <rect x="216" y="368" width="408" height="46" rx="3" fill="var(--color-surface)" stroke="var(--color-line-brand)" />
        <circle cx="244" cy="391" r="11" fill="url(#ai-grad)" />
        <path d="M239 391 L243 395 L250 386" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
        <text x="266" y="396" className="fill-[var(--color-secondary)] text-[12px]">{lead}</text>
      </g>
    </svg>
  );
}
