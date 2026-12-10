import { describe, expect, it } from "vitest"

import {
  ciudades,
  escribirFiltros,
  filtrar,
  hayFiltros,
  leerFiltros,
  rangoDeDias,
  resumenJuegos,
  SIN_FILTROS,
  type Filtros,
} from "@/lib/filtros"
import { partida } from "./ayuda"

const con = (cambios: Partial<Filtros>): Filtros => ({ ...SIN_FILTROS, ...cambios })
const slugs = (lista: { slug: string }[]) => lista.map((p) => p.slug)

// Jueves 10 de diciembre de 2026
const HOY = "2026-12-10"

describe("filtros en la dirección", () => {
  it("sin filtros no escribe nada", () => {
    expect(escribirFiltros(SIN_FILTROS)).toBe("")
    expect(leerFiltros("")).toEqual(SIN_FILTROS)
  })

  it("se leen igual que se escriben, con caracteres raros incluidos", () => {
    const filtros = con({ juego: "D&D", ciudad: "Sant Cugat del Vallès", cuando: "finde", gratis: true, orden: "plazas" })
    expect(leerFiltros(escribirFiltros(filtros))).toEqual(filtros)
  })

  it("ignora los valores que no conoce", () => {
    expect(leerFiltros("?cuando=ayer&orden=azar")).toEqual(SIN_FILTROS)
  })

  it("el orden no cuenta como filtro", () => {
    expect(hayFiltros(con({ orden: "plazas" }))).toBe(false)
    expect(hayFiltros(con({ gratis: true }))).toBe(true)
  })
})

describe("rangos de fechas", () => {
  it("esta semana va de hoy al domingo", () => {
    expect(rangoDeDias("semana", HOY)).toEqual(["2026-12-10", "2026-12-13"])
  })

  it("el fin de semana es sábado y domingo", () => {
    expect(rangoDeDias("finde", HOY)).toEqual(["2026-12-12", "2026-12-13"])
  })

  it("en domingo, el fin de semana es solo hoy", () => {
    expect(rangoDeDias("finde", "2026-12-13")).toEqual(["2026-12-13", "2026-12-13"])
  })

  it("los próximos 30 días cruzan de año", () => {
    expect(rangoDeDias("mes", "2026-12-20")).toEqual(["2026-12-20", "2027-01-19"])
  })
})

describe("filtrar", () => {
  const lista = [
    partida({ slug: "sabado", inicio: "2026-12-12T17:00:00+01:00", juego: { nombre: "D&D", sigla: "D&D" }, principiantes: true }),
    partida({ slug: "miercoles", inicio: "2026-12-16T19:00:00+01:00", precio: 5, ocupadas: 0 }),
    partida({ slug: "terrassa", inicio: "2026-12-11T18:00:00+01:00", lugar: { nombre: "T", ciudad: "Terrassa" }, plazaLiberada: true }),
    partida({ slug: "llena", inicio: "2026-12-11T10:00:00+01:00", ocupadas: 4 }),
  ]

  it("sin filtros enseña las que tienen plaza, por fecha", () => {
    expect(slugs(filtrar(lista, SIN_FILTROS, HOY))).toEqual(["terrassa", "sabado", "miercoles"])
  })

  it("filtra por juego, ciudad, principiantes, precio y plaza liberada", () => {
    expect(slugs(filtrar(lista, con({ juego: "D&D" }), HOY))).toEqual(["sabado"])
    expect(slugs(filtrar(lista, con({ ciudad: "Terrassa" }), HOY))).toEqual(["terrassa"])
    expect(slugs(filtrar(lista, con({ principiantes: true }), HOY))).toEqual(["sabado"])
    expect(slugs(filtrar(lista, con({ gratis: true }), HOY))).toEqual(["terrassa", "sabado"])
    expect(slugs(filtrar(lista, con({ liberada: true }), HOY))).toEqual(["terrassa"])
  })

  it("filtra por fecha desde hoy", () => {
    expect(slugs(filtrar(lista, con({ cuando: "finde" }), HOY))).toEqual(["sabado"])
    expect(slugs(filtrar(lista, con({ cuando: "semana" }), HOY))).toEqual(["terrassa", "sabado"])
  })

  it("sin saber qué día es hoy, no filtra por fecha", () => {
    expect(filtrar(lista, con({ cuando: "finde" }), null)).toHaveLength(3)
  })

  it("puede ordenar por plazas libres", () => {
    expect(slugs(filtrar(lista, con({ orden: "plazas" }), HOY))).toEqual(["miercoles", "terrassa", "sabado"])
  })
})

describe("resúmenes para el buscador", () => {
  const lista = [
    partida({ slug: "1", juego: { nombre: "Pathfinder", sigla: "PF2" } }),
    partida({ slug: "2", juego: { nombre: "Aquelarre", sigla: "AQ" }, lugar: { nombre: "T", ciudad: "Terrassa" } }),
    partida({ slug: "3", juego: { nombre: "Pathfinder", sigla: "PF2" } }),
    partida({ slug: "4", juego: { nombre: "Vampiro", sigla: "V5" }, ocupadas: 4, lugar: { nombre: "B", ciudad: "Barcelona" } }),
  ]

  it("cuenta las mesas con plaza de cada juego, de más a menos", () => {
    expect(resumenJuegos(lista)).toEqual([
      { nombre: "Pathfinder", sigla: "PF2", mesas: 2 },
      { nombre: "Aquelarre", sigla: "AQ", mesas: 1 },
    ])
  })

  it("solo ofrece ciudades con alguna plaza", () => {
    expect(ciudades(lista)).toEqual(["Sabadell", "Terrassa"])
  })
})
