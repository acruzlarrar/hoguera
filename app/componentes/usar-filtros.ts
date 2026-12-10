"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"

import { diaEnEspana } from "@/lib/formato"
import { escribirFiltros, leerFiltros, SIN_FILTROS, type Filtros } from "@/lib/filtros"

// Los filtros viven en la dirección de la página («?juego=D%26D»), así se
// pueden compartir y el botón de atrás no se los lleva. Todos los componentes
// que los usan leen de ahí, sin estado propio que sincronizar.

const CAMBIO = "hoguera-filtros"

function alCambiar(avisar: () => void) {
  addEventListener("popstate", avisar)
  addEventListener(CAMBIO, avisar)
  return () => {
    removeEventListener("popstate", avisar)
    removeEventListener(CAMBIO, avisar)
  }
}

const busquedaActual = () => location.search
const sinBusqueda = () => ""

export function useFiltros() {
  const busqueda = useSyncExternalStore(alCambiar, busquedaActual, sinBusqueda)
  const filtros = useMemo(() => leerFiltros(busqueda), [busqueda])

  const cambiar = useCallback((cambios: Partial<Filtros>) => {
    const nuevos = { ...leerFiltros(location.search), ...cambios }
    history.replaceState(history.state, "", `${location.pathname}${escribirFiltros(nuevos)}${location.hash}`)
    dispatchEvent(new Event(CAMBIO))
  }, [])

  const quitarTodos = useCallback(() => cambiar({ ...SIN_FILTROS, orden: leerFiltros(location.search).orden }), [cambiar])

  return { filtros, cambiar, quitarTodos }
}

const sinSuscripcion = () => () => {}
const hoy = () => diaEnEspana(new Date())
const sinDia = () => null

/** El día de hoy en España. En el servidor no se sabe, así que es null. */
export function useHoy(): string | null {
  return useSyncExternalStore(sinSuscripcion, hoy, sinDia)
}

/** Baja hasta la lista de partidas y pone el foco en su título. */
export function irAResultados() {
  const destino = document.getElementById("partidas")
  if (!destino) return
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches
  destino.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "start" })
  document.getElementById("titulo-partidas")?.focus({ preventScroll: true })
}
