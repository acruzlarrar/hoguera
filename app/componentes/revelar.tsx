import type { ReactNode } from "react"

import { clases } from "@/lib/clases"

/**
 * Un bloque que aparece al entrar en pantalla (inspirado en «Scroll Reveal» de
 * React Bits). Es una animación CSS ligada al desplazamiento («.aparecer» en
 * globals.css): no necesita JavaScript, y en los navegadores que no la
 * entienden el bloque simplemente se ve desde el principio.
 */
export function Aparecer({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clases("aparecer", className)}>{children}</div>
}
