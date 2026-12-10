import Link from "next/link"

import { SITIO } from "@/lib/sitio"
import { Emblema } from "./adornos"

export function Pie() {
  return (
    <footer className="border-t-[1.5px] border-marco bg-cabecera">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6 text-[15px] text-suave">
        <Link href="/" className="logo inline-flex items-center gap-2 text-[21px]">
          <Emblema className="size-6" />
          {SITIO.nombre}
        </Link>
        <p>Partidas de rol, juegos de cartas y eventos de tienda.</p>
        <nav aria-label="Pie" className="flex gap-5 font-semibold">
          <Link href="/directores">Para directores</Link>
          <Link href="/publicar">Publicar mi mesa</Link>
        </nav>
        <p>© {new Date().getFullYear()} Alfonso Cruz Larrar</p>
      </div>
    </footer>
  )
}
