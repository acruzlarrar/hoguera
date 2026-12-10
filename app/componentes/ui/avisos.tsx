"use client"

import { Toaster } from "sonner"

// El Toaster de Sonner, que es el que usa shadcn/ui, con el aspecto de
// Hoguera. Los avisos se lanzan con toast() desde cualquier componente.

export function Avisos() {
  return (
    <Toaster
      position="bottom-center"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "marco flex w-[min(360px,calc(100vw-32px))] items-start gap-3 bg-superficie px-4 py-3 text-texto shadow-[0_18px_44px_var(--sombra)]",
          title: "font-bold",
          description: "text-[14px] text-suave",
          icon: "mt-0.5 text-oro",
        },
      }}
    />
  )
}
