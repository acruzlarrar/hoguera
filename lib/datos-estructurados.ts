// Datos estructurados (JSON-LD, schema.org) para buscadores y agentes de IA:
// quién es Hoguera, cómo contactar y qué web es. Van en todas las páginas
// desde app/layout.tsx.

import { enlace } from "./markdown"
import { SITIO } from "./sitio"

export function datosEstructurados() {
  const organizacion = enlace("/#organizacion")
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizacion,
        name: SITIO.nombre,
        url: enlace("/"),
        logo: enlace("/icon.svg"),
        image: enlace("/opengraph-image.jpg"),
        description: SITIO.descripcion,
        email: SITIO.correo,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITIO.ciudad,
          addressRegion: SITIO.provincia,
          addressCountry: "ES",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "atención a jugadores, directores y tiendas",
          email: SITIO.correo,
          availableLanguage: ["es"],
          areaServed: "ES",
        },
        areaServed: { "@type": "Country", name: "España" },
        knowsAbout: SITIO.temas,
        founder: { "@type": "Person", name: SITIO.autor },
      },
      {
        "@type": "WebSite",
        "@id": enlace("/#web"),
        url: enlace("/"),
        name: SITIO.nombre,
        description: SITIO.descripcion,
        inLanguage: "es-ES",
        keywords: SITIO.temas.join(", "),
        publisher: { "@id": organizacion },
      },
    ],
  }
}

/** El JSON listo para meter en un <script>, sin dejar cerrar la etiqueta desde dentro */
export function datosEstructuradosEnTexto(): string {
  return JSON.stringify(datosEstructurados()).replace(/</g, "\\u003c")
}
