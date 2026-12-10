import type { ReactNode } from "react"

import { clases } from "@/lib/clases"
import type { Partida } from "@/lib/modelo"
import { Dado } from "./adornos"

/** Un giro distinto para cada partida, para que no todas las imágenes sean iguales. */
function giro(slug: string): number {
  let suma = 0
  for (const letra of slug) suma = (suma * 31 + letra.charCodeAt(0)) % 360
  return (suma % 50) - 25
}

/**
 * Hueco de la imagen de la partida con el banderín del sistema. De momento
 * no hay fotos: rayas y un dado de fondo. El tamaño lo pone quien lo usa.
 */
export function ImagenPartida({
  partida,
  className,
  children,
}: {
  partida: Partida
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={clases("imagen border-b-[1.5px] border-marco", className)}>
      <Dado
        className="pointer-events-none absolute top-1/2 right-[6%] h-[130%] -translate-y-1/2 opacity-20"
        style={{ rotate: `${giro(partida.slug)}deg` }}
      />
      <abbr className="banderin" title={partida.juego.nombre}>
        {partida.juego.sigla}
      </abbr>
      {children}
    </div>
  )
}
