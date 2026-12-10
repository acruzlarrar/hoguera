"use client"

import { Check, ChevronDown } from "lucide-react"
import { Select } from "radix-ui"

import { clases } from "@/lib/clases"

// Adaptado del Select de shadcn/ui: mismo Radix por dentro, con los colores,
// el borde y la letra de Hoguera. Se maneja con el teclado como un select.

export type Opcion = { valor: string; texto: string }

export function Selector({
  id,
  valor,
  opciones,
  alCambiar,
  className,
}: {
  /** Para enlazarlo con su <label htmlFor> */
  id: string
  valor: string
  opciones: readonly Opcion[]
  alCambiar: (valor: string) => void
  className?: string
}) {
  return (
    <Select.Root value={valor} onValueChange={alCambiar}>
      <Select.Trigger
        id={id}
        className={clases(
          "campo flex h-12 w-full items-center justify-between gap-2 text-left data-[state=open]:border-oro",
          className,
        )}
      >
        <span className="truncate">
          <Select.Value />
        </span>
        <Select.Icon asChild>
          <ChevronDown className="size-4 flex-none text-oro" aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          className="z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border-[1.5px] border-marco bg-superficie text-texto shadow-[0_18px_40px_var(--sombra)]"
        >
          <Select.Viewport className="p-1">
            {opciones.map((opcion) => (
              <Select.Item
                key={opcion.valor}
                value={opcion.valor}
                className="relative flex cursor-pointer items-center rounded-sm py-2 pr-4 pl-8 text-[15px] outline-none select-none data-highlighted:bg-caja data-[state=checked]:font-bold"
              >
                <Select.ItemIndicator className="absolute left-2 inline-flex">
                  <Check className="size-4 text-oro" aria-hidden="true" />
                </Select.ItemIndicator>
                <Select.ItemText>{opcion.texto}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}
