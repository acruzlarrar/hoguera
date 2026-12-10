import type { Metadata } from "next"

import { Ficha } from "../componentes/ficha"
import { Juegos } from "../componentes/juegos"
import { Organizadores } from "../componentes/organizadores"
import { PrimeraVez } from "../componentes/primera-vez"
import { Resultados } from "../componentes/resultados"
import { ciudades, resumenJuegos } from "@/lib/filtros"
import { partidaDestacada, todasLasPartidas } from "@/lib/partidas"
import { AvisoArchivo } from "./componentes/aviso-archivo"
import { BuscadorClasico } from "./componentes/buscador-clasico"
import { PorQue } from "./componentes/por-que"
import { PortadaClasica } from "./componentes/portada-clasica"

// La home anterior, sin animaciones, guardada para poder compararla. Usa los
// mismos datos, la misma lista y el mismo buscador por dentro que la actual.
// Para quitarla basta con borrar la carpeta app/archivo y la opción
// «tarjetas» de app/componentes/resultados.tsx.

export const metadata: Metadata = {
  title: "Home anterior",
  robots: { index: false, follow: false },
}

export default function HomeArchivada() {
  const partidas = todasLasPartidas()
  const destacada = partidaDestacada()
  const juegos = resumenJuegos(partidas)

  return (
    <>
      <AvisoArchivo />
      <PortadaClasica>
        <BuscadorClasico juegos={juegos} ciudades={ciudades(partidas)} />
      </PortadaClasica>
      <section
        className="contenedor relative -mt-[70px] flex flex-wrap items-start gap-7 pb-12 sm:-mt-[100px]"
        aria-label="Partida destacada"
      >
        {destacada && <Ficha partida={destacada} />}
        <PorQue />
      </section>
      <Juegos juegos={juegos} />
      <Resultados partidas={partidas} juegos={juegos} tarjetas />
      <PrimeraVez />
      <Organizadores />
    </>
  )
}
