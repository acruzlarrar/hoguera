"use client"

import type { FormEvent, ReactNode } from "react"

import { Esquinas } from "@/app/componentes/adornos"
import { Interruptor, TODOS } from "@/app/componentes/buscador"
import { Selector } from "@/app/componentes/ui/selector"
import { irAResultados, useFiltros } from "@/app/componentes/usar-filtros"
import { OPCIONES_CUANDO, type Cuando, type ResumenJuego } from "@/lib/filtros"

function Campo({ id, etiqueta, children }: { id: string; etiqueta: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-bold tracking-[0.05em] text-oro uppercase">
        {etiqueta}
      </label>
      {children}
    </div>
  )
}

/**
 * El buscador de la home anterior, archivada: panel claro con esquinas sobre
 * la portada. Funciona igual que el de la home actual.
 */
export function BuscadorClasico({ juegos, ciudades }: { juegos: ResumenJuego[]; ciudades: string[] }) {
  const { filtros, cambiar } = useFiltros()

  function buscar(evento: FormEvent) {
    evento.preventDefault()
    irAResultados()
  }

  return (
    <>
      <form
        role="search"
        aria-label="Buscar partidas"
        onSubmit={buscar}
        className="marco mx-auto mt-8 grid max-w-[940px] gap-3 bg-superficie p-4 text-left text-texto shadow-[0_24px_60px_var(--sombra)] sm:grid-cols-2 sm:p-5 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-end"
      >
        <Esquinas />
        <Campo id="buscar-juego" etiqueta="Qué quieres jugar">
          <Selector
            id="buscar-juego"
            valor={filtros.juego ?? TODOS}
            opciones={[
              { valor: TODOS, texto: "Cualquier juego de rol" },
              ...juegos.map((j) => ({ valor: j.sigla, texto: j.nombre })),
            ]}
            alCambiar={(valor) => cambiar({ juego: valor === TODOS ? null : valor })}
          />
        </Campo>
        <Campo id="buscar-donde" etiqueta="Dónde">
          <Selector
            id="buscar-donde"
            valor={filtros.ciudad ?? TODOS}
            opciones={[{ valor: TODOS, texto: "Cualquier sitio" }, ...ciudades.map((c) => ({ valor: c, texto: c }))]}
            alCambiar={(valor) => cambiar({ ciudad: valor === TODOS ? null : valor })}
          />
        </Campo>
        <Campo id="buscar-cuando" etiqueta="Cuándo">
          <Selector
            id="buscar-cuando"
            valor={filtros.cuando}
            opciones={OPCIONES_CUANDO}
            alCambiar={(valor) => cambiar({ cuando: valor as Cuando })}
          />
        </Campo>
        <button type="submit" className="cta h-12 sm:col-span-2 lg:col-span-1">
          Buscar partidas
        </button>
      </form>

      <div role="group" aria-label="Filtros rápidos" className="mt-5 flex flex-wrap justify-center gap-2.5">
        <Interruptor activo={filtros.principiantes} alPulsar={() => cambiar({ principiantes: !filtros.principiantes })}>
          Aptas para principiantes
        </Interruptor>
        <Interruptor activo={filtros.gratis} alPulsar={() => cambiar({ gratis: !filtros.gratis })}>
          Gratis
        </Interruptor>
        <Interruptor activo={filtros.liberada} alPulsar={() => cambiar({ liberada: !filtros.liberada })}>
          Plaza liberada
        </Interruptor>
      </div>
    </>
  )
}
