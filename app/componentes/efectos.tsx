"use client"

import { useRef, useState, type PointerEvent, type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

import { clases } from "@/lib/clases"

// Efectos inspirados en React Bits: «Spotlight Card», «Click Spark» y
// «Star Border». Todos se apagan con «reducir movimiento».

/** Luz que sigue al ratón dentro del bloque. */
export function Foco({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  function mover(evento: PointerEvent<HTMLDivElement>) {
    const caja = ref.current?.getBoundingClientRect()
    if (!caja) return
    ref.current!.style.setProperty("--foco-x", `${evento.clientX - caja.left}px`)
    ref.current!.style.setProperty("--foco-y", `${evento.clientY - caja.top}px`)
  }
  return (
    <div ref={ref} onPointerMove={mover} className={clases("group/foco relative overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/foco:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--foco-x, 50%) var(--foco-y, 50%), color-mix(in srgb, var(--marco) 28%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  )
}

type Chispa = { id: number; x: number; y: number }

/** Al pulsar, saltan chispas desde el punto donde se ha hecho clic. */
export function Chispas({ children, className }: { children: ReactNode; className?: string }) {
  const quieto = useReducedMotion()
  const [chispas, setChispas] = useState<Chispa[]>([])
  return (
    <div
      className={clases("relative", className)}
      onClick={(evento) => {
        if (quieto) return
        const caja = evento.currentTarget.getBoundingClientRect()
        const nueva = { id: evento.timeStamp, x: evento.clientX - caja.left, y: evento.clientY - caja.top }
        setChispas((actuales) => [...actuales, nueva])
        setTimeout(() => setChispas((actuales) => actuales.filter((c) => c.id !== nueva.id)), 700)
      }}
    >
      {children}
      {chispas.map((c) =>
        Array.from({ length: 9 }, (_, i) => {
          const angulo = (i / 9) * Math.PI * 2
          return (
            <motion.span
              key={`${c.id}-${i}`}
              className="pointer-events-none absolute z-10 h-[2px] w-2.5 rounded-full bg-llama"
              style={{ left: c.x, top: c.y, rotate: `${(angulo * 180) / Math.PI}deg` }}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: Math.cos(angulo) * 38, y: Math.sin(angulo) * 38, opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              aria-hidden="true"
            />
          )
        }),
      )}
    </div>
  )
}

/**
 * Un borde de luz que da vueltas alrededor del bloque. Gira una capa entera
 * (transform), que lo hace la tarjeta gráfica, en vez de recalcular el
 * degradado en cada fotograma. La capa va recortada en su propio contenedor
 * para que lo de dentro (como el remate del marco) pueda asomar.
 */
export function BordeVivo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clases("relative rounded-[13px] p-[2px]", className)}>
      <div className="absolute inset-0 overflow-hidden rounded-[13px]" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 animate-giro"
          style={{
            background:
              "conic-gradient(transparent 0deg, var(--marco) 60deg, var(--llama) 90deg, var(--marco) 120deg, transparent 180deg, transparent 360deg)",
          }}
        />
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}
