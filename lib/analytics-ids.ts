/**
 * Analitika hisoblagich ID'lari. Maxfiy emas (sahifa kodida baribir ko'rinadi),
 * shuning uchun kodda turadi — avval faqat .env.local'da bo'lgani uchun jonli
 * saytga umuman chiqmagan. Kerak bo'lsa env bilan almashtirsa bo'ladi.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-8NVSX5DQQ3";
export const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID || 115018534);
