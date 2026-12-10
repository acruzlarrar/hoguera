"use client"

import type { ReactNode } from "react"
import { Tooltip } from "radix-ui"

// Adaptado del Tooltip de shadcn/ui. Solo para añadir detalle con el ratón:
// lo que dice tiene que estar ya en la página de otra forma, porque en el
// móvil no se ve y el lector de pantalla no llega a él.

export function Pista({ texto, children }: { texto: string; children: ReactNode }) {
  return (
    <Tooltip.Provider delayDuration={250}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            sideOffset={6}
            className="z-50 max-w-[240px] animate-aparecer rounded-md border border-marco bg-texto px-2.5 py-1.5 text-[13px] font-semibold text-fondo shadow-[0_8px_20px_var(--sombra)]"
          >
            {texto}
            <Tooltip.Arrow className="fill-texto" width={10} height={5} />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}
