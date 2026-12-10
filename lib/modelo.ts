// Tipos y reglas de una partida, sin los datos. Lo pueden importar los
// componentes que van al navegador sin arrastrar el JSON de ejemplo.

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

export const libres = (p: Partida) => Math.max(p.plazas - p.ocupadas, 0)
