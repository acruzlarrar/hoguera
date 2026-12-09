import { EstaSemana } from "./componentes/esta-semana"
import { Ficha } from "./componentes/ficha"
import { PorQue } from "./componentes/por-que"
import { Portada } from "./componentes/portada"
import { partidaDestacada, proximasPartidas } from "@/lib/partidas"

export default function Inicio() {
  const destacada = partidaDestacada()
  return (
    <>
      <Portada />
      <section className="contenedor destacada" aria-label="Partida destacada">
        {destacada && <Ficha partida={destacada} />}
        <PorQue />
      </section>
      <EstaSemana partidas={proximasPartidas()} />
    </>
  )
}
