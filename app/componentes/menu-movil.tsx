"use client"

import Link from "next/link"
import { Menu } from "lucide-react"

import { CerrarPanel, PanelLateral } from "./ui/panel-lateral"

const ENLACES = [
  { href: "/#partidas", texto: "Buscar partidas" },
  { href: "/#juegos", texto: "Explorar por juego" },
  { href: "/#que-es", texto: "Qué es Hoguera" },
  { href: "/#primera-vez", texto: "Si es tu primera vez" },
  { href: "/sobre-hoguera", texto: "Sobre Hoguera" },
  { href: "/contacto", texto: "Contacto" },
]

/** En el móvil, los enlaces de la cabecera van en un panel lateral. */
export function MenuMovil() {
  return (
    <PanelLateral
      titulo="Menú"
      disparador={
        <button
          type="button"
          aria-label="Abrir el menú"
          className="inline-flex size-10 flex-none items-center justify-center rounded-md border-[1.5px] border-linea text-oro hover:border-oro sm:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      }
    >
      <nav aria-label="Menú" className="flex flex-col p-3">
        {ENLACES.map((enlace) => (
          <CerrarPanel asChild key={enlace.href}>
            <Link
              href={enlace.href}
              className="flex items-center gap-3 rounded-md px-3 py-3 text-[17px] font-semibold text-texto no-underline hover:bg-caja hover:text-texto"
            >
              <span className="size-2 flex-none rotate-45 bg-oro" aria-hidden="true" />
              {enlace.texto}
            </Link>
          </CerrarPanel>
        ))}
      </nav>
      <div className="mt-auto border-t border-linea p-5">
        <CerrarPanel asChild>
          <Link href="/directores" className="cta w-full">
            Publicar mi mesa
          </Link>
        </CerrarPanel>
      </div>
    </PanelLateral>
  )
}
