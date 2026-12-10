"use client"

import { useEffect, useState } from "react"
import { Shuffle } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import type { Partida } from "@/lib/modelo"
import { CartaDorso, CartaPartida } from "./carta-partida"

// Un mazo con las próximas partidas: cada pocos segundos la carta de delante
// pasa al fondo (inspirado en «Card Swap» de React Bits). Se para al pasar el
// ratón o al llegar con el teclado, y se puede barajar a mano. Las de atrás se
// ven por el dorso, como en un mazo de verdad, y se dan la vuelta al llegar
// delante: así la página no lleva tres cartas enteras que no se ven.

const POSICIONES = [
  { x: 0, y: 0, rotate: 0, scale: 1 },
  { x: 22, y: -16, rotate: 5, scale: 0.95 },
  { x: 44, y: -32, rotate: 10, scale: 0.9 },
]

/** La carta de delante pasa al fondo. */
const pasarAlFondo = (orden: number[]) => [...orden.slice(1), orden[0]]

export function Mazo({ partidas }: { partidas: Partida[] }) {
  const reducir = useReducedMotion()
  const cartas = partidas.slice(0, POSICIONES.length)
  const [orden, setOrden] = useState(() => cartas.map((_, i) => i))
  const [pausado, setPausado] = useState(false)

  const barajar = () => setOrden(pasarAlFondo)

  useEffect(() => {
    if (reducir || pausado || cartas.length < 2) return
    const reloj = setInterval(() => setOrden(pasarAlFondo), 4500)
    return () => clearInterval(reloj)
  }, [reducir, pausado, cartas.length])

  if (cartas.length === 0) return null

  return (
    <aside className="flex min-w-0 flex-[1_1_320px] flex-col items-center gap-4 min-[1060px]:pt-[110px]" aria-labelledby="titulo-mazo">
      <div className="flex w-full max-w-[340px] items-end justify-between gap-3">
        <div>
          <p className="versalitas text-[14px]">Del mazo de esta semana</p>
          <h2 id="titulo-mazo" className="text-2xl text-titulo">
            Próximas mesas
          </h2>
        </div>
        <button
          type="button"
          onClick={barajar}
          className="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-linea px-3 py-1.5 text-[14px] font-bold text-oro hover:border-oro"
        >
          <Shuffle className="size-4" aria-hidden="true" />
          Barajar
        </button>
      </div>
      <div
        // Las cartas de atrás sobresalen 44 px a la derecha: así queda centrado el mazo entero
        className="relative mt-8 h-[372px] w-[280px] -translate-x-[22px]"
        onPointerEnter={() => setPausado(true)}
        onPointerLeave={() => setPausado(false)}
        onFocus={() => setPausado(true)}
        onBlur={() => setPausado(false)}
      >
        {cartas.map((partida, i) => {
          const sitio = orden.indexOf(i)
          return (
            <motion.div
              key={partida.slug}
              className="absolute inset-0"
              style={{ zIndex: POSICIONES.length - sitio }}
              initial={false}
              animate={POSICIONES[sitio]}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              inert={sitio !== 0}
              aria-hidden={sitio !== 0 || undefined}
            >
              {sitio === 0 ? <CartaPartida partida={partida} /> : <CartaDorso />}
            </motion.div>
          )
        })}
      </div>
    </aside>
  )
}
