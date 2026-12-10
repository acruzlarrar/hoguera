// Todo se muestra en hora de España: en Vercel el servidor va en UTC.
const ZONA = "Europe/Madrid"

const mayuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1)

function partes(fecha: string | Date, opciones: Intl.DateTimeFormatOptions) {
  const lista = new Intl.DateTimeFormat("es-ES", { timeZone: ZONA, ...opciones }).formatToParts(
    new Date(fecha),
  )
  return Object.fromEntries(lista.map((p) => [p.type, p.value])) as Record<string, string>
}

/** El día en España, como «2026-12-10». Sirve para comparar fechas sin horas. */
export function diaEnEspana(fecha: string | Date): string {
  const p = partes(fecha, { year: "numeric", month: "2-digit", day: "2-digit" })
  return `${p.year}-${p.month}-${p.day}`
}

export function hora(fecha: string): string {
  const p = partes(fecha, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
  return `${p.hour}:${p.minute}`
}

/** «Sábado 12 de diciembre, 17:00 a 21:00» */
export function fechaLarga(inicio: string, fin: string): string {
  const p = partes(inicio, { weekday: "long", day: "numeric", month: "long" })
  return `${mayuscula(p.weekday)} ${p.day} de ${p.month}, ${hora(inicio)} a ${hora(fin)}`
}

/** «Sáb 19 dic, 16:30» */
export function fechaCorta(inicio: string): string {
  const p = partes(inicio, { weekday: "short", day: "numeric", month: "short" })
  const limpiar = (t: string) => t.replace(".", "")
  return `${mayuscula(limpiar(p.weekday))} ${p.day} ${limpiar(p.month)}, ${hora(inicio)}`
}

/** «4 horas», «3 horas y media», «1 hora» */
export function duracion(inicio: string, fin: string): string {
  const medias = Math.round((Date.parse(fin) - Date.parse(inicio)) / 1_800_000)
  const horas = Math.floor(medias / 2)
  const nombre = horas === 1 ? "hora" : "horas"
  if (horas === 0) return "Media hora"
  return medias % 2 === 0 ? `${horas} ${nombre}` : `${horas} ${nombre} y media`
}

export function precio(euros: number): string {
  if (euros === 0) return "Gratis"
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(euros) ? 0 : 2,
  }).format(euros)
}

export function edad(minima: number | null): string {
  return minima ? `A partir de ${minima} años` : "Todas las edades"
}

/** «Queda 1», «Quedan 3», «Completa» */
export function quedan(libres: number): string {
  if (libres <= 0) return "Completa"
  return libres === 1 ? "Queda 1" : `Quedan ${libres}`
}

/** «2 plazas libres de 5» */
export function plazasLibres(libres: number, total: number): string {
  return `${libres} ${libres === 1 ? "plaza libre" : "plazas libres"} de ${total}`
}

export function valoracion(nota: number): string {
  return nota.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

export function inicial(nombre: string): string {
  return nombre.trim().charAt(0).toUpperCase()
}
