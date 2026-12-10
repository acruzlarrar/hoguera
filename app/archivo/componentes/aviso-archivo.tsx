import Link from "next/link"
import { Archive } from "lucide-react"

/** Franja que deja claro que esta es la home anterior y lleva a la actual. */
export function AvisoArchivo() {
  return (
    <div className="border-b border-linea bg-caja">
      <p className="contenedor flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[14px] text-texto-2">
        <Archive className="size-4 text-oro" aria-hidden="true" />
        <span>
          <b>Versión anterior de la home</b>, archivada.
        </span>
        <Link href="/" className="font-bold">
          Ver la home actual
        </Link>
      </p>
    </div>
  )
}
