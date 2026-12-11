import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

/**
 * AI qidiruv va assistent botlari — nomma-nom ruxsat. `*` qoidasi ularni
 * baribir qamraydi, lekin aniq yozuv «bu botlar ataylab ochiq» degan signal
 * beradi va keyinchalik `*` toraytirilsa ham ular yopilib qolmaydi.
 */
const AI_AND_SEARCH_BOTS = [
  "GPTBot", // OpenAI — model o'qitish
  "OAI-SearchBot", // ChatGPT qidiruvi
  "ChatGPT-User", // ChatGPT foydalanuvchi so'rovi bo'yicha
  "ClaudeBot", // Anthropic
  "PerplexityBot", // Perplexity
  "Google-Extended", // Gemini / AI Overviews uchun foydalanish ruxsati
  "Bingbot", // Bing + Copilot
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // Har bot alohida guruh — sodda robots.txt tahlilchilari ham adashmasin
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap-images.xml`],
  };
}
