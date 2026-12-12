#!/usr/bin/env node
/**
 * Search Console API orqali sitemap'larni Google'ga qayta yuboradi
 * (sitemaps.submit). Deploy tugagach GitHub Actions chaqiradi
 * (.github/workflows/gsc-sitemap.yml); qo'lda ham ishga tushirish mumkin.
 *
 *   GSC_SERVICE_ACCOUNT='{"client_email":"…","private_key":"…"}' node scripts/gsc-submit-sitemap.mjs
 *   node scripts/gsc-submit-sitemap.mjs --dry-run     # hech narsa yubormaydi
 *
 * Autentifikatsiya (biri yetarli):
 *   GSC_ACCESS_TOKEN    — tayyor OAuth token. GitHub Actions'da google-github-actions/auth
 *                         (Workload Identity Federation) beradi — hech qanday kalit saqlanmaydi.
 *   GSC_SERVICE_ACCOUNT — xizmat akkaunt JSON kaliti (to'liq matn); lokal sinov uchun.
 *   Ikkalasi ham yo'q bo'lsa skript xato bermasdan o'tkazib yuboradi (deploy buzilmasin).
 *
 * Boshqa muhit o'zgaruvchisi:
 *   GSC_SITE_URL        — Search Console'dagi mulk nomi aynan shunday:
 *                         "sc-domain:innosoft-systems.uz" (domen mulki, standart) yoki
 *                         "https://innosoft-systems.uz/" (URL-prefix mulki).
 *
 * Xizmat akkaunt email'i Search Console → Sozlamalar → Foydalanuvchilar'da
 * "To'liq" (Full) yoki Owner huquqi bilan qo'shilgan bo'lishi shart.
 * Skript hech qanday maxfiy ma'lumotni chop etmaydi.
 */
import { createSign } from "node:crypto";
import { pathToFileURL } from "node:url";

const SITE_URL = "https://innosoft-systems.uz";
const SITEMAPS = [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap-images.xml`];
const SCOPE = "https://www.googleapis.com/auth/webmasters";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API = "https://www.googleapis.com/webmasters/v3/sites";

const dryRun = process.argv.includes("--dry-run");
const property = process.env.GSC_SITE_URL || "sc-domain:innosoft-systems.uz";
const raw = process.env.GSC_SERVICE_ACCOUNT;
const presetToken = process.env.GSC_ACCESS_TOKEN;

const b64url = (input) => Buffer.from(input).toString("base64url");

/** Xizmat akkaunt kaliti bilan imzolangan JWT (RS256) */
export function signJwt(account, now = Math.floor(Date.now() / 1000)) {
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({ iss: account.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 })
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(account.private_key, "base64url");
  return `${header}.${claims}.${signature}`;
}

async function accessToken(account) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: signJwt(account),
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) {
    throw new Error(`Token olinmadi (HTTP ${res.status}): ${body.error_description || body.error || "noma'lum xato"}`);
  }
  return body.access_token;
}

const feedUrl = (sitemap) => `${API}/${encodeURIComponent(property)}/sitemaps/${encodeURIComponent(sitemap)}`;

async function main() {
  if (!raw && !presetToken) {
    console.log("GSC_ACCESS_TOKEN ham, GSC_SERVICE_ACCOUNT ham berilmagan — sitemap yuborish o'tkazib yuborildi.");
    return;
  }
  let account = null;
  if (!presetToken) {
    try {
      account = JSON.parse(raw);
    } catch {
      throw new Error("GSC_SERVICE_ACCOUNT to'g'ri JSON emas (kalit faylining butun matni kerak).");
    }
    if (!account.client_email || !account.private_key) {
      throw new Error("JSON ichida client_email yoki private_key yo'q — xizmat akkaunt kaliti emas.");
    }
  }

  console.log(`Mulk:    ${property}`);
  console.log(`Kirish:  ${presetToken ? "tayyor token (Workload Identity)" : account.client_email}`);
  for (const s of SITEMAPS) console.log(`Sitemap: ${s}`);
  if (dryRun) {
    console.log("\nQuruq sinov — token olinmadi, hech narsa yuborilmadi.");
    return;
  }

  const token = presetToken || (await accessToken(account));
  const headers = { Authorization: `Bearer ${token}` };
  let failed = 0;

  for (const sitemap of SITEMAPS) {
    const put = await fetch(feedUrl(sitemap), { method: "PUT", headers });
    if (put.status === 200 || put.status === 204) {
      console.log(`\n✓ Yuborildi: ${sitemap}`);
    } else if (put.status === 403 && process.env.GITHUB_ACTIONS) {
      // Xizmat akkaunt Search Console'da hali qo'shilmagan: deploy'ni qizil qilmaymiz,
      // lekin Actions sahifasida ogohlantirish ko'rinadi.
      console.warn(
        `::warning title=Search Console::${sitemap} → 403. Xizmat akkaunt (Full huquq) mulkka qo'shilganini va GSC_SITE_URL to'g'riligini tekshiring.`
      );
      continue;
    } else {
      failed++;
      const hint =
        put.status === 403
          ? " (xizmat akkaunt bu mulkda Full/Owner emas yoki GSC_SITE_URL mulk nomiga mos emas)"
          : put.status === 404
            ? " (mulk topilmadi — GSC_SITE_URL ni tekshiring)"
            : "";
      console.error(`\n✗ ${sitemap} → HTTP ${put.status}${hint}`);
      continue;
    }
    // Holatni ko'rsatish (ixtiyoriy): oxirgi yuborilgan vaqt, xato va ogohlantirishlar
    const get = await fetch(feedUrl(sitemap), { headers });
    if (get.ok) {
      const info = await get.json();
      console.log(
        `  lastSubmitted: ${info.lastSubmitted ?? "-"} | pending: ${info.isPending ?? false} | errors: ${info.errors ?? 0} | warnings: ${info.warnings ?? 0}`
      );
    }
  }
  if (failed > 0) process.exit(1);
}

// Fayl import qilinganda (sinov uchun) main ishga tushmasin
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`Xato: ${err.message}`);
    process.exit(1);
  });
}
