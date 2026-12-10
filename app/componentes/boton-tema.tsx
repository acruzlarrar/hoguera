"use client"

import { useSyncExternalStore } from "react"

import { CLAVE } from "../guion-tema"

const CAMBIO = "hoguera-tema"

const esOscuro = () => document.documentElement.dataset.tema === "oscuro"

function alCambiar(avisar: () => void) {
  addEventListener(CAMBIO, avisar)
  return () => removeEventListener(CAMBIO, avisar)
}

function ponerTema(oscuro: boolean) {
  const tema = oscuro ? "oscuro" : "claro"
  document.documentElement.dataset.tema = tema
  try {
    localStorage.setItem(CLAVE, tema)
  } catch {
    // Sin almacenamiento, el cambio dura hasta que se recargue la página
  }
  dispatchEvent(new Event(CAMBIO))
}

/** Cambia entre el modo claro y el oscuro, y lo recuerda. */
export function BotonTema() {
  const oscuro = useSyncExternalStore(alCambiar, esOscuro, () => false)
  return (
    <button
      type="button"
      className="inline-flex size-10 flex-none items-center justify-center rounded-md border-[1.5px] border-linea text-oro hover:border-oro [&>svg]:size-5"
      aria-label="Modo oscuro"
      title={oscuro ? "Pasar a modo claro" : "Pasar a modo oscuro"}
      aria-pressed={oscuro}
      onClick={() => ponerTema(!oscuro)}
    >
      {oscuro ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M19.5 15C12 17 7 11 10 3.5 4 5 2 11 4.5 16c3 5.5 12 6 15-1z" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}
