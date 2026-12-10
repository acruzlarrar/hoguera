"use client"

import type { PointerEvent } from "react"
import Link from "next/link"
import { Calendar, MapPin, Star } from "lucide-react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"

import { Dado } from "@/app/componentes/adornos"
import { Director } from "@/app/componentes/director"
import { clases } from "@/lib/clases"
import { fechaCorta, precio, valoracion } from "@/lib/formato"
import { libres, type Partida } from "@/lib/modelo"

// La partida como una carta de juego de cartas: marco, gema con la sigla
// arriba (donde irá el coste), línea de tipo y, abajo a la derecha, las
// plazas libres sobre el total como si fueran ataque y defensa. Se inclina y
// brilla siguiendo al ratón (inspirado en «Tilted Card» y «Glare Hover» de
// React Bits).

export function CartaPartida({ partida, quieta }: { partida: Partida; quieta?: boolean }) {
  const reducir = useReducedMotion()
  const sinMovimiento = quieta || reducir
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 22 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 150, damping: 22 })
  const brilloX = useTransform(px, (v) => `${v * 100}%`)
  const brilloY = useTransform(py, (v) => `${v * 100}%`)
  const reflejo = useTransform(
    [brilloX, brilloY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, var(--portada-titulo), transparent 55%)`,
  )

  function mover(evento: PointerEvent<HTMLDivElement>) {
    if (sinMovimiento || evento.pointerType !== "mouse") return
    // Se mide el contenedor de fuera, que no gira: la carta girada mediría distinto en cada vuelta
    const caja = evento.currentTarget.getBoundingClientRect()
    px.set((evento.clientX - caja.left) / caja.width)
    py.set((evento.clientY - caja.top) / caja.height)
  }
  function soltar() {
    px.set(0.5)
    py.set(0.5)
  }

  const quedanLibres = libres(partida)
  const { director } = partida

  return (
    <div className="h-full [perspective:1000px]" onPointerMove={mover} onPointerLeave={soltar}>
      <motion.article
        style={sinMovimiento ? undefined : { rotateX, rotateY }}
        className="group relative flex h-full flex-col rounded-[16px] bg-imagen p-[7px] shadow-[0_14px_34px_var(--sombra)] [transform-style:preserve-3d]"
      >
        <div className="relative flex grow flex-col overflow-hidden rounded-[11px] border-[1.5px] border-marco bg-superficie">
          {/* Cabecera de la carta: nombre y gema */}
          <div className="flex items-center gap-2 border-b-[1.5px] border-marco bg-caja px-3 py-2">
            <h3 className="min-w-0 grow truncate font-titulos text-[18px] leading-tight font-bold">
              <Link
                href={`/partidas/${partida.slug}`}
                className="text-texto no-underline after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-texto"
              >
                {partida.titulo}
              </Link>
            </h3>
            <abbr
              title={partida.juego.nombre}
              className="grid size-8 flex-none rotate-45 place-items-center rounded-[3px] border-[1.5px] border-oro bg-imagen no-underline"
            >
              <span className="-rotate-45 text-[10px] font-bold text-sobre-imagen">{partida.juego.sigla}</span>
            </abbr>
          </div>

          {/* Ilustración */}
          <div className="imagen h-28 border-b-[1.5px] border-marco">
            <Dado className="absolute top-1/2 left-1/2 h-[140%] -translate-x-1/2 -translate-y-1/2 opacity-20" />
            <div className="absolute top-2 left-2 flex flex-col items-start gap-1">
              {partida.plazaLiberada && <span className="insignia insignia-aviso animate-latido">Plaza liberada</span>}
              {partida.principiantes && <span className="insignia">Principiantes</span>}
            </div>
          </div>

          {/* Línea de tipo */}
          <p className="border-b border-linea px-3 py-1.5 font-versalitas text-[12px] font-bold tracking-[0.05em] text-oro">
            {partida.formato}. {partida.juego.nombre}
          </p>

          {/* Texto de la carta */}
          <div className="flex grow flex-col gap-1.5 px-3 pt-2.5 pb-3 text-[14.5px] text-texto-2">
            <p className="flex items-center gap-2">
              <Calendar className="size-4 flex-none text-oro" aria-hidden="true" />
              <time dateTime={partida.inicio}>{fechaCorta(partida.inicio)}</time>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 flex-none text-oro" aria-hidden="true" />
              <span className="truncate">
                {partida.lugar.nombre}, {partida.lugar.ciudad}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Star className="size-4 flex-none fill-current text-oro" aria-hidden="true" />
              <span className="truncate">
                Dirige <Director partida={partida} />
                <span className="text-suave">
                  {" "}
                  {valoracion(director.valoracion)}
                  <span className="sr-only"> de media en {director.resenas} reseñas</span>
                </span>
              </span>
            </p>
          </div>

          {/* Pie: precio y plazas como ataque y defensa */}
          <div className="mt-auto flex items-end justify-between px-3 pb-3">
            <span className="text-[14px] font-bold text-texto-2">{precio(partida.precio)}</span>
            <span
              className={clases(
                "relative -mr-1 -mb-1 flex flex-col items-center rounded-md border-[1.5px] bg-caja px-2.5 py-1 leading-none",
                quedanLibres === 1 ? "border-acento-borde" : "border-oro",
              )}
            >
              <span className="font-titulos text-[20px] font-bold text-texto lining-nums">
                {quedanLibres}/{partida.plazas}
              </span>
              <span className="mt-0.5 text-[10px] font-bold tracking-[0.06em] text-suave uppercase">libres</span>
            </span>
          </div>
        </div>

        {/* Reflejo que sigue al ratón */}
        {!sinMovimiento && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-[2] rounded-[16px] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: reflejo }}
            aria-hidden="true"
          />
        )}
      </motion.article>
    </div>
  )
}

