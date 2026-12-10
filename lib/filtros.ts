// Filtros del buscador de la home. Funciones puras: reciben la lista y el día
// de hoy, así se pueden probar sin navegador y sin depender del reloj.

import { diaEnEspana } from "./formato"
import { libres, type Partida } from "./modelo"

export const OPCIONES_CUANDO = [
  { valor: "todo", texto: "Cualquier fecha" },
  { valor: "semana", texto: "Esta semana" },
  { valor: "finde", texto: "Este fin de semana" },
  { valor: "mes", texto: "Próximos 30 días" },
] as const

export type Cuando = (typeof OPCIONES_CUANDO)[number]["valor"]

export const OPCIONES_ORDEN = [
  { valor: "fecha", texto: "Fecha más próxima" },
  { valor: "plazas", texto: "Más plazas libres" },
] as const

export type Orden = (typeof OPCIONES_ORDEN)[number]["valor"]

export type Filtros = {
  /** Sigla del juego, por ejemplo «D&D» */
  juego: string | null
  ciudad: string | null
  cuando: Cuando
  principiantes: boolean
  gratis: boolean
  liberada: boolean
  orden: Orden
}

export const SIN_FILTROS: Filtros = {
  juego: null,
  ciudad: null,
  cuando: "todo",
  principiantes: false,
  gratis: false,
  liberada: false,
  orden: "fecha",
}

const esCuando = (valor: string): valor is Cuando => OPCIONES_CUANDO.some((o) => o.valor === valor)
const esOrden = (valor: string): valor is Orden => OPCIONES_ORDEN.some((o) => o.valor === valor)

/** Lee los filtros de la dirección («?juego=D%26D&donde=Sabadell»). Lo que no entiende, lo ignora. */
export function leerFiltros(busqueda: string): Filtros {
  const p = new URLSearchParams(busqueda)
  const cuando = p.get("cuando") ?? ""
  const orden = p.get("orden") ?? ""
  return {
    juego: p.get("juego") || null,
    ciudad: p.get("donde") || null,
    cuando: esCuando(cuando) ? cuando : "todo",
    principiantes: p.has("principiantes"),
    gratis: p.has("gratis"),
    liberada: p.has("liberada"),
    orden: esOrden(orden) ? orden : "fecha",
  }
}

/** Lo contrario de leerFiltros. Sin filtros devuelve una cadena vacía. */
export function escribirFiltros(f: Filtros): string {
  const p = new URLSearchParams()
  if (f.juego) p.set("juego", f.juego)
  if (f.ciudad) p.set("donde", f.ciudad)
  if (f.cuando !== "todo") p.set("cuando", f.cuando)
  if (f.principiantes) p.set("principiantes", "si")
  if (f.gratis) p.set("gratis", "si")
  if (f.liberada) p.set("liberada", "si")
  if (f.orden !== "fecha") p.set("orden", f.orden)
  const texto = p.toString()
  return texto ? `?${texto}` : ""
}

/** Si hay algo que reduzca la lista. El orden no cuenta. */
export function hayFiltros(f: Filtros): boolean {
  return Boolean(f.juego || f.ciudad || f.cuando !== "todo" || f.principiantes || f.gratis || f.liberada)
}

function sumarDias(dia: string, dias: number): string {
  const [año, mes, d] = dia.split("-").map(Number)
  return new Date(Date.UTC(año, mes - 1, d + dias)).toISOString().slice(0, 10)
}

/** 1 es lunes y 7 domingo. */
function diaDeLaSemana(dia: string): number {
  const [año, mes, d] = dia.split("-").map(Number)
  const numero = new Date(Date.UTC(año, mes - 1, d)).getUTCDay()
  return numero === 0 ? 7 : numero
}

/** Primer y último día, incluidos, de cada opción de «Cuándo» contando desde hoy. */
export function rangoDeDias(cuando: Cuando, hoy: string): [string, string] | null {
  const dia = diaDeLaSemana(hoy)
  const domingo = sumarDias(hoy, 7 - dia)
  switch (cuando) {
    case "semana":
      return [hoy, domingo]
    case "finde":
      return [dia >= 6 ? hoy : sumarDias(hoy, 6 - dia), domingo]
    case "mes":
      return [hoy, sumarDias(hoy, 30)]
    default:
      return null
  }
}

const porFecha = (a: Partida, b: Partida) => Date.parse(a.inicio) - Date.parse(b.inicio)

/** Las partidas con plaza que cumplen los filtros, ya ordenadas. Sin «hoy» no filtra por fecha. */
export function filtrar(lista: Partida[], f: Filtros, hoy: string | null): Partida[] {
  const rango = hoy ? rangoDeDias(f.cuando, hoy) : null
  const enRango = (p: Partida) => {
    if (!rango) return true
    const dia = diaEnEspana(p.inicio)
    return dia >= rango[0] && dia <= rango[1]
  }
  return lista
    .filter(
      (p) =>
        libres(p) > 0 &&
        (!f.juego || p.juego.sigla === f.juego) &&
        (!f.ciudad || p.lugar.ciudad === f.ciudad) &&
        (!f.principiantes || p.principiantes) &&
        (!f.gratis || p.precio === 0) &&
        (!f.liberada || p.plazaLiberada) &&
        enRango(p),
    )
    .sort(f.orden === "plazas" ? (a, b) => libres(b) - libres(a) || porFecha(a, b) : porFecha)
}

export type ResumenJuego = { sigla: string; nombre: string; mesas: number }

/** Cada juego con cuántas mesas tienen plaza, de más a menos. */
export function resumenJuegos(lista: Partida[]): ResumenJuego[] {
  const juegos = new Map<string, ResumenJuego>()
  for (const p of lista) {
    if (libres(p) === 0) continue
    const juego = juegos.get(p.juego.sigla) ?? { ...p.juego, mesas: 0 }
    juego.mesas += 1
    juegos.set(p.juego.sigla, juego)
  }
  return [...juegos.values()].sort((a, b) => b.mesas - a.mesas || a.nombre.localeCompare(b.nombre, "es"))
}

/** Las ciudades donde hay alguna partida con plaza, por orden alfabético. */
export function ciudades(lista: Partida[]): string[] {
  const nombres = new Set(lista.filter((p) => libres(p) > 0).map((p) => p.lugar.ciudad))
  return [...nombres].sort((a, b) => a.localeCompare(b, "es"))
}
