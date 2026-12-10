"use client"

import type { ResumenJuego } from "@/lib/filtros"
import { clases } from "@/lib/clases"
import { irAResultados, useFiltros } from "./usar-filtros"

/** «Explora por juego»: una portadilla por sistema. Al pulsarla, filtra la lista. */
export function Juegos({ juegos }: { juegos: ResumenJuego[] }) {
  const { filtros, cambiar } = useFiltros()
  if (juegos.length === 0) return null

  return (
    <section id="juegos" className="contenedor scroll-mt-20 pt-6 pb-14" aria-labelledby="titulo-juegos">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <p className="versalitas text-[15px]">Explora por juego</p>
          <h2 id="titulo-juegos" className="text-[clamp(26px,3vw,32px)] text-titulo">
            ¿A qué te apetece jugar?
          </h2>
        </div>
        <p className="text-suave">Elige un juego y te enseñamos sus mesas con plaza.</p>
      </div>

      <ul className="-mx-[var(--margen)] flex snap-x scroll-px-[var(--margen)] gap-3 overflow-x-auto px-[var(--margen)] pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0">
        {juegos.map((juego) => {
          const elegido = filtros.juego === juego.sigla
          return (
            <li key={juego.sigla} className="w-40 flex-none snap-start sm:w-auto">
              <button
                type="button"
                aria-pressed={elegido}
                onClick={() => {
                  cambiar({ juego: elegido ? null : juego.sigla })
                  if (!elegido) irAResultados()
                }}
                className={clases(
                  "group flex h-full w-full flex-col overflow-hidden rounded-lg border bg-superficie text-left transition-[border-color,box-shadow]",
                  elegido
                    ? "border-oro shadow-[0_0_0_2px_var(--oro)]"
                    : "border-linea hover:border-marco hover:shadow-[0_10px_26px_var(--sombra)]",
                )}
              >
                <span className="imagen grid h-24 place-items-center border-b-[1.5px] border-marco" aria-hidden="true">
                  <span className="grid size-16 rotate-45 place-items-center border-[1.5px] border-portada-oro transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                    <span className="-rotate-45 font-titulos text-lg font-bold tracking-[0.04em] text-portada-titulo lining-nums">
                      {juego.sigla}
                    </span>
                  </span>
                </span>
                <span className="flex grow flex-col gap-0.5 p-3">
                  <span className="font-titulos text-[17px] leading-tight font-bold text-texto">{juego.nombre}</span>
                  <span className="text-[14px] text-suave">
                    {juego.mesas} {juego.mesas === 1 ? "mesa" : "mesas"} con plaza
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
