import { Store, Users } from "lucide-react"

import { PRESENTACION } from "@/lib/contenido"
import { Dado, Esquinas } from "./adornos"

const EMBLEMAS = {
  jugadores: <Users className="size-7" strokeWidth={1.6} />,
  directores: <Dado className="size-8" />,
  tiendas: <Store className="size-7" strokeWidth={1.6} />,
} as const

/** Presentación del producto: qué es Hoguera, qué problema resuelve y para quién es */
export function Presentacion() {
  return (
    <section id="que-es" className="contenedor scroll-mt-20 pt-4 pb-16" aria-labelledby="titulo-que-es">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-14">
        <div>
          <p className="versalitas text-[15px]">{PRESENTACION.antetitulo}</p>
          <h2 id="titulo-que-es" className="text-[clamp(28px,3.4vw,38px)] text-titulo">
            {PRESENTACION.titulo}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-texto-2">{PRESENTACION.problema}</p>
          <p className="mt-3 text-[17px] leading-[1.65] text-texto">
            <b className="font-semibold">{PRESENTACION.solucion}</b>
          </p>
        </div>
        <ul className="flex flex-col gap-4">
          {PRESENTACION.perfiles.map((perfil) => (
            <li key={perfil.id} className="marco flex gap-4 bg-superficie p-5">
              <Esquinas />
              <span className="grid size-13 flex-none place-items-center rounded-full border-[1.5px] border-marco bg-caja text-oro">
                {EMBLEMAS[perfil.id]}
              </span>
              <div>
                <h3 className="text-[20px] text-titulo">{perfil.titulo}</h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-suave">{perfil.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
