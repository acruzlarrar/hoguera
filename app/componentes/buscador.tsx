"use client"

import type { FormEvent, ReactNode } from "react"
import { Check } from "lucide-react"

import { clases } from "@/lib/clases"
import { OPCIONES_CUANDO, type Cuando, type ResumenJuego } from "@/lib/filtros"
import { Chispas } from "./efectos"
import { Selector } from "./ui/selector"
import { irAResultados, useFiltros } from "./usar-filtros"

/** Valor de «cualquiera» en los desplegables de juego y sitio. */
export const TODOS = "todos"

/** Botón que se queda pulsado, para los filtros rápidos de la portada. */
export function Interruptor({ activo, alPulsar, children }: { activo: boolean; alPulsar: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={alPulsar}
      className={clases(
        "inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-1.5 text-[15px] font-semibold transition-colors",
        activo
          ? "border-portada-oro bg-portada-oro text-portada"
          : // Fondo oscuro translúcido: debajo puede haber una parte clara de la ilustración
            "border-portada-oro/50 bg-portada/65 text-portada-titulo backdrop-blur-sm hover:border-portada-oro",
      )}
    >
      {activo && <Check className="size-4" aria-hidden="true" />}
      {children}
    </button>
  )
}

function Campo({ id, etiqueta, children }: { id: string; etiqueta: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-bold tracking-[0.05em] text-portada-oro uppercase">
        {etiqueta}
      </label>
      {children}
    </div>
  )
}

/**
 * El buscador de la portada, en un panel de cristal sobre las brasas. Filtra
 * la lista de partidas en cuanto se cambia algo; el botón solo baja hasta los
 * resultados y suelta chispas al pulsarlo.
 */
export function Buscador({ juegos, ciudades }: { juegos: ResumenJuego[]; ciudades: string[] }) {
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
        className="mx-auto mt-8 grid max-w-[940px] gap-3 rounded-2xl border border-portada-oro/35 bg-portada/55 p-4 text-left shadow-[0_30px_80px_var(--sombra)] backdrop-blur-md sm:grid-cols-2 sm:p-5 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-end"
      >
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
        <Chispas className="sm:col-span-2 lg:col-span-1">
          <button type="submit" className="cta h-12 w-full lg:w-auto">
            Buscar partidas
          </button>
        </Chispas>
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
