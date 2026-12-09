import { describe, expect, it } from "vitest"

import { libres, partidaDestacada, proximasPartidas, type Partida } from "@/lib/partidas"

const base: Partida = {
  slug: "a",
  titulo: "A",
  juego: { nombre: "Juego", sigla: "J" },
  formato: "Partida única",
  inicio: "2026-12-20T18:00:00+01:00",
  fin: "2026-12-20T21:00:00+01:00",
  lugar: { nombre: "Tienda", ciudad: "Sabadell" },
  precio: 0,
  edadMinima: null,
  plazas: 4,
  ocupadas: 1,
  principiantes: false,
  plazaLiberada: false,
  destacada: false,
  director: { nombre: "Ana", partidas: 1, valoracion: 5, resenas: 1, cita: null },
}

const partida = (cambios: Partial<Partida>): Partida => ({ ...base, ...cambios })

describe("datos de ejemplo", () => {
  it("la destacada es La maldición de Strahd, con 2 de 5 libres", () => {
    const p = partidaDestacada()
    expect(p?.titulo).toBe("La maldición de Strahd")
    expect(p && libres(p)).toBe(2)
  })

  it("esta semana muestra tres, por fecha y sin la destacada", () => {
    expect(proximasPartidas().map((p) => p.slug)).toEqual([
      "mesa-de-vampiro",
      "aventura-de-iniciacion",
      "one-shot-de-cthulhu",
    ])
  })
})

describe("reglas", () => {
  it("las plazas libres nunca son negativas", () => {
    expect(libres(partida({ plazas: 4, ocupadas: 6 }))).toBe(0)
  })

  it("si la destacada está completa, destaca otra con plaza", () => {
    const lista = [
      partida({ slug: "llena", destacada: true, ocupadas: 4 }),
      partida({ slug: "libre" }),
    ]
    expect(partidaDestacada(lista)?.slug).toBe("libre")
  })

  it("las completas no salen en la lista", () => {
    const lista = [
      partida({ slug: "d", destacada: true }),
      partida({ slug: "llena", ocupadas: 4 }),
      partida({ slug: "libre" }),
    ]
    expect(proximasPartidas(lista).map((p) => p.slug)).toEqual(["libre"])
  })
})
