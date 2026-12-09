import datos from "@/datos/partidas.json"

export type Director = {
  nombre: string
  partidas: number
  valoracion: number
  resenas: number
  cita: string | null
}

export type Partida = {
  slug: string
  titulo: string
  juego: { nombre: string; sigla: string }
  formato: string
  /** Fecha y hora con su desfase, por ejemplo 2026-12-12T17:00:00+01:00 */
  inicio: string
  fin: string
  lugar: { nombre: string; ciudad: string }
  /** En euros. 0 es gratis. */
  precio: number
  edadMinima: number | null
  plazas: number
  ocupadas: number
  principiantes: boolean
  /** Alguien ha cancelado y la plaza ha vuelto a quedar libre */
  plazaLiberada: boolean
  destacada: boolean
  director: Director
}

// Datos de ejemplo hasta que haya base de datos. Las páginas solo usan estas
// funciones, así que cambiar el origen no obliga a tocar los componentes.
const partidas = datos as Partida[]

export const libres = (p: Partida) => Math.max(p.plazas - p.ocupadas, 0)

export function partidaDestacada(lista: Partida[] = partidas): Partida | undefined {
  return lista.find((p) => p.destacada && libres(p) > 0) ?? lista.find((p) => libres(p) > 0)
}

/** Las que tienen plaza, por fecha, sin la destacada. */
export function proximasPartidas(lista: Partida[] = partidas, cuantas = 3): Partida[] {
  const destacada = partidaDestacada(lista)
  return lista
    .filter((p) => p !== destacada && libres(p) > 0)
    .sort((a, b) => Date.parse(a.inicio) - Date.parse(b.inicio))
    .slice(0, cuantas)
}
