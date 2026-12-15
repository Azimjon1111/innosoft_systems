// IndexNow: sitemap'dagi barcha URL'larni Bing/Yandex/Seznam'ga yuboradi.
// Ishlatish (deploy'dan keyin): node scripts/indexnow.mjs
const HOST = "innosoft-systems.uz";
const KEY = "0df88e46c92c0754183635a96921b911";

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`${urlList.length} ta URL yuboriladi`);

for (let i = 0; i < urlList.length; i += 10000) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `https://${HOST}/${KEY}.txt`,
      urlList: urlList.slice(i, i + 10000),
    }),
  });
  console.log("IndexNow javobi:", res.status);
}
