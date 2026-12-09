import Link from "next/link"

import { edad, fechaLarga, inicial, plazasLibres, precio, quedan, valoracion } from "@/lib/formato"
import { libres, type Partida } from "@/lib/partidas"
import { ImagenPartida } from "./imagen-partida"
import { Plazas } from "./plazas"
import { Separador } from "./remate"

/** La ficha completa de una partida, con el marco de esquinas. */
export function Ficha({ partida }: { partida: Partida }) {
  const quedanLibres = libres(partida)
  const { director } = partida
  const enlace = `/partidas/${partida.slug}`

  return (
    <article className="ficha marco" aria-labelledby="titulo-ficha">
      <span className="esquina esquina-1" />
      <span className="esquina esquina-2" />
      <span className="esquina esquina-3" />
      <span className="esquina esquina-4" />

      <ImagenPartida partida={partida}>
        {partida.principiantes && <span className="insignia">Apta para principiantes</span>}
      </ImagenPartida>

      <div className="ficha-cuerpo">
        <div className="ficha-cabeza">
          <div>
            <p className="versalitas">
              {partida.formato}
            </p>
            <h2 id="titulo-ficha">
              <Link href={enlace}>{partida.titulo}</Link>
            </h2>
          </div>
          <span className="quedan">
            {quedan(quedanLibres)} de {partida.plazas}
          </span>
        </div>

        <Separador />

        <div className="ficha-datos">
          <dl className="datos">
            <dt>Cuándo</dt>
            <dd>
              <time dateTime={partida.inicio}>{fechaLarga(partida.inicio, partida.fin)}</time>
            </dd>
            <dt>Dónde</dt>
            <dd>
              {partida.lugar.nombre}, {partida.lugar.ciudad}
            </dd>
            <dt>Precio</dt>
            <dd>{precio(partida.precio)}</dd>
            <dt>Edad</dt>
            <dd>{edad(partida.edadMinima)}</dd>
          </dl>

          <div className="dirige">
            <p className="versalitas">
              Quién dirige
            </p>
            <div className="dirige-persona">
              <span className="inicial" aria-hidden="true">
                {inicial(director.nombre)}
              </span>
              <div>
                <b>{director.nombre}</b>
                <br />
                <span>
                  {director.partidas} partidas, {valoracion(director.valoracion)} en {director.resenas} reseñas
                </span>
              </div>
            </div>
            {director.cita && <p className="cita">«{director.cita}»</p>}
          </div>
        </div>

        <div className="ficha-pie">
          <Plazas total={partida.plazas} ocupadas={partida.ocupadas} />
          <span>{plazasLibres(quedanLibres, partida.plazas)}</span>
          <Link href={`${enlace}#compartir`}>Compartir</Link>
          <Link href={`${enlace}#reservar`} className="cta">
            Reservar plaza
          </Link>
        </div>
      </div>
    </article>
  )
}
