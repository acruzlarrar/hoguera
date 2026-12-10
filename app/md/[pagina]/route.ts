import { markdownDeInicio, markdownDePagina, respuestaMarkdown } from "@/lib/markdown"
import { PAGINAS_DE_TEXTO, paginaDeTexto } from "@/lib/paginas"
import { todasLasPartidas } from "@/lib/partidas"

// Versión en Markdown de cada página. No se visita directamente: next.config.ts
// manda aquí las peticiones con «Accept: text/markdown» a «/», «/contacto»...
// Se generan al compilar, así que se sirven igual de rápido que el HTML.

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [{ pagina: "inicio" }, ...PAGINAS_DE_TEXTO.map((p) => ({ pagina: p.ruta.slice(1) }))]
}

export async function GET(_peticion: Request, { params }: { params: Promise<{ pagina: string }> }) {
  const { pagina } = await params
  if (pagina === "inicio") return respuestaMarkdown(markdownDeInicio(todasLasPartidas()), { canonica: "/" })

  const deTexto = paginaDeTexto(`/${pagina}`)
  if (!deTexto) return respuestaMarkdown("# Página no encontrada\n", { estado: 404 })
  return respuestaMarkdown(markdownDePagina(deTexto), { canonica: deTexto.ruta })
}
