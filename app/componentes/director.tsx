import { Star } from "lucide-react"

import { valoracion } from "@/lib/formato"
import type { Partida } from "@/lib/modelo"
import { Inicial } from "./inicial"
import { FichaFlotante } from "./ui/ficha-flotante"

/**
 * «Dirige Marta R.» en las tarjetas. Al pasar por encima sale su mini ficha:
 * lo que responde a «con quién voy a jugar» sin salir de la lista.
 */
export function Director({ partida }: { partida: Partida }) {
  const { director, lugar } = partida
  return (
    <FichaFlotante
      disparador={
        <button
          type="button"
          className="relative z-10 font-bold text-texto underline decoration-oro decoration-dotted underline-offset-3 hover:text-oro"
        >
          {director.nombre}
        </button>
      }
    >
      <div className="flex items-center gap-3">
        <Inicial nombre={director.nombre} />
        <div>
          <p className="versalitas text-[13px]">Quién dirige</p>
          <p className="font-titulos text-xl leading-tight font-bold">{director.nombre}</p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-md bg-caja py-2">
          <dt className="text-[12px] font-bold tracking-[0.05em] text-suave uppercase">Partidas</dt>
          <dd className="font-titulos text-[22px] font-bold lining-nums">{director.partidas}</dd>
        </div>
        <div className="rounded-md bg-caja py-2">
          <dt className="text-[12px] font-bold tracking-[0.05em] text-suave uppercase">Nota</dt>
          <dd className="inline-flex items-center gap-1 font-titulos text-[22px] font-bold lining-nums">
            <Star className="size-4 fill-current text-oro" aria-hidden="true" />
            {valoracion(director.valoracion)}
          </dd>
          <dd className="text-[12px] text-suave">{director.resenas} reseñas</dd>
        </div>
      </dl>
      {director.cita && (
        <p className="mt-3 font-titulos leading-[1.45] text-texto-2 italic">«{director.cita}»</p>
      )}
      <p className="mt-3 border-t border-linea pt-3 text-[14px] text-suave">
        Esta mesa: {lugar.nombre}, {lugar.ciudad}
      </p>
    </FichaFlotante>
  )
}
