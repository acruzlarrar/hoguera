import path from "node:path"
import type { NextConfig } from "next"

/** Las peticiones de agentes que piden Markdown en vez de HTML */
const pideMarkdown = [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }]

const config: NextConfig = {
  turbopack: {
    root: path.resolve(import.meta.dirname),
    // Tailwind procesa los .css al compilar
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },

  async rewrites() {
    return {
      // Negociación de contenido: la misma dirección da HTML a las personas y
      // Markdown a los agentes que lo piden (Accept: text/markdown). Va antes
      // de las páginas, si no «/» se serviría siempre como HTML.
      beforeFiles: [
        { source: "/", has: pideMarkdown, destination: "/md/inicio" },
        { source: "/:pagina(sobre-hoguera|contacto|privacidad|directores)", has: pideMarkdown, destination: "/md/:pagina" },
      ],
      // Nombres en inglés que buscan los agentes para comprobar que la web es
      // de fiar. Sirven la misma página, cuya URL canónica es la de castellano.
      afterFiles: [
        { source: "/about", destination: "/sobre-hoguera" },
        { source: "/contact", destination: "/contacto" },
        { source: "/privacy", destination: "/privacidad" },
      ],
      // Si un agente pide Markdown de algo que no existe, recibe un 404 en Markdown
      fallback: [{ source: "/:ruta*", has: pideMarkdown, destination: "/md/no-encontrada?ruta=:ruta*" }],
    }
  },
}

export default config
