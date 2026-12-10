import Link from "next/link"

import { SITIO } from "@/lib/sitio"
import { Emblema } from "./adornos"
import { BotonTema } from "./boton-tema"
import { MenuMovil } from "./menu-movil"

const ENLACE = "font-semibold text-texto no-underline whitespace-nowrap hover:text-oro"

/** Fija arriba al bajar, para tener siempre a mano el buscador y la publicación. */
export function Cabecera() {
  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-marco bg-cabecera/95 backdrop-blur-sm">
      <div className="contenedor flex h-16 items-center gap-4">
        <Link href="/" className="logo inline-flex items-center gap-2 text-[23px] sm:text-[27px]">
          <Emblema className="size-7 sm:size-8" />
          {SITIO.nombre}
        </Link>
        <nav aria-label="Principal" className="ml-auto flex items-center gap-3 sm:gap-6">
          <Link href="/#partidas" className={`${ENLACE} hidden md:inline`}>
            Buscar partidas
          </Link>
          <Link href="/#que-es" className={`${ENLACE} hidden lg:inline`}>
            Qué es Hoguera
          </Link>
          <Link href="/directores" className="boton-borde max-sm:hidden">
            Publicar mi mesa
          </Link>
          <BotonTema />
          <MenuMovil />
        </nav>
      </div>
    </header>
  )
}
