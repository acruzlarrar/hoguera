import type { MetadataRoute } from "next"

import { SITIO } from "@/lib/sitio"

// Cuando existan las páginas de cada partida, se añaden aquí desde lib/partidas.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITIO.url, changeFrequency: "daily", priority: 1 }]
}
