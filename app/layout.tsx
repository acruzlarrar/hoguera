import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { SpeedInsights } from "@vercel/speed-insights/next"

// Letras servidas desde el propio proyecto, sin pedir nada a Google
import "@fontsource/barlow/400.css"
import "@fontsource/barlow/500.css"
import "@fontsource/barlow/600.css"
import "@fontsource/barlow/700.css"
import "@fontsource/vollkorn/500-italic.css"
import "@fontsource/vollkorn/400-italic.css"
import "@fontsource/vollkorn/700.css"
import "@fontsource/vollkorn-sc/700.css"
import "./globals.css"

import { Cabecera } from "./componentes/cabecera"
import { Pie } from "./componentes/pie"
import { Avisos } from "./componentes/ui/avisos"
import { GUION_DEL_TEMA } from "./guion-tema"
import { SITIO } from "@/lib/sitio"

export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: {
    default: `${SITIO.nombre}. Partidas de rol y eventos de tienda cerca de ti`,
    template: `%s | ${SITIO.nombre}`,
  },
  description: SITIO.descripcion,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: SITIO.nombre,
    url: "/",
    title: `${SITIO.nombre}. Encuentra mesa, siéntate a jugar`,
    description: SITIO.descripcion,
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7efe5" },
    { media: "(prefers-color-scheme: dark)", color: "#14100f" },
  ],
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    // El guion puede cambiar el tema antes de que React arranque
    <html lang="es" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: GUION_DEL_TEMA }} />
        <a href="#contenido" className="saltar">
          Saltar al contenido
        </a>
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie />
        <Avisos />
        {/* Mide la velocidad real de la web en Vercel; en local no envía nada */}
        <SpeedInsights />
      </body>
    </html>
  )
}
