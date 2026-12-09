import Link from "next/link"

import { SITIO } from "@/lib/sitio"

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie-dentro">
        <Link href="/" className="logo">
          {SITIO.nombre}
        </Link>
        <p>Partidas de rol, juegos de cartas y eventos de tienda.</p>
        <nav aria-label="Pie">
          <Link href="/directores">Para directores</Link>
          <Link href="/publicar">Publicar mi mesa</Link>
        </nav>
        <p>© {new Date().getFullYear()} Alfonso Cruz Larrar</p>
      </div>
    </footer>
  )
}
