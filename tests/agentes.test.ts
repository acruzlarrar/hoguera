import { describe, expect, it } from "vitest"

import { datosEstructurados, datosEstructuradosEnTexto } from "@/lib/datos-estructurados"
import { llmsTxt, markdownDeInicio, markdownDePagina, markdownNoEncontrada, respuestaMarkdown } from "@/lib/markdown"
import { PAGINAS_DE_TEXTO, paginaDeTexto } from "@/lib/paginas"
import { todasLasPartidas } from "@/lib/partidas"
import { SITIO } from "@/lib/sitio"
import { partida } from "./ayuda"

describe("portada en Markdown", () => {
  const md = markdownDeInicio(todasLasPartidas())

  it("empieza con un título y explica qué es Hoguera", () => {
    expect(md.startsWith("# Hoguera")).toBe(true)
    expect(md).toContain("## Todas las mesas de rol de tu zona, en un solo sitio")
  })

  it("trae todas las mesas con plaza y ninguna completa", () => {
    expect(md).toContain("## Mesas con plaza (10)")
    expect(md).toContain("### La maldición de Strahd")
    // El horror de Dunwich está completa en los datos de ejemplo
    expect(md).not.toContain("El horror de Dunwich")
  })

  it("cada ficha dice quién dirige y cuántas plazas quedan", () => {
    const md = markdownDeInicio([partida({ titulo: "Mesa de prueba", plazas: 5, ocupadas: 3 })])
    expect(md).toContain("Plazas: 2 plazas libres de 5")
    expect(md).toContain("Quién dirige: Ana")
  })

  it("enlaza a las demás páginas con direcciones absolutas", () => {
    expect(md).toContain(`(${SITIO.url}/llms.txt)`)
    expect(md).toContain(`(${SITIO.url}/privacidad)`)
  })
})

describe("páginas de texto", () => {
  it("cada una tiene más de 500 caracteres de contenido", () => {
    for (const p of PAGINAS_DE_TEXTO) {
      const texto = p.secciones.flatMap((s) => [...s.parrafos, ...(s.lista ?? [])]).join(" ")
      expect(texto.length, p.ruta).toBeGreaterThan(500)
    }
  })

  it("contacto da el correo", () => {
    expect(markdownDePagina(paginaDeTexto("/contacto")!)).toContain(SITIO.correo)
  })

  it("en Markdown salen todas las secciones", () => {
    const pagina = paginaDeTexto("/privacidad")!
    const md = markdownDePagina(pagina)
    for (const s of pagina.secciones) expect(md).toContain(`## ${s.titulo}`)
  })
})

describe("404 para agentes", () => {
  it("explica el error con más de 20 caracteres y enlaza al llms.txt y al mapa del sitio", () => {
    const md = markdownNoEncontrada("/no-existe")
    expect(md).toContain("`/no-existe`")
    expect(md.length).toBeGreaterThan(20)
    expect(md).toContain("/llms.txt")
    expect(md).toContain("/sitemap.xml")
  })

  it("la respuesta es Markdown, con su estado y Vary: Accept", async () => {
    const respuesta = respuestaMarkdown(markdownNoEncontrada(null), { estado: 404 })
    expect(respuesta.status).toBe(404)
    expect(respuesta.headers.get("content-type")).toBe("text/markdown; charset=utf-8")
    expect(respuesta.headers.get("vary")).toBe("Accept")
    expect(await respuesta.text()).toContain("# Página no encontrada")
  })

  it("las páginas llevan su dirección canónica", () => {
    const respuesta = respuestaMarkdown("# Hola", { canonica: "/contacto" })
    expect(respuesta.headers.get("link")).toBe(`<${SITIO.url}/contacto>; rel="canonical"`)
  })
})

describe("llms.txt", () => {
  const txt = llmsTxt(todasLasPartidas())

  it("sigue el formato: título, resumen en cita y secciones de enlaces", () => {
    const lineas = txt.split("\n")
    expect(lineas[0]).toBe("# Hoguera")
    expect(lineas[2].startsWith("> ")).toBe(true)
    expect(txt).toMatch(/^## Páginas$/m)
    expect(txt).toMatch(/^- \[Inicio\]\(https?:\/\/[^)]+\): /m)
  })

  it("dice cuándo usar Hoguera y cómo, sin encabezados antes de las listas de enlaces", () => {
    const antesDeLasSecciones = txt.slice(0, txt.indexOf("## "))
    expect(antesDeLasSecciones).toContain("Cuándo usar Hoguera (when to use)")
    expect(antesDeLasSecciones).toContain("Accept: text/markdown")
    expect(antesDeLasSecciones).not.toMatch(/^#{2,} /m)
  })
})

describe("datos estructurados", () => {
  const [organizacion, web] = datosEstructurados()["@graph"]

  it("la organización tiene contacto y dirección", () => {
    expect(organizacion["@type"]).toBe("Organization")
    expect(organizacion.email).toBe(SITIO.correo)
    expect(organizacion.address).toMatchObject({ "@type": "PostalAddress", addressLocality: "Sabadell", addressCountry: "ES" })
    expect(organizacion.contactPoint).toMatchObject({ "@type": "ContactPoint", email: SITIO.correo })
    expect(organizacion.knowsAbout).toContain("partidas de rol")
  })

  it("la web apunta a la organización y lleva las palabras clave", () => {
    expect(web["@type"]).toBe("WebSite")
    expect(web.publisher).toEqual({ "@id": organizacion["@id"] })
    expect(web.keywords).toContain("partidas de rol")
  })

  it("no deja cerrar la etiqueta <script> desde dentro", () => {
    expect(datosEstructuradosEnTexto()).not.toContain("<")
    expect(JSON.parse(datosEstructuradosEnTexto())["@context"]).toBe("https://schema.org")
  })
})
