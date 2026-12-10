import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { SpeedInsights } from "@vercel/speed-insights/next"

import "./globals.css"

import { Dibujos } from "./componentes/adornos"
import { Cabecera } from "./componentes/cabecera"
import { Pie } from "./componentes/pie"
import { Avisos } from "./componentes/ui/avisos"
import { GUION_DEL_TEMA } from "./guion-tema"
import { barlow, vollkorn, vollkornVersalitas } from "./letras"
import { datosEstructuradosEnTexto } from "@/lib/datos-estructurados"
import { SITIO } from "@/lib/sitio"

// Cada página pone su propia URL canónica (alternates.canonical): si fuera
// aquí, todas apuntarían a la portada.
export const metadata: Metadata = {
  metadataBase: new URL(SITIO.url),
  title: {
    default: `${SITIO.nombre}. Partidas de rol y eventos de tienda cerca de ti`,
    template: `%s | ${SITIO.nombre}`,
  },
  description: SITIO.descripcion,
  applicationName: SITIO.nombre,
  keywords: SITIO.temas,
  authors: [{ name: SITIO.autor }],
  creator: SITIO.autor,
  category: "juegos de rol",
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
    <html
      lang="es"
      className={`${barlow.variable} ${vollkorn.variable} ${vollkornVersalitas.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: GUION_DEL_TEMA }} />
        <Dibujos />
        {/* Quién es Hoguera, para buscadores y agentes de IA (schema.org) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: datosEstructuradosEnTexto() }} />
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
