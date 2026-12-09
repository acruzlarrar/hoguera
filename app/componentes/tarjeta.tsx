import Link from "next/link"

import { fechaCorta, quedan } from "@/lib/formato"
import { libres, type Partida } from "@/lib/partidas"
import { ImagenPartida } from "./imagen-partida"

/** Versión corta de la ficha para las listas. */
export function Tarjeta({ partida }: { partida: Partida }) {
  const enlace = `/partidas/${partida.slug}`
  return (
    <article className="tarjeta">
      <ImagenPartida partida={partida}>
        {partida.plazaLiberada && <span className="insignia insignia-aviso">Plaza liberada</span>}
      </ImagenPartida>
      <div className="tarjeta-cuerpo">
        <h3>
          <Link href={enlace}>{partida.titulo}</Link>
        </h3>
        <p className="tarjeta-datos">
          <time dateTime={partida.inicio}>{fechaCorta(partida.inicio)}</time>. Dirige {partida.director.nombre}
        </p>
        <div className="tarjeta-pie">
          <b>{quedan(libres(partida))}</b>
          <Link href={enlace} aria-label={`Ver la ficha de ${partida.titulo}`}>
            Ver ficha
          </Link>
        </div>
      </div>
    </article>
  )
}
