import type { Locale } from "@/i18n/routing";

/**
 * Telegram bot — buyurtma oqimi illyustratsiyasi.
 * Telefonda bot suhbati: menyu tugmalari, mahsulot tanlash va to'lov —
 * bosqichlar navbat bilan paydo bo'ladi, kursor tugmani bosadi.
 */

const LABELS: Record<Locale, { menu: string[]; pay: string; done: string }> = {
  uz: { menu: ["Katalog", "Savat", "Buyurtmalarim"], pay: "To'lash", done: "Buyurtma qabul qilindi" },
  ru: { menu: ["Каталог", "Корзина", "Мои заказы"], pay: "Оплатить", done: "Заказ принят" },
  en: { menu: ["Catalogue", "Cart", "My orders"], pay: "Pay", done: "Order placed" },
};

export function TelegramBotVisual({ locale }: { locale: Locale }) {
  const { menu, pay, done } = LABELS[locale];
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <svg viewBox="0 0 640 440" className="h-auto w-full" role="img" aria-label={`${menu.join(", ")} → ${done}`}>
      <defs>
        <linearGradient id="tg-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--grad-a)" />
          <stop offset="100%" stopColor="var(--grad-b)" />
        </linearGradient>
      </defs>

      {/* Telefon */}
      <g className="cs-node" style={d(0)}>
        <rect x="180" y="16" width="280" height="408" rx="28" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeWidth="2" />
        <rect x="284" y="30" width="72" height="8" rx="4" fill="var(--color-line-strong)" />
        <rect x="180" y="52" width="280" height="44" fill="var(--color-bg-elevated)" />
        <circle cx="212" cy="74" r="14" fill="url(#tg-grad)" />
        <path d="M205 74 l14 -6 -4 13 -4 -4 -3 4 z" fill="#fff" opacity="0.95" />
        <rect x="236" y="70" width="96" height="8" rx="2" fill="var(--color-line-strong)" />
      </g>

      {/* Bot xabari */}
      <g className="cs-node" style={d(300)}>
        <rect x="200" y="112" width="212" height="56" rx="3" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
        <rect x="216" y="128" width="164" height="7" rx="2" fill="var(--color-line-strong)" />
        <rect x="216" y="144" width="118" height="6" rx="2" fill="var(--color-line)" />
      </g>

      {/* Menyu tugmalari */}
      {menu.map((item, i) => (
        <g key={item} className="cs-node" style={d(520 + i * 200)}>
          <rect x="200" y={184 + i * 46} width="240" height="36" rx="2" fill="var(--color-surface)" stroke="url(#tg-grad)" />
          <text x="320" y={207 + i * 46} textAnchor="middle" className="fill-[var(--color-secondary)] text-[12px] font-medium">
            {item}
          </text>
        </g>
      ))}

      {/* Kursor birinchi tugmani bosadi */}
      <g className="tg-tap" aria-hidden>
        <circle cx="0" cy="0" r="16" fill="url(#tg-grad)" opacity="0.28" />
        <circle cx="0" cy="0" r="7" fill="url(#tg-grad)" />
      </g>

      {/* To'lash tugmasi */}
      <g className="sf-pay" style={d(1400)}>
        <rect x="200" y="330" width="240" height="40" rx="2" fill="url(#tg-grad)" />
        <text x="320" y="356" textAnchor="middle" className="fill-white text-[13px] font-semibold">{pay}</text>
      </g>

      {/* To'lov tizimlari */}
      <g className="cs-node" style={d(1600)}>
        {["Payme", "Click"].map((n, i) => (
          <g key={n}>
            <rect x={200 + i * 124} y="384" width="112" height="28" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
            <text x={256 + i * 124} y="403" textAnchor="middle" className="fill-[var(--color-tertiary)] text-[11px] font-medium">{n}</text>
          </g>
        ))}
      </g>

      {/* Admin panelga tushishi */}
      <g className="cs-serp" style={d(1900)}>
        <rect x="480" y="150" width="150" height="120" rx="3" fill="var(--color-surface)" stroke="var(--color-line-brand)" />
        <rect x="496" y="168" width="76" height="8" rx="2" fill="url(#tg-grad)" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="496" y={190 + i * 26} width="118" height="18" rx="2" fill="var(--color-bg-elevated)" stroke="var(--color-line)" />
            <circle cx="508" cy={199 + i * 26} r="4" fill="url(#tg-grad)" opacity={0.9 - i * 0.2} />
            <rect x="520" y={196 + i * 26} width={70 - i * 12} height="5" rx="2" fill="var(--color-line-strong)" />
          </g>
        ))}
        <text x="480" y="292" className="fill-[var(--color-tertiary)] text-[11px]">{done}</text>
      </g>
    </svg>
  );
}
