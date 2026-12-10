"use client"

import type { ReactNode } from "react"
import { HoverCard } from "radix-ui"

import { Esquinas } from "../adornos"

// Adaptado del HoverCard de shadcn/ui: se abre al pasar el ratón o al llegar
// con el tabulador. Como el Tooltip, es un extra para quien ve la pantalla.

export function FichaFlotante({ disparador, children }: { disparador: ReactNode; children: ReactNode }) {
  return (
    <HoverCard.Root openDelay={200} closeDelay={120}>
      <HoverCard.Trigger asChild>{disparador}</HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Content
          side="top"
          sideOffset={8}
          collisionPadding={12}
          className="marco z-50 w-[300px] animate-aparecer bg-superficie p-5 text-texto shadow-[0_18px_44px_var(--sombra)]"
        >
          <Esquinas />
          {children}
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  )
}
