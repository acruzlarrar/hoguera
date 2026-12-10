import { Bento } from "./componentes/bento"
import { Buscador } from "./componentes/buscador"
import { BordeVivo } from "./componentes/efectos"
import { Ficha } from "./componentes/ficha"
import { Juegos } from "./componentes/juegos"
import { Mazo } from "./componentes/mazo"
import { Organizadores } from "./componentes/organizadores"
import { Portada } from "./componentes/portada"
import { PrimeraVez } from "./componentes/primera-vez"
import { Resultados } from "./componentes/resultados"
import { Aparecer } from "./componentes/revelar"
import { ciudades, filtrar, resumenJuegos, SIN_FILTROS } from "@/lib/filtros"
import { partidaDestacada, todasLasPartidas } from "@/lib/partidas"

export default function Inicio() {
  const partidas = todasLasPartidas()
  const destacada = partidaDestacada()
  const juegos = resumenJuegos(partidas)
  const lugares = ciudades(partidas)
  const conPlaza = filtrar(partidas, SIN_FILTROS, null)
  const directores = [...new Map(conPlaza.map((p) => [p.director.nombre, p.director])).values()]

  return (
    <>
      <Portada
        cifras={[
          { valor: conPlaza.length, etiqueta: "Mesas con plaza" },
          { valor: juegos.length, etiqueta: "Juegos" },
          { valor: lugares.length, etiqueta: "Ciudades" },
          { valor: directores.length, etiqueta: "Directores" },
        ]}
      >
        <Buscador juegos={juegos} ciudades={lugares} />
      </Portada>

      <section
        className="contenedor relative -mt-[70px] flex flex-wrap items-start gap-x-10 gap-y-8 pb-12 sm:-mt-[100px]"
        aria-label="Partida destacada"
      >
        {destacada && (
          <BordeVivo className="min-w-0 flex-[999_1_620px]">
            <Ficha partida={destacada} />
          </BordeVivo>
        )}
        <Mazo partidas={conPlaza.filter((p) => p !== destacada)} />
      </section>

      <Aparecer>
        <Juegos juegos={juegos} />
      </Aparecer>
      <Aparecer>
        <Bento directores={directores} />
      </Aparecer>
      <Resultados partidas={partidas} juegos={juegos} />
      <Aparecer>
        <PrimeraVez />
      </Aparecer>
      <Aparecer>
        <Organizadores />
      </Aparecer>
    </>
  )
}
