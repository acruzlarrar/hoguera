import Link from "next/link"

import { edad, fechaLarga, plazasLibres, precio, quedan, valoracion } from "@/lib/formato"
import { libres, type Partida } from "@/lib/modelo"
import { Esquinas, Separador } from "./adornos"
import { BotonCompartir } from "./boton-compartir"
import { Pista } from "./ui/pista"
import { ImagenPartida } from "./imagen-partida"
import { Inicial } from "./inicial"
import { Plazas } from "./plazas"

/** La ficha completa de una partida, con el marco de esquinas. */
export function Ficha({ partida }: { partida: Partida }) {
  const quedanLibres = libres(partida)
  const { director } = partida
  const enlace = `/partidas/${partida.slug}`

  return (
    <article
      className="marco min-w-0 flex-[999_1_620px] bg-superficie shadow-[0_24px_60px_var(--sombra)]"
      aria-labelledby="titulo-ficha"
    >
      <Esquinas remate />

      {/* Sin overflow-hidden en la ficha, para que el remate de abajo pueda asomar: la imagen se redondea sola */}
      <ImagenPartida partida={partida} className="aspect-video max-h-[250px] w-full rounded-t-[8.5px]">
        {partida.principiantes && (
          <span className="insignia absolute top-[18px] right-5 px-2.5 py-1 text-sm">Apta para principiantes</span>
        )}
      </ImagenPartida>

      <div className="px-[18px] pt-[18px] pb-[22px] sm:px-7 sm:pt-[22px] sm:pb-[26px]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="versalitas text-[15px]">{partida.formato}</p>
            <h2 id="titulo-ficha" className="mt-0.5 text-[clamp(30px,4vw,38px)] leading-[1.05]">
              <Link
                href={enlace}
                className="text-texto no-underline decoration-[1.5px] underline-offset-[5px] hover:text-texto hover:underline"
              >
                {partida.titulo}
              </Link>
            </h2>
          </div>
          <span className="rounded-md border-[1.5px] border-acento-borde px-3 py-[5px] font-bold whitespace-nowrap text-acento">
            {quedan(quedanLibres)} de {partida.plazas}
          </span>
        </div>

        <Separador />

        <div className="flex flex-wrap gap-7">
          <dl className="grid flex-[1_1_260px] grid-cols-[76px_1fr] gap-y-2.5 text-[16.5px] sm:grid-cols-[90px_1fr]">
            <dt className="font-bold text-oro">Cuándo</dt>
            <dd>
              <time dateTime={partida.inicio}>{fechaLarga(partida.inicio, partida.fin)}</time>
            </dd>
            <dt className="font-bold text-oro">Dónde</dt>
            <dd>
              {partida.lugar.nombre}, {partida.lugar.ciudad}
            </dd>
            <dt className="font-bold text-oro">Precio</dt>
            <dd>{precio(partida.precio)}</dd>
            <dt className="font-bold text-oro">Edad</dt>
            <dd>{edad(partida.edadMinima)}</dd>
          </dl>

          <div className="flex flex-[1_1_260px] flex-col gap-2.5 rounded-lg border border-linea bg-caja px-[18px] py-4">
            <p className="versalitas text-[15px]">Quién dirige</p>
            <div className="flex items-center gap-3">
              <Inicial nombre={director.nombre} />
              <div>
                <b className="text-[17px]">{director.nombre}</b>
                <br />
                <span className="text-[15px] text-suave">
                  {director.partidas} partidas, {valoracion(director.valoracion)} en {director.resenas} reseñas
                </span>
              </div>
            </div>
            {director.cita && (
              <p className="font-titulos text-base leading-[1.45] text-texto-2 italic">«{director.cita}»</p>
            )}
          </div>
        </div>

        <div className="mt-[22px] flex flex-wrap items-center gap-4 border-t border-linea pt-[18px]">
          <Pista texto={`${partida.ocupadas} de ${partida.plazas} plazas ocupadas`}>
            <span>
              <Plazas total={partida.plazas} ocupadas={partida.ocupadas} />
            </span>
          </Pista>
          <span className="grow font-semibold text-texto-2">{plazasLibres(quedanLibres, partida.plazas)}</span>
          <BotonCompartir ruta={enlace} titulo={partida.titulo} />
          <Link href={`${enlace}#reservar`} className="cta max-sm:basis-full">
            Reservar plaza
          </Link>
        </div>
      </div>
    </article>
  )
}
