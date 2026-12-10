import type { CSSProperties } from "react"

import { clases } from "@/lib/clases"

const LLAMA =
  "M16 9.5 C19.6 13.6, 20.3 16.4, 18.9 19.8 C18.2 21.9, 16.9 22.8, 16 22.8 C14.1 22.8, 12.9 21.4, 13.2 19.4 C13.4 17.7, 14.6 17.1, 14.6 14.8 C15.6 15.9, 16 16.8, 16.6 17.4 C17 14.8, 16.7 12, 16 9.5 Z"

/**
 * Una esquina de manual: doble línea dorada con la punta cortada, como el
 * botón principal, y un rombo dentro. Se dibuja la de arriba a la izquierda
 * y el CSS la gira para las otras tres.
 */
function Esquina({ posicion }: { posicion: 1 | 2 | 3 | 4 }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`esquina esquina-${posicion}`} aria-hidden="true">
      {/* Línea de fuera, gruesa, con la punta cortada y un remate en cada extremo */}
      <path d="M1.5 27 V8 L8 1.5 H27" stroke="var(--remate)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 24.5 H3 M24.5 0 V3" stroke="var(--remate)" strokeWidth="1.5" />
      {/* Línea de dentro, fina */}
      <path d="M6 22 V10.5 L10.5 6 H22" stroke="var(--marco)" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Rombo en el hueco de la esquina */}
      <path d="M14 10.6 L17.4 14 L14 17.4 L10.6 14 Z" fill="var(--oro)" />
    </svg>
  )
}

/**
 * Remate para el centro del borde de abajo, inspirado en los marcos de D&D
 * Beyond: la línea del marco sube en un escalón con un rombo y suelta una
 * punta hacia fuera.
 */
function RemateDeBorde() {
  return (
    <svg viewBox="0 0 168 28" fill="none" className="remate-borde" aria-hidden="true">
      {/* Escalón: sale de la línea del marco, sube y vuelve a bajar */}
      <path
        d="M0 14 H40 L50 3.5 H118 L128 14 H168"
        stroke="var(--marco)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M54 8 H114" stroke="var(--remate)" strokeWidth="1.2" />
      {/* Punta hacia fuera */}
      <path d="M70 14 L84 26.5 L98 14" stroke="var(--remate)" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Rombo central sobre la línea */}
      <path d="M84 7 L91 14 L84 21 L77 14 Z" fill="var(--oro)" />
    </svg>
  )
}

/**
 * Las cuatro esquinas de manual. Van dentro de un elemento con la clase
 * «marco». Con «remate», también el adorno del centro del borde de abajo.
 */
export function Esquinas({ remate }: { remate?: boolean }) {
  return (
    <>
      <Esquina posicion={1} />
      <Esquina posicion={2} />
      <Esquina posicion={3} />
      <Esquina posicion={4} />
      {remate && <RemateDeBorde />}
    </>
  )
}

/** El rombo con la llama del icono, para el logo. */
export function Emblema({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 3 L28 16 L16 29 L4 16 Z" fill="none" stroke="var(--oro)" strokeWidth="2" />
      <path d={LLAMA} fill="var(--llama)" />
    </svg>
  )
}

/** Rombo con una llama dentro, entre dos líneas que se desvanecen. */
export function Remate({ className }: { className?: string }) {
  return (
    <div className={clases("mx-auto flex max-w-[560px] items-center gap-3.5", className)} aria-hidden="true">
      <span className="h-[1.5px] grow bg-linear-to-r from-transparent to-portada-oro" />
      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
        <path d="M2 12 L12 12 M32 12 L42 12" stroke="var(--portada-oro)" strokeWidth="1.5" />
        <path d="M22 2 L30 12 L22 22 L14 12 Z" stroke="var(--portada-oro)" strokeWidth="1.5" />
        <path
          d="M22 7 C24.5 10, 25 12, 24 14.5 C23.5 16, 22.6 16.6, 22 16.6 C20.7 16.6, 19.8 15.6, 20 14.2 C20.2 13, 21 12.6, 21 11 C21.7 11.8, 22 12.4, 22.4 12.8 C22.7 11, 22.5 9, 22 7 Z"
          fill="var(--llama)"
        />
      </svg>
      <span className="h-[1.5px] grow bg-linear-to-r from-portada-oro to-transparent" />
    </div>
  )
}

/** Línea fina con un rombo en medio, para separar dentro de una ficha. */
export function Separador({ className }: { className?: string }) {
  return (
    <div className={clases("my-4 flex items-center gap-2.5", className)} aria-hidden="true">
      <span className="h-px grow bg-linea" />
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="var(--oro)" />
      </svg>
      <span className="h-px grow bg-linea" />
    </div>
  )
}

/** Un dado de veinte caras en línea fina. Toma el color del texto. */
export function Dado({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z" />
      <path d="M50 26 L74 66 L26 66 Z" />
      <path d="M50 4 L50 26 M10 27 L50 26 M10 27 L26 66 M90 27 L50 26 M90 27 L74 66 M10 73 L26 66 M90 73 L74 66 M50 96 L26 66 M50 96 L74 66" />
      <text
        x="50"
        y="57"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontFamily="var(--letra-titulos)"
        fontWeight="700"
        fontSize="17"
      >
        20
      </text>
    </svg>
  )
}
