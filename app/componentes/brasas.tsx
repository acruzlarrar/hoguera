"use client"

import { useEffect, useRef } from "react"

// Fondo de brasas que suben, como el de una hoguera. Inspirado en el fondo
// «Particles» de React Bits, hecho con un canvas y sin librerías. Toma los
// colores de las variables de globals.css. Se para si no se ve o si el
// sistema pide reducir el movimiento.

type Brasa = { x: number; y: number; radio: number; subida: number; deriva: number; fase: number; color: string }

export function Brasas({ className }: { className?: string }) {
  const lienzoRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const lienzo = lienzoRef.current
    const ctx = lienzo?.getContext("2d")
    if (!lienzo || !ctx) return

    const estilos = getComputedStyle(document.documentElement)
    const colores = ["--llama", "--portada-oro", "--portada-cursiva"].map((v) => estilos.getPropertyValue(v).trim())
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches
    const ratio = Math.min(devicePixelRatio || 1, 2)
    let ancho = 0
    let alto = 0
    let brasas: Brasa[] = []
    let visible = true
    let fotograma = 0

    const nueva = (enCualquierAltura: boolean): Brasa => ({
      x: Math.random() * ancho,
      y: enCualquierAltura ? Math.random() * alto : alto + 8,
      radio: 0.6 + Math.random() * 1.7,
      subida: 0.25 + Math.random() * 0.75,
      deriva: (Math.random() - 0.5) * 0.25,
      fase: Math.random() * Math.PI * 2,
      color: colores[Math.floor(Math.random() * colores.length)],
    })

    function medir() {
      const caja = lienzo!.getBoundingClientRect()
      ancho = caja.width
      alto = caja.height
      lienzo!.width = ancho * ratio
      lienzo!.height = alto * ratio
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0)
      const cuantas = Math.round(Math.min(110, (ancho * alto) / 8000))
      brasas = Array.from({ length: cuantas }, () => nueva(true))
    }

    function pintar(tiempo: number) {
      ctx!.clearRect(0, 0, ancho, alto)
      ctx!.globalCompositeOperation = "lighter"
      for (const b of brasas) {
        if (!quieto) {
          b.y -= b.subida
          b.x += b.deriva + Math.sin(tiempo / 900 + b.fase) * 0.3
          if (b.y < -8) Object.assign(b, nueva(false))
        }
        // Brillan más abajo, cerca del fuego, y se apagan al subir
        const altura = Math.min(1, Math.max(0, (b.y / alto) * 1.3))
        const parpadeo = 0.55 + 0.45 * Math.sin(tiempo / 260 + b.fase * 3)
        ctx!.fillStyle = b.color
        ctx!.globalAlpha = altura * parpadeo * 0.18
        ctx!.beginPath()
        ctx!.arc(b.x, b.y, b.radio * 4, 0, Math.PI * 2)
        ctx!.fill()
        ctx!.globalAlpha = altura * parpadeo
        ctx!.beginPath()
        ctx!.arc(b.x, b.y, b.radio, 0, Math.PI * 2)
        ctx!.fill()
      }
    }

    function bucle(tiempo: number) {
      pintar(tiempo)
      if (visible && !document.hidden) fotograma = requestAnimationFrame(bucle)
    }

    function arrancar() {
      cancelAnimationFrame(fotograma)
      if (quieto) pintar(0)
      else if (visible && !document.hidden) fotograma = requestAnimationFrame(bucle)
    }

    medir()
    arrancar()

    const alCambiarTamano = new ResizeObserver(() => {
      medir()
      if (quieto) pintar(0)
    })
    alCambiarTamano.observe(lienzo)
    const alVerse = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      arrancar()
    })
    alVerse.observe(lienzo)
    document.addEventListener("visibilitychange", arrancar)

    return () => {
      cancelAnimationFrame(fotograma)
      alCambiarTamano.disconnect()
      alVerse.disconnect()
      document.removeEventListener("visibilitychange", arrancar)
    }
  }, [])

  return <canvas ref={lienzoRef} className={className} aria-hidden="true" />
}
