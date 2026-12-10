"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Bell, Search } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Inicial } from "@/app/componentes/inicial"
import { clases } from "@/lib/clases"
import { valoracion } from "@/lib/formato"
import { Foco } from "./efectos"

// «Así funciona» en una cuadrícula tipo bento (como las de UIAble), con la
// luz de «Spotlight Card» y pequeñas animaciones que enseñan cada paso.

const BUSQUEDAS = ["D&D en Sabadell", "Cthulhu este fin de semana", "Iniciación gratis en Terrassa", "Aquelarre para empezar"]

function useCiclo(total: number, cadaMs: number) {
  const reducir = useReducedMotion()
  const [actual, setActual] = useState(0)
  useEffect(() => {
    if (reducir) return
    const reloj = setInterval(() => setActual((a) => (a + 1) % total), cadaMs)
    return () => clearInterval(reloj)
  }, [reducir, total, cadaMs])
  return actual
}

function Casilla({
  romano,
  titulo,
  texto,
  className,
  children,
}: {
  romano: string
  titulo: string
  texto: string
  className?: string
  children: ReactNode
}) {
  return (
    <Foco className={clases("flex flex-col gap-4 rounded-xl border border-linea bg-superficie p-6", className)}>
      <div className="relative z-[1] min-h-[64px] grow content-center">{children}</div>
      <div className="relative z-[1]">
        <p className="flex items-baseline gap-2.5">
          <span className="font-titulos text-[22px] font-bold text-oro" aria-hidden="true">
            {romano}
          </span>
          <span className="font-titulos text-[21px] font-bold text-titulo">{titulo}</span>
        </p>
        <p className="mt-1 text-[15px] leading-[1.55] text-suave">{texto}</p>
      </div>
    </Foco>
  )
}

function Buscando() {
  const actual = useCiclo(BUSQUEDAS.length, 2600)
  return (
    <div className="flex h-12 items-center gap-3 overflow-hidden rounded-full border-[1.5px] border-marco bg-campo px-4" aria-hidden="true">
      <Search className="size-5 flex-none text-oro" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={actual}
          className="truncate font-semibold text-texto"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {BUSQUEDAS[actual]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function Asientos() {
  const ocupadas = useCiclo(6, 900)
  return (
    <div className="flex gap-2" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <motion.span
          key={i}
          className={clases(
            "size-8 rounded-[5px] border-[2.5px] border-oro transition-colors duration-300",
            i < ocupadas && "bg-oro",
          )}
          animate={{ scale: i === ocupadas - 1 ? [1, 1.15, 1] : 1 }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  )
}

function Aviso() {
  const vuelta = useCiclo(2, 3200)
  return (
    <div className="relative h-16" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={vuelta}
          className="absolute inset-x-0 flex items-center gap-3 rounded-lg border border-marco bg-caja px-3 py-2.5 text-[14px] text-texto shadow-[0_8px_20px_var(--sombra)]"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -40, opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Bell className="size-5 flex-none text-oro" />
          {vuelta === 0 ? "Marta ha confirmado la sesión del sábado." : "Tu mesa juega el domingo a las 11:00."}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function Bento({ directores }: { directores: { nombre: string; valoracion: number }[] }) {
  const media = directores.reduce((suma, d) => suma + d.valoracion, 0) / Math.max(directores.length, 1)
  return (
    <section className="contenedor pb-16" aria-labelledby="titulo-bento">
      <div className="mb-8 text-center">
        <p className="versalitas text-[15px]">Así funciona</p>
        <h2 id="titulo-bento" className="text-[clamp(26px,3.2vw,34px)] text-titulo">
          De «no conozco a nadie» a sentarte en la mesa
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-6">
        <Casilla
          romano="I"
          titulo="Busca por juego, zona y fecha"
          texto="Todas las mesas de las tiendas y de los directores, en un sitio y sin entrar en ningún grupo."
          className="md:col-span-3"
        >
          <Buscando />
        </Casilla>
        <Casilla
          romano="II"
          titulo="Mira quién dirige"
          texto="Cuántas partidas lleva y qué nota le han puesto quienes ya han jugado en su mesa."
          className="md:col-span-3"
        >
          <div className="flex items-center gap-4" aria-hidden="true">
            <div className="flex -space-x-2.5">
              {directores.slice(0, 5).map((d) => (
                <span key={d.nombre} className="rounded-full ring-2 ring-superficie">
                  <Inicial nombre={d.nombre} />
                </span>
              ))}
            </div>
            <span className="font-titulos text-[26px] font-bold text-texto lining-nums">
              {valoracion(media)} <span className="text-[15px] font-semibold text-suave">de nota media</span>
            </span>
          </div>
        </Casilla>
        <Casilla
          romano="III"
          titulo="Plazas de verdad"
          texto="Ves cuántas quedan antes de apuntarte, sin preguntar por privado."
          className="md:col-span-2"
        >
          <Asientos />
        </Casilla>
        <Casilla
          romano="IV"
          titulo="Te avisamos"
          texto="Antes de cada sesión, tu mesa confirma si viene. Nada de descubrirlo el mismo día."
          className="md:col-span-2"
        >
          <Aviso />
        </Casilla>
        <Casilla
          romano="V"
          titulo="Si alguien falla, la plaza vuelve"
          texto="Una baja de última hora sale como plaza liberada, para que otra persona la aproveche."
          className="md:col-span-2"
        >
          <span className="insignia insignia-aviso animate-latido px-3 py-1.5 text-[15px]">Plaza liberada</span>
        </Casilla>
      </div>
    </section>
  )
}
