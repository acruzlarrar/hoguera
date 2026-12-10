import type { ReactNode } from "react"
import { getImageProps } from "next/image"

import ilustracion from "@/public/imagenes/portada.jpg"
import ilustracionMovil from "@/public/imagenes/portada-movil.jpg"

import { Remate } from "@/app/componentes/adornos"
import { clases } from "@/lib/clases"
import { Brasas } from "./brasas"
import { Contador } from "./contador"
import { TextoRevelado } from "./texto-revelado"

export type Cifra = { valor: number; etiqueta: string }

/**
 * La ilustración de la portada, con una versión para cada tamaño de pantalla
 * (art direction): en el móvil solo se ve el centro del dibujo, así que se
 * descarga una franja vertical; en tableta y escritorio, el dibujo entero.
 * Cada fuente dice a qué ancho se ve de verdad («sizes») para que el navegador
 * pida el archivo justo. Es decorativa: no lleva texto alternativo.
 */
function Ilustracion() {
  const comun = { alt: "", fill: true, quality: 75 } as const
  const { props: ancha } = getImageProps({ ...comun, src: ilustracion, sizes: "1920px" })
  const { props: movil } = getImageProps({
    ...comun,
    src: ilustracionMovil,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  })
  return (
    <picture>
      {/* Escritorio: la imagen cubre la portada (unos 2,2 veces su alto de ancho) */}
      <source media="(min-width: 1024px)" srcSet={ancha.srcSet} sizes="(min-width: 1921px) 100vw, 1920px" />
      {/* Tableta: 780 px de alto, unos 1610 de ancho */}
      <source media="(min-width: 640px)" srcSet={ancha.srcSet} sizes="1610px" />
      {/* <img> a mano porque va dentro de <picture>; las fuentes las genera getImageProps */}
      <img {...movil} alt="" className="object-cover object-center lg:object-[50%_0%]" />
    </picture>
  )
}

/**
 * La portada, oscura en los dos modos. Al fondo, el grupo de aventureros
 * llegando a la hoguera; encima, las brasas que suben. El título y el buscador
 * van arriba, sobre el cielo, y abajo queda una franja libre para que se vea
 * la escena, con las cifras a los lados.
 */
export function Portada({ cifras, children }: { cifras: Cifra[]; children: ReactNode }) {
  return (
    <section className="portada portada-ilustrada overflow-hidden" aria-labelledby="titulo-portada">
      {/* El grupo y la hoguera están abajo en el centro del dibujo y tienen que
          caer en la franja libre del pie.
          En pantallas anchas la imagen cubre toda la portada, un poco más alta
          que ella y anclada arriba.
          En las estrechas la portada es muy alta: si la imagen la cubriera
          entera se ampliaría tanto que el grupo no cabría. Ahí va anclada abajo,
          con una altura fija en la que se ve el grupo entero, y por arriba se
          funde con el fondo oscuro. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[640px] [mask-image:linear-gradient(to_bottom,transparent,black_32%)] sm:h-[780px] lg:top-0 lg:bottom-auto lg:h-[108%] lg:[mask-image:none]">
        <Ilustracion />
      </div>
      {/* Resplandor que respira sobre la hoguera del dibujo */}
      <div
        className="pointer-events-none absolute bottom-[4%] left-1/2 size-[46vmax] -translate-x-1/2 animate-deriva rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--llama)_20%,transparent),transparent_60%)] blur-2xl"
        aria-hidden="true"
      />
      <Brasas className="pointer-events-none absolute inset-0 size-full" />

      <div className="relative mx-auto max-w-[1120px] px-[var(--margen)] pt-12 pb-[96px] text-center sm:pt-16 sm:pb-[110px]">
        <p className="font-versalitas text-[15px] font-bold tracking-[0.08em] text-portada-oro sm:text-[19px]">
          <TextoRevelado texto="Partidas de rol y eventos de tienda" />
        </p>
        <h1 id="titulo-portada" className="mt-3 text-[clamp(40px,7vw,68px)] leading-[1.02] text-portada-titulo">
          <TextoRevelado texto="Encuentra mesa," retraso={0.15} />
          <em className="mt-1 block pb-1 font-medium text-portada-cursiva">
            <TextoRevelado texto="siéntate a jugar" retraso={0.35} />
          </em>
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-[clamp(17px,2vw,19px)] leading-[1.55] text-portada-texto">
          Cada partida tiene su ficha: quién la dirige, cuándo, dónde y cuántas plazas quedan de verdad.
        </p>
        <Remate className="mt-6" />
        <div className="mx-auto max-w-[940px]">{children}</div>

        {/* Franja de la escena. En pantallas anchas, las cifras a los lados y
            el hueco del centro para el grupo y la hoguera. En las estrechas
            caen sobre las nubes claras del dibujo: van sobre un panel oscuro
            translúcido, como el buscador. */}
        <ul className="mx-auto mt-8 grid max-w-[720px] grid-cols-2 gap-6 rounded-2xl border border-portada-oro/25 bg-portada/60 px-4 py-5 backdrop-blur-sm [text-shadow:0_2px_12px_var(--portada-fundido)] sm:grid-cols-4 lg:mt-0 lg:h-[330px] lg:max-w-none lg:grid-cols-[1fr_1fr_minmax(400px,1.7fr)_1fr_1fr] lg:items-end lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:pb-4 lg:backdrop-blur-none">
          {cifras.map((c, i) => (
            <li key={c.etiqueta} className={clases(i === 2 && "lg:col-start-4")}>
              <Contador valor={c.valor} etiqueta={c.etiqueta} />
            </li>
          ))}
        </ul>
        {/* En pantallas estrechas, el hueco de la escena va debajo de las cifras */}
        <div className="h-[200px] sm:h-[260px] lg:hidden" aria-hidden="true" />
      </div>
    </section>
  )
}
