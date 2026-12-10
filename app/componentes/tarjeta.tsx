import Link from "next/link"
import { Calendar, MapPin, Star } from "lucide-react"

import { fechaCorta, precio, quedan, valoracion } from "@/lib/formato"
import { libres, type Partida } from "@/lib/modelo"
import { Director } from "./director"
import { ImagenPartida } from "./imagen-partida"
import { Inicial } from "./inicial"
import { Plazas } from "./plazas"
import { Pista } from "./ui/pista"

/** Versión corta de la ficha para las listas. Toda la tarjeta lleva a la ficha. */
export function Tarjeta({ partida }: { partida: Partida }) {
  const { director } = partida
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-linea bg-superficie transition-[border-color,box-shadow,translate] duration-200 focus-within:border-oro hover:-translate-y-0.5 hover:border-marco hover:shadow-[0_14px_34px_var(--sombra)] motion-reduce:hover:translate-y-0">
      <ImagenPartida partida={partida} className="h-32">
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
          {partida.plazaLiberada && <span className="insignia insignia-aviso">Plaza liberada</span>}
          {partida.principiantes && <span className="insignia">Principiantes</span>}
        </div>
      </ImagenPartida>

      <div className="flex grow flex-col gap-3 p-4">
        <div>
          <p className="versalitas text-[13px]">{partida.formato}</p>
          <h3 className="mt-0.5 text-[21px] leading-tight">
            <Link
              href={`/partidas/${partida.slug}`}
              className="text-texto no-underline after:absolute after:inset-0 after:content-[''] hover:text-texto group-hover:underline"
            >
              {partida.titulo}
            </Link>
          </h3>
        </div>

        <ul className="space-y-1 text-[15px] text-texto-2">
          <li className="flex items-center gap-2">
            <Calendar className="size-4 flex-none text-oro" aria-hidden="true" />
            <time dateTime={partida.inicio}>{fechaCorta(partida.inicio)}</time>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 flex-none text-oro" aria-hidden="true" />
            <span>
              {partida.lugar.nombre}, {partida.lugar.ciudad}
            </span>
          </li>
        </ul>

        <div className="flex items-center gap-2.5 text-[15px]">
          <Inicial nombre={director.nombre} pequena />
          <span className="min-w-0 truncate">
            Dirige <Director partida={partida} />
          </span>
          <Pista texto={`${valoracion(director.valoracion)} de media en ${director.resenas} reseñas`}>
            <span className="relative z-10 ml-auto inline-flex flex-none items-center gap-1 text-suave">
              <Star className="size-3.5 fill-current text-oro" aria-hidden="true" />
              <span className="sr-only">Valoración</span>
              <b className="font-semibold text-texto-2">{valoracion(director.valoracion)}</b>
              <span>
                ({director.resenas}
                <span className="sr-only"> reseñas</span>)
              </span>
            </span>
          </Pista>
        </div>

        <div className="mt-auto flex items-center gap-3 border-t border-linea pt-3">
          <Pista texto={`${partida.ocupadas} de ${partida.plazas} plazas ocupadas`}>
            <span className="relative z-10">
              <Plazas total={partida.plazas} ocupadas={partida.ocupadas} compactas />
            </span>
          </Pista>
          <b className="text-acento">{quedan(libres(partida))}</b>
          <span className="ml-auto font-semibold text-texto-2">{precio(partida.precio)}</span>
        </div>
      </div>
    </article>
  )
}
