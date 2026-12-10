import type { ReactNode } from "react"
import Link from "next/link"
import { Store } from "lucide-react"

import { Dado, Esquinas } from "./adornos"

const BLOQUES = [
  {
    id: "directores",
    titulo: "Si diriges partidas",
    emblema: <Dado className="size-9" />,
    puntos: [
      "Las plazas y la lista de inscritos se llevan solas.",
      "Antes de cada sesión, tu mesa confirma si viene.",
      "Si hay que mover la fecha, propones huecos y la mesa elige.",
    ],
    enlace: { href: "/publicar", texto: "Publicar mi mesa" },
  },
  {
    id: "tiendas",
    titulo: "Si tienes una tienda",
    emblema: <Store className="size-8" strokeWidth={1.6} />,
    puntos: [
      "Una página para tu tienda, con su calendario.",
      "Un enlace de cada partida para tu Instagram y tu WhatsApp.",
      "Asigna las mesas a los directores que juegan en tu sala.",
    ],
    enlace: { href: "/entrar", texto: "Dar de alta mi tienda" },
  },
] satisfies { id: string; titulo: string; emblema: ReactNode; puntos: string[]; enlace: { href: string; texto: string } }[]

/** La franja para quien organiza: qué gana publicando aquí. */
export function Organizadores() {
  return (
    <section className="contenedor pb-16" aria-labelledby="titulo-organizadores">
      <div className="mb-8 text-center">
        <p className="versalitas text-[15px]">Para quien organiza</p>
        <h2 id="titulo-organizadores" className="text-[clamp(26px,3.2vw,34px)] text-titulo">
          Publica tu mesa donde la buscan
        </h2>
        <p className="mx-auto mt-2 max-w-[620px] text-suave">
          Sin perseguir a nadie por mensajes privados ni apuntar nombres a mano.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {BLOQUES.map((bloque) => (
          <article
            key={bloque.id}
            className="marco flex flex-col gap-5 bg-superficie p-6 sm:p-8"
            aria-labelledby={`titulo-${bloque.id}`}
          >
            <Esquinas />
            <div className="flex items-center gap-4">
              <span className="grid size-14 flex-none place-items-center rounded-full border-[1.5px] border-marco bg-caja text-oro">
                {bloque.emblema}
              </span>
              <h3 id={`titulo-${bloque.id}`} className="text-[24px] text-titulo">
                {bloque.titulo}
              </h3>
            </div>
            <ul className="flex flex-col gap-2.5">
              {bloque.puntos.map((punto) => (
                <li key={punto} className="flex items-baseline gap-3 text-texto-2">
                  <span className="size-2 flex-none translate-y-[-2px] rotate-45 bg-oro" aria-hidden="true" />
                  {punto}
                </li>
              ))}
            </ul>
            <Link href={bloque.enlace.href} className="boton-borde mt-auto self-start">
              {bloque.enlace.texto}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
