import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"

import { Esquinas, Separador } from "../../componentes/adornos"
import { BotonCompartir } from "../../componentes/boton-compartir"
import { CartaPartida } from "../../componentes/carta-partida"
import { ImagenPartida } from "../../componentes/imagen-partida"
import { Inicial } from "../../componentes/inicial"
import { Plazas } from "../../componentes/plazas"
import { filtrar, SIN_FILTROS } from "@/lib/filtros"
import { duracion, edad, fechaLarga, plazasLibres, precio, valoracion } from "@/lib/formato"
import { libres, todasLasPartidas, type Partida } from "@/lib/partidas"
import { SITIO } from "@/lib/sitio"

// La ficha de una partida (pantalla 03 del mockup). Se genera al compilar una
// página por partida; las que no existen dan el 404 de siempre.

export const dynamicParams = false

export function generateStaticParams() {
  return todasLasPartidas().map((p) => ({ slug: p.slug }))
}

type Parametros = { params: Promise<{ slug: string }> }

function buscar(slug: string): Partida | undefined {
  return todasLasPartidas().find((p) => p.slug === slug)
}

/** Una frase que resume la partida, para la ficha y para los buscadores */
function resumen(p: Partida): string {
  const principiantes = p.principiantes ? ", apta para principiantes" : ""
  return `${p.formato} de ${p.juego.nombre} en ${p.lugar.nombre} (${p.lugar.ciudad})${principiantes}. Dirige ${p.director.nombre}, con ${p.director.partidas} partidas dirigidas y una nota de ${valoracion(p.director.valoracion)} en ${p.director.resenas} reseñas.`
}

export async function generateMetadata({ params }: Parametros): Promise<Metadata> {
  const partida = buscar((await params).slug)
  if (!partida) return {}
  const ruta = `/partidas/${partida.slug}`
  const descripcion = `${fechaLarga(partida.inicio, partida.fin)}. ${resumen(partida)} ${plazasLibres(libres(partida), partida.plazas)}.`
  return {
    title: `${partida.titulo}, partida de ${partida.juego.nombre} en ${partida.lugar.ciudad}`,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: { title: `${partida.titulo} | ${SITIO.nombre}`, description: descripcion, url: ruta },
  }
}

