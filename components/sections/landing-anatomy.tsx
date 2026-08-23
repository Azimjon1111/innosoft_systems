/**
 * Landing sahifa anatomiyasi — bir sahifali sayt qanday tuzilishini
 * ko'rsatadigan jonli illyustratsiya. Bloklar navbat bilan yig'iladi,
 * telefondagi kontent suriladi, kursor esa CTA tugmasini bosadi.
 * Butunlay SVG + CSS: qo'shimcha rasm yuklanmaydi, ikkala temada ishlaydi.
 */
export function LandingAnatomy({ labels }: { labels: string[] }) {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg
      viewBox="0 0 640 440"
      className="h-auto w-full"
      role="img"
      aria-label={labels.join(" · ")}
    >
      <defs>
        <linearGradient id="la-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
        <clipPath id="la-phone-clip">
          <rect x="452" y="150" width="150" height="250" rx="16" />
        </clipPath>
      </defs>

      {/* ── Brauzer oynasi ── */}
      <g className="la-block" style={d(0)}>
        <rect
          x="24"
          y="40"
          width="430"
          height="352"
          rx="4"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <rect x="24" y="40" width="430" height="30" rx="4" fill="var(--color-bg-elevated)" />
        <circle cx="42" cy="55" r="4" fill="var(--color-tertiary)" opacity="0.5" />
        <circle cx="56" cy="55" r="4" fill="var(--color-tertiary)" opacity="0.5" />
        <circle cx="70" cy="55" r="4" fill="var(--color-tertiary)" opacity="0.5" />
        <rect x="88" y="49" width="120" height="12" rx="2" fill="var(--color-line)" />
      </g>

      {/* 1. Muqova (hero) */}
      <g className="la-block" style={d(220)}>
        <rect x="48" y="90" width="382" height="88" rx="3" fill="url(#la-grad)" opacity="0.14" />
        <rect x="66" y="108" width="180" height="14" rx="2" fill="url(#la-grad)" />
        <rect x="66" y="132" width="248" height="8" rx="2" fill="var(--color-line-strong)" />
        <rect x="66" y="148" width="196" height="8" rx="2" fill="var(--color-line)" />
      </g>

      {/* 2. Afzalliklar */}
      <g className="la-block" style={d(400)}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={48 + i * 130}
              y="194"
              width="122"
              height="60"
              rx="3"
              fill="var(--color-bg-elevated)"
              stroke="var(--color-line)"
            />
            <circle cx={64 + i * 130} cy="212" r="6" fill="url(#la-grad)" />
            <rect x={48 + i * 130 + 12} y="228" width="70" height="6" rx="2" fill="var(--color-line-strong)" />
            <rect x={48 + i * 130 + 12} y="240" width="46" height="6" rx="2" fill="var(--color-line)" />
          </g>
        ))}
      </g>

      {/* 3. Narx */}
      <g className="la-block" style={d(560)}>
        <rect
          x="48"
          y="270"
          width="382"
          height="42"
          rx="3"
          fill="var(--color-bg-elevated)"
          stroke="var(--color-line)"
        />
        <rect x="66" y="284" width="86" height="14" rx="2" fill="url(#la-grad)" />
        <rect x="300" y="288" width="112" height="6" rx="2" fill="var(--color-line-strong)" />
      </g>

      {/* 4. CTA + kursor */}
      <g className="la-block la-cta" style={d(720)}>
        <rect x="48" y="328" width="150" height="38" rx="2" fill="url(#la-grad)" />
        <rect x="72" y="343" width="102" height="8" rx="2" fill="#fff" opacity="0.85" />
      </g>
      <g className="la-cursor" style={{ transformOrigin: "170px 372px" }}>
        <path
          d="M164 358 L164 384 L171 377 L176 388 L181 386 L176 375 L185 375 Z"
          fill="var(--color-foreground)"
          stroke="var(--color-bg)"
          strokeWidth="1.5"
        />
      </g>

      {/* ── Telefon ── */}
      <g className="la-block" style={d(900)}>
        <rect
          x="444"
          y="142"
          width="166"
          height="266"
          rx="22"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
          strokeWidth="2"
        />
        <rect x="500" y="152" width="54" height="7" rx="3.5" fill="var(--color-line-strong)" />
      </g>
      <g clipPath="url(#la-phone-clip)">
        <g className="la-scroll">
          <rect x="452" y="150" width="150" height="86" fill="url(#la-grad)" opacity="0.16" />
          <rect x="468" y="176" width="88" height="10" rx="2" fill="url(#la-grad)" />
          <rect x="468" y="194" width="112" height="6" rx="2" fill="var(--color-line-strong)" />
          <rect x="468" y="206" width="76" height="6" rx="2" fill="var(--color-line)" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x="468"
                y={250 + i * 46}
                width="118"
                height="36"
                rx="3"
                fill="var(--color-bg-elevated)"
                stroke="var(--color-line)"
              />
              <circle cx="482" cy={268 + i * 46} r="5" fill="url(#la-grad)" />
              <rect x="496" y={264 + i * 46} width="66" height="5" rx="2" fill="var(--color-line-strong)" />
              <rect x="496" y={274 + i * 46} width="42" height="5" rx="2" fill="var(--color-line)" />
            </g>
          ))}
          <rect x="468" y="440" width="118" height="30" rx="2" fill="url(#la-grad)" />
        </g>
      </g>
    </svg>
  );
}
