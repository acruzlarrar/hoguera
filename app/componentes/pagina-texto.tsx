import type { Metadata } from "next"
import { Fragment } from "react"

import type { PaginaDeTexto } from "@/lib/paginas"
import { SITIO } from "@/lib/sitio"
import { Esquinas, Separador } from "./adornos"

/** Los metadatos de una página de texto, con su URL canónica */
export function metadatosDePagina(pagina: PaginaDeTexto): Metadata {
  return {
    title: pagina.titulo,
    description: pagina.descripcion,
    alternates: { canonical: pagina.ruta },
    openGraph: { title: `${pagina.titulo} | ${SITIO.nombre}`, description: pagina.descripcion, url: pagina.ruta },
  }
}

/** Convierte el correo de contacto en un enlace dentro de un texto */
function conCorreo(texto: string) {
  const trozos = texto.split(SITIO.correo)
  return trozos.map((trozo, i) => (
    <Fragment key={i}>
      {trozo}
      {i < trozos.length - 1 && <a href={`mailto:${SITIO.correo}`}>{SITIO.correo}</a>}
    </Fragment>
  ))
}

/** Página de texto (Sobre Hoguera, Contacto, Privacidad) con el estilo de la web */
export function PaginaTexto({ pagina }: { pagina: PaginaDeTexto }) {
  return (
    <article className="contenedor py-14 sm:py-20" aria-labelledby="titulo-pagina">
      <div className="mx-auto max-w-[760px]">
        <p className="versalitas text-[15px]">{pagina.antetitulo}</p>
        <h1 id="titulo-pagina" className="mt-1 text-[clamp(34px,5vw,48px)] text-titulo">
          {pagina.titulo}
        </h1>
        <p className="mt-4 text-lg leading-[1.6] text-texto-2">{pagina.descripcion}</p>
        <Separador className="my-8" />
        <div className="marco bg-superficie px-6 pt-8 pb-10 sm:px-10">
          <Esquinas remate />
          {pagina.secciones.map((seccion) => (
            <section key={seccion.titulo} className="[&+&]:mt-9">
              <h2 className="text-[24px] text-titulo">{seccion.titulo}</h2>
              {seccion.parrafos.map((parrafo) => (
                <p key={parrafo} className="mt-3 leading-[1.7] text-texto-2">
                  {conCorreo(parrafo)}
                </p>
              ))}
              {seccion.lista && (
                <ul className="mt-3 flex flex-col gap-2.5">
                  {seccion.lista.map((punto) => (
                    <li key={punto} className="flex items-baseline gap-3 leading-[1.6] text-texto-2">
                      <span className="size-2 flex-none translate-y-[-2px] rotate-45 bg-oro" aria-hidden="true" />
                      <span>{conCorreo(punto)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
