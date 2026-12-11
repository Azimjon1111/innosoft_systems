import { NextResponse, type NextRequest } from "next/server";

export const runtime = "nodejs";

/**
 * Lead formasi → Telegram guruh.
 * Token faqat serverda (env) — eski saytdagidek brauzerga oshkor qilinmaydi.
 * .env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
 */

// Oddiy in-memory rate limit: bitta IP dan daqiqasiga 3 ta ariza
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 3;
}

export async function POST(request: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: {
    name?: string;
    phone?: string;
    service?: string;
    page?: string;
    hp?: string;
    /** Eski (keshlangan) forma shu nom bilan yuboradi */
    company?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot: ko'rinmas maydon to'ldirilgan. Arizani TASHLAB YUBORMAYMIZ —
  // brauzer avtoto'ldirishi ham uni to'ldirishi mumkin va haqiqiy mijoz yo'qoladi.
  // Belgi qo'yib yetkazamiz; oqimni rate limit ushlab turadi.
  const suspicious = Boolean(body.hp || body.company);

  const name = (body.name ?? "").trim().slice(0, 100);
  const phone = (body.phone ?? "").trim().slice(0, 30);
  if (name.length < 2 || phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const service = (body.service ?? "-").trim().slice(0, 120);
  const page = (body.page ?? "-").trim().slice(0, 200);

  const text = [
    "🆕 <b>Yangi ariza — innosoft-systems.uz</b>",
    "",
    `👤 Ism: <b>${esc(name)}</b>`,
    `📞 Telefon: <b>${esc(phone)}</b>`,
    `🛠 Xizmat: ${esc(service)}`,
    `📄 Sahifa: ${esc(page)}`,
    ...(suspicious ? ["", "⚠️ <i>Yashirin maydon to'ldirilgan — bot bo'lishi mumkin, tekshirib ko'ring.</i>"] : []),
  ].join("\n");

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: "telegram_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
