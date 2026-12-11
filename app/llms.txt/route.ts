import { buildLlmsTxt } from "@/lib/llms";

export const dynamic = "force-static";

/** /llms.txt — AI assistentlar uchun sayt xaritasi; matn build paytida kod ma'lumotlaridan yig'iladi */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
