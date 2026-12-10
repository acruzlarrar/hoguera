"use client"

import type { ReactNode } from "react"

import type { Filtros } from "@/lib/filtros"
import { irAResultados, useFiltros } from "./usar-filtros"

/** Pone unos filtros y baja hasta la lista de partidas. */
export function BotonFiltro({
  filtros,
  className,
  children,
}: {
  filtros: Partial<Filtros>
  className?: string
  children: ReactNode
}) {
  const { cambiar } = useFiltros()
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        cambiar(filtros)
        irAResultados()
      }}
    >
      {children}
    </button>
  )
}
