import { llmsTxt } from "@/lib/markdown"
import { todasLasPartidas } from "@/lib/partidas"

// /llms.txt (https://llmstxt.org): qué es Hoguera, cuándo la debe usar un
// agente y cómo. Se genera al compilar.

export const dynamic = "force-static"

export function GET() {
  return new Response(llmsTxt(todasLasPartidas()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
