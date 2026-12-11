import { buildLlmsFullTxt } from "@/lib/llms";

export const dynamic = "force-static";

/** /llms-full.txt — xizmat va soha sahifalarining qisqa mazmuni (en, uz, ru) */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
