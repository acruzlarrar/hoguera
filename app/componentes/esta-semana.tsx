import type { Partida } from "@/lib/partidas"
import { SITIO } from "@/lib/sitio"
import { Tarjeta } from "./tarjeta"

export function EstaSemana({ partidas }: { partidas: Partida[] }) {
  if (partidas.length === 0) return null
  return (
    <section id="esta-semana" className="contenedor semana" aria-labelledby="titulo-semana">
      <div className="marco">
        <h2 id="titulo-semana">Esta semana cerca de {SITIO.ciudad}</h2>
        <ul className="semana-lista">
          {partidas.map((p) => (
            <li key={p.slug}>
              <Tarjeta partida={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
