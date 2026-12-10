"use client"

import { useState } from "react"
import { X } from "lucide-react"

import {
  escribirFiltros,
  filtrar,
  hayFiltros,
  OPCIONES_CUANDO,
  OPCIONES_ORDEN,
  SIN_FILTROS,
  type Filtros,
  type Orden,
  type ResumenJuego,
} from "@/lib/filtros"
import type { Partida } from "@/lib/modelo"
import { SITIO } from "@/lib/sitio"
import { Dado } from "./adornos"
import { CartaPartida } from "./carta-partida"
import { Tarjeta } from "./tarjeta"
import { Selector } from "./ui/selector"
import { useFiltros, useHoy } from "./usar-filtros"

type Activo = { clave: string; texto: string; quitar: Partial<Filtros> }

/** Los filtros puestos, con lo que hay que cambiar para quitar cada uno. */
function filtrosActivos(f: Filtros, juegos: ResumenJuego[]): Activo[] {
  const activos: Activo[] = []
  if (f.juego) {
    const nombre = juegos.find((j) => j.sigla === f.juego)?.nombre ?? f.juego
    activos.push({ clave: "juego", texto: nombre, quitar: { juego: null } })
  }
  if (f.ciudad) activos.push({ clave: "ciudad", texto: f.ciudad, quitar: { ciudad: null } })
  if (f.cuando !== "todo") {
    const texto = OPCIONES_CUANDO.find((o) => o.valor === f.cuando)?.texto ?? f.cuando
    activos.push({ clave: "cuando", texto, quitar: { cuando: SIN_FILTROS.cuando } })
  }
  if (f.principiantes) activos.push({ clave: "principiantes", texto: "Aptas para principiantes", quitar: { principiantes: false } })
  if (f.gratis) activos.push({ clave: "gratis", texto: "Gratis", quitar: { gratis: false } })
  if (f.liberada) activos.push({ clave: "liberada", texto: "Plaza liberada", quitar: { liberada: false } })
  return activos
}

const PRIMERAS = 6

function Lista({ partidas, tarjetas }: { partidas: Partida[]; tarjetas?: boolean }) {
  return (
    <ul className={tarjetas ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
      {partidas.map((p) => (
        <li key={p.slug}>{tarjetas ? <Tarjeta partida={p} /> : <CartaPartida partida={p} />}</li>
      ))}
    </ul>
  )
}

/** Enseña las primeras y un botón para el resto, para que la home no sea eterna. */
function ListaRecortada({ partidas, tarjetas }: { partidas: Partida[]; tarjetas?: boolean }) {
  const [todas, setTodas] = useState(false)
  const resto = partidas.length - PRIMERAS
  return (
    <>
      <Lista partidas={todas || resto <= 0 ? partidas : partidas.slice(0, PRIMERAS)} tarjetas={tarjetas} />
      {!todas && resto > 0 && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setTodas(true)} className="boton-borde bg-superficie">
            Ver {resto === 1 ? "la mesa que falta" : `las ${resto} mesas que faltan`}
          </button>
        </div>
      )}
    </>
  )
}

/** La lista de mesas con plaza de la home, filtrada por el buscador. */
export function Resultados({
  partidas,
  juegos,
  tarjetas,
}: {
  partidas: Partida[]
  juegos: ResumenJuego[]
  /** Tarjetas sencillas en vez de cartas, como en la home archivada */
  tarjetas?: boolean
}) {
  const { filtros, cambiar, quitarTodos } = useFiltros()
  const hoy = useHoy()
  const lista = filtrar(partidas, filtros, hoy)
  const activos = filtrosActivos(filtros, juegos)
  const cercanas = lista.length === 0 ? filtrar(partidas, SIN_FILTROS, hoy).slice(0, 3) : []
  const donde = filtros.ciudad ? `en ${filtros.ciudad}` : `cerca de ${SITIO.ciudad}`

  return (
    <section id="partidas" className="contenedor scroll-mt-20 pt-5 pb-16" aria-labelledby="titulo-partidas">
      <div className="marco bg-panel px-4 pt-12 pb-6 sm:px-7 sm:pb-8">
        <h2
          id="titulo-partidas"
          tabIndex={-1}
          className="absolute top-0 left-1/2 w-max max-w-[calc(100%-24px)] -translate-x-1/2 -translate-y-1/2 bg-fondo px-4 text-center font-versalitas text-[clamp(19px,2.4vw,24px)] leading-tight tracking-[0.04em] text-oro outline-none"
        >
          Mesas con plaza {donde}
        </h2>

        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="mr-auto text-[17px] text-texto-2" aria-live="polite">
            {lista.length === 0 ? (
              "Ninguna mesa con estos filtros"
            ) : (
              <>
                <b className="font-titulos text-[22px] text-texto lining-nums">{lista.length}</b>{" "}
                {lista.length === 1 ? "mesa con plaza" : "mesas con plaza"}
              </>
            )}
          </p>
          <div className="flex items-center gap-2.5">
            <label htmlFor="ordenar" className="text-[15px] font-semibold text-suave">
              Ordenar por
            </label>
            <Selector
              id="ordenar"
              valor={filtros.orden}
              opciones={OPCIONES_ORDEN}
              alCambiar={(valor) => cambiar({ orden: valor as Orden })}
              className="h-10 w-[200px] py-1.5"
            />
          </div>
        </div>

        {activos.length > 0 && (
          <ul className="mb-5 flex flex-wrap items-center gap-2" aria-label="Filtros puestos">
            {activos.map((a) => (
              <li key={a.clave}>
                <button
                  type="button"
                  onClick={() => cambiar(a.quitar)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-marco bg-superficie py-1 pr-2.5 pl-3.5 text-[14px] font-semibold text-texto hover:border-oro"
                >
                  {a.texto}
                  <X className="size-3.5 text-oro" aria-hidden="true" />
                  <span className="sr-only">(quitar filtro)</span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={quitarTodos} className="px-2 text-[14px] font-bold text-oro underline underline-offset-3">
                Quitar todos
              </button>
            </li>
          </ul>
        )}

        {lista.length > 0 ? (
          // Al cambiar los filtros vuelve a enseñar solo las primeras
          <ListaRecortada key={escribirFiltros(filtros)} partidas={lista} tarjetas={tarjetas} />
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col items-center gap-3 rounded-lg border-[1.5px] border-dashed border-marco bg-superficie px-5 py-8 text-center">
              <Dado className="size-14 text-oro" />
              <p className="font-titulos text-[22px] font-bold text-titulo">Esta vez los dados no acompañan</p>
              <p className="max-w-[520px] text-suave">
                No hay mesas con plaza que cumplan todo lo que has pedido. Prueba con otra fecha o quita algún filtro.
              </p>
              {hayFiltros(filtros) && (
                <button type="button" onClick={quitarTodos} className="boton-borde mt-1">
                  Quitar filtros
                </button>
              )}
            </div>
            {cercanas.length > 0 && (
              <>
                <h3 className="text-center font-versalitas text-[19px] text-oro">Mientras tanto, lo más cercano</h3>
                <Lista partidas={cercanas} tarjetas={tarjetas} />
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
