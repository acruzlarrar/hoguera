import Link from "next/link"

import { SITIO } from "@/lib/sitio"
import { Emblema } from "./adornos"

const COLUMNAS = [
  {
    titulo: "Juega",
    enlaces: [
      { href: "/#partidas", texto: "Buscar partidas" },
      { href: "/#juegos", texto: "Explorar por juego" },
      { href: "/#primera-vez", texto: "Si es tu primera vez" },
    ],
  },
  {
    titulo: "Organiza",
    enlaces: [
      { href: "/directores", texto: "Para directores y tiendas" },
      { href: "/contacto", texto: "Dar de alta mi tienda" },
    ],
  },
  {
    titulo: "Hoguera",
    enlaces: [
      { href: "/sobre-hoguera", texto: "Sobre Hoguera" },
      { href: "/contacto", texto: "Contacto" },
      { href: "/privacidad", texto: "Privacidad" },
    ],
  },
]

export function Pie() {
  return (
    <footer className="border-t-[1.5px] border-marco bg-cabecera">
      <div className="contenedor grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-3">
          <Link href="/" className="logo inline-flex items-center gap-2 text-[24px]">
            <Emblema className="size-7" />
            {SITIO.nombre}
          </Link>
          <p className="max-w-[320px] text-[15px] leading-[1.6] text-suave">
            Partidas de rol y eventos de tienda cerca de ti, con quién las dirige y cuántas plazas quedan.
          </p>
          <a href={`mailto:${SITIO.correo}`} className="text-[15px] font-semibold">
            {SITIO.correo}
          </a>
        </div>
        {COLUMNAS.map((columna) => (
          <nav key={columna.titulo} aria-label={columna.titulo}>
            <h2 className="font-versalitas text-[15px] tracking-[0.06em] text-oro">{columna.titulo}</h2>
            <ul className="mt-3 flex flex-col gap-2 text-[15px]">
              {columna.enlaces.map((enlace) => (
                <li key={enlace.texto}>
                  <Link href={enlace.href} className="text-texto-2 no-underline hover:text-oro hover:underline">
                    {enlace.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-linea">
        <p className="contenedor flex flex-wrap justify-between gap-x-6 gap-y-1 py-5 text-[14px] text-suave">
          <span>
            © {new Date().getFullYear()} {SITIO.autor}. Proyecto final de Desarrollo de Aplicaciones Web.
          </span>
          <span>Hecho en {SITIO.ciudad}.</span>
        </p>
      </div>
    </footer>
  )
}
