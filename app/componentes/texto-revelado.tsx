import { Fragment } from "react"

/**
 * Texto que aparece palabra a palabra, subiendo (inspirado en «Blur Text» de
 * React Bits). Es solo CSS: no espera a que cargue JavaScript, así que el
 * título de la portada se pinta en cuanto llega la página. Con «reducir
 * movimiento» sale quieto.
 */
export function TextoRevelado({ texto, retraso = 0 }: { texto: string; retraso?: number }) {
  const palabras = texto.split(" ")
  return palabras.map((palabra, i) => (
    <Fragment key={`${palabra}-${i}`}>
      <span className="inline-block animate-palabra" style={{ animationDelay: `${retraso + i * 0.07}s` }}>
        {palabra}
      </span>
      {/* El espacio va fuera: dentro de un inline-block se perdería */}
      {i < palabras.length - 1 && " "}
    </Fragment>
  ))
}
