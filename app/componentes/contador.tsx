"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

// Inspirado en «Count Up» de React Bits: el número cuenta desde cero la
// primera vez que se ve. El lector de pantalla lee el número final.

export function Contador({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  const numeroRef = useRef<HTMLSpanElement>(null)
  const visto = useInView(numeroRef, { once: true })
  const quieto = useReducedMotion()

  useEffect(() => {
    const numero = numeroRef.current
    if (!numero || !visto) return
    if (quieto) {
      numero.textContent = String(valor)
      return
    }
    const control = animate(0, valor, {
      duration: 1.6,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (actual) => (numero.textContent = String(Math.round(actual))),
    })
    return () => control.stop()
  }, [visto, valor, quieto])

  return (
    <div className="flex flex-col items-center">
      <span className="font-titulos text-[clamp(30px,4vw,42px)] leading-none font-bold text-portada-titulo lining-nums">
        <span ref={numeroRef} aria-hidden="true">
          0
        </span>
        <span className="sr-only">{valor}</span>
      </span>
      <span className="mt-1.5 font-versalitas text-[13px] font-bold tracking-[0.08em] whitespace-nowrap text-portada-oro">{etiqueta}</span>
    </div>
  )
}
