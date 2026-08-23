import type { Locale } from "@/i18n/routing";

/** Texnik qo'llab-quvvatlash — monitoring paneli. */
const L: Record<Locale, { up: string; backup: string; days: string }> = {
  uz: { up: "Sayt ishlamoqda", backup: "Zaxira nusxa olindi", days: "30 kunlik holat" },
  ru: { up: "Сайт работает", backup: "Резервная копия создана", days: "Статус за 30 дней" },
  en: { up: "Site is up", backup: "Backup completed", days: "Last 30 days" },
};

export function UptimeMonitor({ locale }: { locale: Locale }) {
  const { up, backup, days } = L[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  const BARS = Array.from({ length: 30 }, (_, i) => (i === 11 || i === 23 ? 0.35 : 1));
  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${up} · ${days}`}>
      <defs>
        <linearGradient id="um-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" /><stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      <g className="cs-node" style={d(0)}>
        <rect x="20" y="24" width="600" height="392" rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
        <rect x="20" y="24" width="600" height="52" rx="4" fill="var(--color-bg-elevated)" />
        <circle className="um-pulse" cx="48" cy="50" r="8" fill="url(#um-grad)" />
        <text x="68" y="55" className="fill-[var(--color-foreground)] text-[13px] font-semibold">{up}</text>
      </g>

      <text x="44" y="112" className="fill-[var(--color-tertiary)] text-[11px]">{days}</text>
      {BARS.map((v, i) => (
        <rect key={i} className="crm-bar" style={{ ...d(220 + i * 26), transformOrigin: "0px 176px" } as React.CSSProperties}
          x={44 + i * 18} y="128" width="12" height="48" rx="2"
          fill={v === 1 ? "url(#um-grad)" : "var(--color-line-strong)"} opacity={v === 1 ? 0.9 : 1} />
      ))}

      {[0, 1, 2].map((i) => (
        <g key={i} className="cs-node" style={d(1100 + i * 160)}>
          <rect x={44 + i * 188} y="208" width="164" height="76" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
          <rect x={62 + i * 188} y="228" width="66" height="7" rx="2" fill="var(--color-line-strong)" />
          <rect x={62 + i * 188} y="248" width={92 - i * 14} height="14" rx="2" fill="url(#um-grad)" opacity={0.9 - i * 0.2} />
        </g>
      ))}

      <g className="cs-serp" style={d(1700)}>
        <rect x="44" y="308" width="552" height="52" rx="3" fill="var(--color-surface)" stroke="var(--color-line-brand)" />
        <circle cx="72" cy="334" r="11" fill="url(#um-grad)" />
        <path d="M67 334 L71 338 L78 329" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
        <text x="96" y="339" className="fill-[var(--color-secondary)] text-[12px]">{backup}</text>
      </g>
    </svg>
  );
}
