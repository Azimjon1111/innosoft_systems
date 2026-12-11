#!/usr/bin/env node
/**
 * IndexNow — sitemap'dagi manzillarni Bing, Yandex va boshqa IndexNow
 * qidiruv tizimlariga xabar qiladi (Copilot va ChatGPT qidiruvi Bing indeksidan oladi).
 *
 * Standart rejim — QURUQ SINOV: nima yuborilishini ko'rsatadi, hech narsa yubormaydi.
 *
 *   node scripts/indexnow.mjs                       # quruq sinov (jonli sitemap)
 *   node scripts/indexnow.mjs --send                # haqiqiy yuborish
 *   node scripts/indexnow.mjs --send <url> <url>    # faqat shu manzillarni yuborish
 *   node scripts/indexnow.mjs --sitemap=http://localhost:3041/sitemap.xml
 *
 * Kalit: public/<kalit>.txt (fayl nomi = kalit, ichida ham shu kalit).
 * --send oldidan skript kalit fayli jonli saytda ochilishini tekshiradi —
 * ya'ni avval deploy, keyin yuborish.
 *
 * Protokol: https://www.indexnow.org/documentation
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://innosoft-systems.uz";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_POST = 10_000;

const args = process.argv.slice(2);
const send = args.includes("--send");
const sitemapArg = args.find((a) => a.startsWith("--sitemap="));
const sitemapUrl = sitemapArg ? sitemapArg.slice("--sitemap=".length) : `${SITE_URL}/sitemap.xml`;
const explicitUrls = args.filter((a) => /^https?:\/\//.test(a));

const host = new URL(SITE_URL).host;

/** public/ ichidan kalit faylini topadi: nomi 8–128 belgili kalit, ichi shu kalitning o'zi */
function readKey() {
  const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
  const found = readdirSync(publicDir)
    .filter((f) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(f))
    .filter((f) => readFileSync(join(publicDir, f), "utf8").trim() === f.slice(0, -4));
  if (found.length !== 1) {
    throw new Error(
      `public/ ichida aynan bitta IndexNow kalit fayli bo'lishi kerak, topildi: ${found.length}`
    );
  }
  return found[0].slice(0, -4);
}

async function sitemapUrls() {
  const res = await fetch(sitemapUrl);
  if (!res.ok) throw new Error(`Sitemap ochilmadi: ${sitemapUrl} → HTTP ${res.status}`);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) =>
    m[1].replace(/&amp;/g, "&")
  );
  // Lokal sitemap bilan sinaganda ham manzillar jonli domenniki bo'lib qoladi
  return [...new Set(locs)].filter((u) => new URL(u).host === host);
}

async function main() {
  const key = readKey();
  const keyLocation = `${SITE_URL}/${key}.txt`;
  const urlList = explicitUrls.length > 0 ? explicitUrls : await sitemapUrls();

  const foreign = urlList.filter((u) => new URL(u).host !== host);
  if (foreign.length > 0) throw new Error(`Boshqa domen manzillari: ${foreign.join(", ")}`);
  if (urlList.length === 0) throw new Error("Yuboriladigan manzil topilmadi");

  console.log(`Host:        ${host}`);
  console.log(`Kalit fayli: ${keyLocation}`);
  console.log(`Manba:       ${explicitUrls.length > 0 ? "buyruq qatori" : sitemapUrl}`);
  console.log(`Manzillar:   ${urlList.length} ta`);
  for (const u of urlList.slice(0, 5)) console.log(`  ${u}`);
  if (urlList.length > 5) console.log(`  … va yana ${urlList.length - 5} ta`);

  if (!send) {
    console.log("\nQuruq sinov — hech narsa yuborilmadi. Yuborish uchun: node scripts/indexnow.mjs --send");
    return;
  }

  // Kalit fayli jonli saytda bo'lmasa qidiruv tizimi so'rovni rad etadi (403)
  const keyRes = await fetch(keyLocation);
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : "";
  if (keyBody !== key) {
    throw new Error(
      `Kalit fayli jonli saytda topilmadi (${keyLocation} → HTTP ${keyRes.status}). Avval deploy qiling.`
    );
  }

  for (let i = 0; i < urlList.length; i += MAX_URLS_PER_POST) {
    const batch = urlList.slice(i, i + MAX_URLS_PER_POST);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation, urlList: batch }),
    });
    // 200 — qabul qilindi; 202 — qabul qilindi, kalit tekshiruvi kutilmoqda
    const ok = res.status === 200 || res.status === 202;
    console.log(`\n${batch.length} ta manzil → HTTP ${res.status} ${res.statusText}${ok ? " ✓" : ""}`);
    if (!ok) {
      const hint = {
        400: "so'rov formati noto'g'ri",
        403: "kalit yaroqsiz (fayl topilmadi yoki ichidagi kalit mos emas)",
        422: "manzillar bu hostga tegishli emas yoki kalit protokolga mos emas",
        429: "juda ko'p so'rov — keyinroq urinib ko'ring",
      }[res.status];
      throw new Error(`IndexNow rad etdi${hint ? `: ${hint}` : ""}`);
    }
  }
}

main().catch((err) => {
  console.error(`Xato: ${err.message}`);
  process.exit(1);
});
