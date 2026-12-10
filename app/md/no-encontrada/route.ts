import { markdownNoEncontrada, respuestaMarkdown } from "@/lib/markdown"

// Respuesta 404 en Markdown para agentes: next.config.ts manda aquí las
// peticiones con «Accept: text/markdown» a direcciones que no existen, con la
// dirección pedida en «?ruta=». A las personas les sigue saliendo not-found.tsx.

export function GET(peticion: Request) {
  const ruta = new URL(peticion.url).searchParams.get("ruta")
  return respuestaMarkdown(markdownNoEncontrada(ruta ? `/${ruta.replace(/^\/+/, "")}` : null), { estado: 404 })
}
