"use client"

import type { PointerEvent } from "react"
import Link from "next/link"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"

import { Dado, Emblema, Icono } from "@/app/componentes/adornos"
import { Director } from "@/app/componentes/director"
import { fechaCorta, precio, valoracion } from "@/lib/formato"
import { libres, type Partida } from "@/lib/modelo"

// La partida como una carta de juego de cartas: marco, gema con la sigla
// arriba (donde irá el coste), línea de tipo y, abajo a la derecha, las
// plazas libres sobre el total como si fueran ataque y defensa. Se inclina y
// brilla siguiendo al ratón (inspirado en «Tilted Card» y «Glare Hover» de
// React Bits). Los estilos están en las clases «carta-*» de globals.css.

export function CartaPartida({ partida, quieta }: { partida: Partida; quieta?: boolean }) {
  const reducir = useReducedMotion()
  const sinMovimiento = quieta || reducir
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 22 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 150, damping: 22 })
  const reflejo = useTransform(
    [px, py],
    ([x, y]) => `radial-gradient(circle at ${Number(x) * 100}% ${Number(y) * 100}%, var(--portada-titulo), transparent 55%)`,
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
    <div className="carta-escena" onPointerMove={mover} onPointerLeave={soltar}>
      <motion.article className="carta" style={sinMovimiento ? undefined : { rotateX, rotateY }}>
        <div className="carta-cara">
          <div className="carta-cabecera">
            <h3 className="carta-titulo">
              <Link href={`/partidas/${partida.slug}`}>{partida.titulo}</Link>
            </h3>
            <abbr title={partida.juego.nombre} className="carta-gema">
              <span>{partida.juego.sigla}</span>
            </abbr>
          </div>

          <div className="imagen carta-ilustracion">
            <Dado className="absolute top-1/2 left-1/2 h-[140%] -translate-1/2 opacity-20" />
            <div className="carta-insignias">
              {partida.plazaLiberada && <span className="insignia insignia-aviso latido">Plaza liberada</span>}
              {partida.principiantes && <span className="insignia">Principiantes</span>}
            </div>
          </div>

          <p className="carta-tipo">
            {partida.formato}. {partida.juego.nombre}
          </p>

          <div className="carta-texto">
            <p>
              <Icono nombre="calendario" />
              <time dateTime={partida.inicio}>{fechaCorta(partida.inicio)}</time>
            </p>
            <p>
              <Icono nombre="lugar" />
              <span className="truncate">
                {partida.lugar.nombre}, {partida.lugar.ciudad}
              </span>
            </p>
            <p>
              <Icono nombre="estrella" />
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

          <div className="carta-pie">
            <span className="carta-precio">{precio(partida.precio)}</span>
            <span className={quedanLibres === 1 ? "carta-plazas ultima" : "carta-plazas"}>
              <b>
                {quedanLibres}/{partida.plazas}
              </b>
              <small>libres</small>
            </span>
          </div>
        </div>

        {!sinMovimiento && <motion.div className="carta-reflejo" style={{ background: reflejo }} aria-hidden="true" />}
      </motion.article>
    </div>
  )
}

/** El dorso de una carta, para las de atrás del mazo */
export function CartaDorso() {
  return (
    <div className="carta-dorso" aria-hidden="true">
      <div>
        <Emblema className="size-24" />
      </div>
    </div>
  )
}
