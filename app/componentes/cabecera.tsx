import Link from "next/link"

import { SITIO } from "@/lib/sitio"
import { BotonTema } from "./boton-tema"

export function Cabecera() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera-dentro">
        <Link href="/" className="logo">
          {SITIO.nombre}
        </Link>
        {/* La página de resultados aún no existe: de momento lleva a la lista de la home */}
        <form className="buscador" role="search" action="/" method="get">
          <label className="solo-lectores" htmlFor="que">
            Qué quieres jugar
          </label>
          <input id="que" name="que" className="campo campo-que" placeholder="Partida de rol, Magic..." />
          <label className="solo-lectores" htmlFor="donde">
            Dónde
          </label>
          <input id="donde" name="donde" className="campo campo-donde" placeholder={SITIO.ciudad} />
          <button type="submit" className="cta">
            Buscar
          </button>
        </form>
        <nav className="cabecera-enlaces" aria-label="Cuenta">
          <Link href="/directores" className="enlace-plano">
            Para directores
          </Link>
          <Link href="/entrar" className="boton-borde">
            Entrar
          </Link>
          <BotonTema />
        </nav>
      </div>
    </header>
  )
}
