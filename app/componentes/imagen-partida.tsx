import type { ReactNode } from "react"

import type { Partida } from "@/lib/partidas"

/** Banner 16:9 de la partida con el banderín del sistema. De momento, sin foto. */
export function ImagenPartida({ partida, children }: { partida: Partida; children?: ReactNode }) {
  return (
    <div className="imagen">
      <abbr className="banderin" title={partida.juego.nombre}>
        {partida.juego.sigla}
      </abbr>
      {children}
    </div>
  )
}
