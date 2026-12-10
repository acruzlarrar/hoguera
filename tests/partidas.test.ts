import { describe, expect, it } from "vitest"

import { libres, partidaDestacada, todasLasPartidas, type Partida } from "@/lib/partidas"
import { partida } from "./ayuda"

describe("datos de ejemplo", () => {
  it("la destacada es La maldición de Strahd, con 2 de 5 libres", () => {
    const p = partidaDestacada()
    expect(p?.titulo).toBe("La maldición de Strahd")
    expect(p && libres(p)).toBe(2)
  })

  it("no hay dos partidas con la misma dirección", () => {
    const slugs = todasLasPartidas().map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it("todas las fechas llevan su desfase", () => {
    const sinDesfase = todasLasPartidas().filter((p: Partida) => !/[+-]\d{2}:\d{2}$/.test(p.inicio))
    expect(sinDesfase).toEqual([])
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
})
