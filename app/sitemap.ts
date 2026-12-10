import type { MetadataRoute } from "next"

import { enlace } from "@/lib/markdown"
import { PAGINAS_DE_TEXTO } from "@/lib/paginas"
import { todasLasPartidas } from "@/lib/partidas"

// La home archivada (/archivo) no va: no se indexa.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: enlace("/"), changeFrequency: "daily", priority: 1 },
    ...todasLasPartidas().map((p) => ({
      url: enlace(`/partidas/${p.slug}`),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...PAGINAS_DE_TEXTO.map((p) => ({ url: enlace(p.ruta), changeFrequency: "monthly" as const, priority: 0.5 })),
  ]
}
