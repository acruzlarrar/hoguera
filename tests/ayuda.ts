import type { Partida } from "@/lib/modelo"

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

/** Una partida de prueba con los cambios que se le pidan. */
export const partida = (cambios: Partial<Partida>): Partida => ({ ...base, ...cambios })
