"use client"

import { Share2 } from "lucide-react"
import { toast } from "sonner"

/**
 * En el móvil abre el menú de compartir del sistema. En el ordenador copia el
 * enlace y lo avisa, que es lo que hace falta para pegarlo en WhatsApp o
 * Instagram, como ya hacen las tiendas.
 */
export function BotonCompartir({ ruta, titulo }: { ruta: string; titulo: string }) {
  async function compartir() {
    const enlace = new URL(ruta, location.origin).href
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: titulo, url: enlace })
      } catch {
        // Cerrar el menú sin elegir nada también llega aquí: no hay que avisar
      }
      return
    }
    try {
      await navigator.clipboard.writeText(enlace)
      toast.success("Enlace copiado", { description: "Pégalo en WhatsApp, Instagram o donde quieras." })
    } catch {
      toast.error("No se ha podido copiar el enlace", { description: enlace })
    }
  }

  return (
    <button
      type="button"
      onClick={compartir}
      className="inline-flex items-center gap-1.5 font-bold text-texto underline underline-offset-3 hover:text-oro"
    >
      <Share2 className="size-4" aria-hidden="true" />
      Compartir
    </button>
  )
}
