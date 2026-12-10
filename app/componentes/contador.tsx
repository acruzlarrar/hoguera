"use client"

import { useEffect, useRef } from "react"

// Inspirado en «Count Up» de React Bits: el número cuenta desde cero la
// primera vez que se ve. El lector de pantalla lee el número final.

const DURACION = 1600
const suavizar = (t: number) => 1 - (1 - t) ** 3

export function Contador({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  const numeroRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const numero = numeroRef.current
    if (!numero) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      numero.textContent = String(valor)
      return
    }
    let fotograma = 0
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      const inicio = performance.now()
      const paso = (tiempo: number) => {
        const avance = Math.min(1, (tiempo - inicio) / DURACION)
        numero.textContent = String(Math.round(valor * suavizar(avance)))
        if (avance < 1) fotograma = requestAnimationFrame(paso)
      }
      fotograma = requestAnimationFrame(paso)
    })
    observador.observe(numero)
    return () => {
      observador.disconnect()
      cancelAnimationFrame(fotograma)
    }
  }, [valor])

  return (
    <div className="flex flex-col items-center">
      <span className="font-titulos text-[clamp(30px,4vw,42px)] leading-none font-bold text-portada-titulo lining-nums">
        <span ref={numeroRef} aria-hidden="true">
          0
        </span>
        <span className="sr-only">{valor}</span>
      </span>
      <span className="mt-1.5 font-versalitas text-[13px] font-bold tracking-[0.08em] whitespace-nowrap text-portada-oro">
        {etiqueta}
      </span>
    </div>
  )
}
