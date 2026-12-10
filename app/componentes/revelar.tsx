"use client"

import { Fragment, type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

import { clases } from "@/lib/clases"

// Inspirados en «Blur Text» y «Scroll Reveal» de React Bits.

/** Texto que aparece palabra a palabra, desenfocado y subiendo. */
export function TextoRevelado({ texto, retraso = 0, className }: { texto: string; retraso?: number; className?: string }) {
  const quieto = useReducedMotion()
  const palabras = texto.split(" ")
  return (
    <span className={className}>
      {palabras.map((palabra, i) => (
        <Fragment key={`${palabra}-${i}`}>
          <motion.span
            className="inline-block"
            initial={quieto ? false : { opacity: 0, y: "0.35em", filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: retraso + i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {palabra}
          </motion.span>
          {/* El espacio va fuera: dentro de un inline-block se perdería */}
          {i < palabras.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  )
}

/** Un bloque que aparece la primera vez que entra en pantalla. */
export function Aparecer({
  children,
  retraso = 0,
  className,
}: {
  children: ReactNode
  retraso?: number
  className?: string
}) {
  const quieto = useReducedMotion()
  return (
    <motion.div
      className={clases(className)}
      initial={quieto ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay: retraso, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
