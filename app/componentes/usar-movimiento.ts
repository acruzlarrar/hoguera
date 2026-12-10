"use client"

import { useSyncExternalStore } from "react"

// Si el sistema pide reducir el movimiento. Sustituye al useReducedMotion de
// motion, para no cargar esa librería solo por esto.

const CONSULTA = "(prefers-reduced-motion: reduce)"

function alCambiar(avisar: () => void) {
  const lista = matchMedia(CONSULTA)
  lista.addEventListener("change", avisar)
  return () => lista.removeEventListener("change", avisar)
}

const ahora = () => matchMedia(CONSULTA).matches
const enElServidor = () => false

export function useMovimientoReducido(): boolean {
  return useSyncExternalStore(alCambiar, ahora, enElServidor)
}