export default async function FichaDePartida({ params }: Parametros) {
  const partida = buscar((await params).slug)
  if (!partida) notFound()

  const { director } = partida
  const quedanLibres = libres(partida)
  const otras = filtrar(todasLasPartidas(), SIN_FILTROS, null)
    .filter((p) => p.slug !== partida.slug)
    .slice(0, 3)

  return (
    <div className="contenedor py-8 sm:py-12">
      <Link href="/#partidas" className="inline-flex items-center gap-1 font-semibold">
        <ChevronLeft className="size-4" aria-hidden="true" />
        Volver a las partidas
      </Link>

      <article className="mt-5" aria-labelledby="titulo-partida">
        <header>
          <p className="versalitas text-[15px]">
            {partida.formato}. {partida.juego.nombre}
          </p>
          <h1 id="titulo-partida" className="mt-1 text-[clamp(32px,5vw,48px)] text-titulo">
            {partida.titulo}
          </h1>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Etiquetas">
            <li className="insignia">{partida.juego.sigla}</li>
            {partida.principiantes && <li className="insignia">Apta para principiantes</li>}
            {partida.plazaLiberada && <li className="insignia insignia-aviso">Plaza liberada</li>}
          </ul>
        </header>

        <div className="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,1fr)]">
          <div className="flex min-w-0 flex-col gap-8">
            <ImagenPartida partida={partida} className="aspect-[16/7] rounded-[10px] border-[1.5px]" />

            <section aria-labelledby="titulo-sobre">
              <h2 id="titulo-sobre" className="text-[26px] text-titulo">
                Sobre la partida
              </h2>
              <p className="mt-2 text-[17px] leading-[1.65] text-texto-2">{resumen(partida)}</p>
            </section>

            <section aria-labelledby="titulo-condiciones">
              <h2 id="titulo-condiciones" className="text-[26px] text-titulo">
                Condiciones
              </h2>
              <dl className="mt-3 grid grid-cols-[120px_1fr] gap-y-2.5 border-t border-linea pt-3 text-[16.5px]">
                <dt className="font-bold text-oro">Duración</dt>
                <dd>{duracion(partida.inicio, partida.fin)}</dd>
                <dt className="font-bold text-oro">Edad</dt>
                <dd>{edad(partida.edadMinima)}</dd>
                <dt className="font-bold text-oro">Precio</dt>
                <dd>
                  {precio(partida.precio)}
                  {partida.precio > 0 && ". Se paga en la tienda o a quien dirige, no en la web."}
                </dd>
                <dt className="font-bold text-oro">Plazas</dt>
                <dd>{plazasLibres(quedanLibres, partida.plazas)}</dd>
              </dl>
            </section>

            <section aria-labelledby="titulo-dirige" className="rounded-lg border border-linea bg-caja p-5">
              <h2 id="titulo-dirige" className="versalitas text-[15px]">
                Quién dirige
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <Inicial nombre={director.nombre} />
                <div>
                  <p className="text-[18px] font-bold">{director.nombre}</p>
                  <p className="text-[15px] text-suave">
                    {director.partidas} partidas dirigidas, {valoracion(director.valoracion)} de media en{" "}
                    {director.resenas} reseñas
                  </p>
                </div>
              </div>
              {director.cita && (
                <p className="mt-3 font-titulos leading-[1.45] text-texto-2 italic">«{director.cita}»</p>
              )}
            </section>
          </div>

          <aside className="marco bg-superficie p-6 lg:sticky lg:top-24" aria-labelledby="titulo-reserva">
            <Esquinas />
            <h2 id="titulo-reserva" className="versalitas text-[15px]">
              Próxima sesión
            </h2>
            <p className="mt-1 font-titulos text-[21px] leading-tight font-bold">
              <time dateTime={partida.inicio}>{fechaLarga(partida.inicio, partida.fin)}</time>
            </p>
            <Separador />
            <p className="versalitas text-[13px]">Lugar</p>
            <p className="font-semibold">{partida.lugar.nombre}</p>
            <p className="text-suave">{partida.lugar.ciudad}</p>
            <Separador />
            <p className="versalitas text-[13px]">Plazas</p>
            <div className="mt-1 flex items-center gap-3">
              <Plazas total={partida.plazas} ocupadas={partida.ocupadas} />
              <span className="font-semibold text-texto-2">{plazasLibres(quedanLibres, partida.plazas)}</span>
            </div>
            <a href="#reservar" className="cta mt-6 w-full">
              Reservar plaza
            </a>
            <div className="mt-4 flex justify-center">
              <BotonCompartir ruta={`/partidas/${partida.slug}`} titulo={partida.titulo} />
            </div>
          </aside>
        </div>

        <section id="reservar" className="mt-10 scroll-mt-24 rounded-lg border-[1.5px] border-dashed border-marco bg-panel p-6" aria-labelledby="titulo-reservar">
          <h2 id="titulo-reservar" className="text-[24px] text-titulo">
            Cómo reservar
          </h2>
          <p className="mt-2 max-w-[70ch] leading-[1.65] text-texto-2">
            La reserva desde la web llegará con las cuentas de usuario: Hoguera está en desarrollo y esta partida es de
            ejemplo. Si quieres que te avisemos cuando abra, o diriges una mesa y quieres publicarla, escribe a{" "}
            <a href={`mailto:${SITIO.correo}`}>{SITIO.correo}</a>.
          </p>
        </section>
      </article>

      {otras.length > 0 && (
        <section className="mt-14" aria-labelledby="titulo-otras">
          <h2 id="titulo-otras" className="text-[clamp(24px,3vw,30px)] text-titulo">
            Más mesas con plaza
          </h2>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otras.map((p) => (
              <li key={p.slug}>
                <CartaPartida partida={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
