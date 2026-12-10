"use client"

import type { ReactNode } from "react"
import { X } from "lucide-react"
import { Dialog } from "radix-ui"

// Adaptado del Sheet de shadcn/ui: un Dialog de Radix que entra por la
// derecha. Atrapa el foco mientras está abierto y se cierra con Escape.

export function PanelLateral({
  titulo,
  disparador,
  children,
}: {
  titulo: string
  disparador: ReactNode
  children: ReactNode
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{disparador}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-fundido bg-portada/60" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-[min(320px,86vw)] animate-panel-entrar flex-col border-l-[1.5px] border-marco bg-cabecera shadow-[-18px_0_44px_var(--sombra)]"
        >
          <div className="flex h-16 items-center justify-between border-b border-linea px-5">
            <Dialog.Title className="font-versalitas text-[19px] font-bold tracking-[0.04em] text-oro">
              {titulo}
            </Dialog.Title>
            <Dialog.Close
              className="inline-flex size-10 items-center justify-center rounded-md border-[1.5px] border-linea text-oro hover:border-oro"
              aria-label="Cerrar"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

/** Para que un enlace del panel lo cierre al pulsarlo. */
export const CerrarPanel = Dialog.Close
