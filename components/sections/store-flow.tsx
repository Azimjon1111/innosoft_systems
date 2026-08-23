import type { Locale } from "@/i18n/routing";

/**
 * Internet do'kon oqimi — jonli illyustratsiya.
 * Chapda katalog: mahsulot kartochkalari navbat bilan chiqadi, biri
 * savatga "uchib" o'tadi. O'ngda savat: hisoblagich 1 → 2 → 3 bo'lib
 * o'zgaradi, to'lov tugmasi nafas oladi, pastda tasdiq belgisi paydo
 * bo'ladi. Butunlay SVG + CSS: qo'shimcha rasm yuklanmaydi.
 */

const LABELS: Record<Locale, { cart: string; pay: string; done: string }> = {
  uz: { cart: "Savat", pay: "To'lash", done: "Buyurtma qabul qilindi" },
  ru: { cart: "Корзина", pay: "Оплатить", done: "Заказ принят" },
  en: { cart: "Cart", pay: "Pay", done: "Order placed" },
};

export function StoreFlow({ locale }: { locale: Locale }) {
  const { cart, pay, done } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg
      viewBox="0 0 640 440"
      className="h-auto w-full"
      role="img"
      aria-label={`${cart} → ${pay} → ${done}`}
    >
      <defs>
        <linearGradient id="sf-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* ── Katalog ── */}
      <g className="sf-in" style={d(0)}>
        <rect
          x="16"
          y="30"
          width="330"
          height="380"
          rx="4"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <rect x="16" y="30" width="330" height="28" rx="4" fill="var(--color-bg-elevated)" />
        <rect x="34" y="39" width="96" height="10" rx="2" fill="var(--color-line)" />
      </g>

      {/* Filtr chiplari */}
      <g className="sf-in" style={d(140)}>
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={36 + i * 74}
            y="72"
            width={i === 0 ? 62 : 66}
            height="22"
            rx="2"
            fill={i === 0 ? "url(#sf-grad)" : "var(--color-bg-elevated)"}
            stroke={i === 0 ? "none" : "var(--color-line)"}
          />
        ))}
      </g>

      {/* Mahsulot kartochkalari */}
      {[0, 1, 2, 3].map((i) => {
        const x = 36 + (i % 2) * 158;
        const y = 112 + Math.floor(i / 2) * 148;
        return (
          <g key={i} className="sf-in" style={d(280 + i * 130)}>
            <rect
              x={x}
              y={y}
              width="140"
              height="132"
              rx="3"
              fill="var(--color-bg-elevated)"
              stroke="var(--color-line)"
            />
            <rect x={x + 12} y={y + 12} width="116" height="62" rx="2" fill="var(--color-line)" />
            <rect x={x + 12} y={y + 84} width="86" height="7" rx="2" fill="var(--color-line-strong)" />
            <rect x={x + 12} y={y + 100} width="52" height="10" rx="2" fill="url(#sf-grad)" />
            <rect x={x + 100} y={y + 98} width="28" height="18" rx="2" fill="url(#sf-grad)" opacity="0.22" />
          </g>
        );
      })}

      {/* Savatga uchayotgan mahsulot */}
      <g className="sf-fly" aria-hidden>
        <rect x="0" y="0" width="34" height="34" rx="3" fill="url(#sf-grad)" />
      </g>

      {/* ── Savat paneli ── */}
      <g className="sf-in" style={d(820)}>
        <rect
          x="376"
          y="30"
          width="248"
          height="250"
          rx="4"
          fill="var(--color-surface)"
          stroke="var(--color-line-strong)"
        />
        <text x="400" y="62" className="fill-[var(--color-foreground)] text-[14px] font-semibold">
          {cart}
        </text>
        {/* Hisoblagich: 1 → 2 → 3 */}
        <circle cx="596" cy="56" r="13" fill="url(#sf-grad)" />
        <text x="596" y="61" textAnchor="middle" className="fill-white text-[12px] font-semibold">
          <tspan className="sf-count sf-count-1">1</tspan>
          <tspan className="sf-count sf-count-2" x="596">2</tspan>
          <tspan className="sf-count sf-count-3" x="596">3</tspan>
        </text>
      </g>

      {/* Savatdagi qatorlar */}
      {[0, 1, 2].map((i) => (
        <g key={i} className="sf-in" style={d(960 + i * 220)}>
          <rect x="396" y={84 + i * 52} width="42" height="42" rx="2" fill="var(--color-line)" />
          <rect x="450" y={92 + i * 52} width={104 - i * 16} height="7" rx="2" fill="var(--color-line-strong)" />
          <rect x="450" y={108 + i * 52} width="54" height="9" rx="2" fill="url(#sf-grad)" />
        </g>
      ))}

      {/* Jami + to'lash tugmasi */}
      <g className="sf-in" style={d(1500)}>
        <line x1="396" y1="242" x2="604" y2="242" stroke="var(--color-line)" strokeWidth="1" />
      </g>
      <g className="sf-pay" style={d(1620)}>
        <rect x="396" y="256" width="208" height="40" rx="2" fill="url(#sf-grad)" />
        <text x="500" y="281" textAnchor="middle" className="fill-white text-[13px] font-semibold">
          {pay}
        </text>
      </g>

      {/* ── To'lov usullari ── */}
      <g className="sf-in" style={d(1760)}>
        {["Payme", "Click", "Uzum"].map((name, i) => (
          <g key={name}>
            <rect
              x={376 + i * 84}
              y="316"
              width="76"
              height="30"
              rx="2"
              fill="var(--color-bg-elevated)"
              stroke="var(--color-line)"
            />
            <text
              x={414 + i * 84}
              y="336"
              textAnchor="middle"
              className="fill-[var(--color-secondary)] text-[11px] font-medium"
            >
              {name}
            </text>
          </g>
        ))}
      </g>

      {/* ── Tasdiq ── */}
      <g className="sf-done" style={d(1980)}>
        <rect
          x="376"
          y="366"
          width="248"
          height="44"
          rx="3"
          fill="var(--color-surface)"
          stroke="var(--color-line-brand)"
        />
        <circle cx="400" cy="388" r="11" fill="url(#sf-grad)" />
        <path
          d="M395 388 L399 392 L406 384"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="square"
        />
        <text x="420" y="393" className="fill-[var(--color-secondary)] text-[12px]">
          {done}
        </text>
      </g>
    </svg>
  );
}
