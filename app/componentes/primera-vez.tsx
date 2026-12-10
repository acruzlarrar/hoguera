import { Dado, Esquinas } from "./adornos"
import { BotonFiltro } from "./boton-filtro"
import { Acordeon } from "./ui/acordeon"
import { PREGUNTAS } from "@/lib/contenido"

export function PrimeraVez() {
  return (
    <section id="primera-vez" className="contenedor scroll-mt-20 pb-16" aria-labelledby="titulo-primera-vez">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="flex flex-col items-start gap-3 lg:pt-4">
          <p className="versalitas text-[15px]">¿Primera vez?</p>
          <h2 id="titulo-primera-vez" className="text-[clamp(26px,3.2vw,34px)] text-titulo">
            Lo que pregunta quien empieza
          </h2>
          <p className="leading-[1.6] text-suave">
            No hace falta haber jugado nunca. Estas son las dudas de casi todo el mundo antes de su primera
            partida.
          </p>
          <BotonFiltro filtros={{ principiantes: true }} className="boton-borde mt-2">
            Ver partidas para principiantes
          </BotonFiltro>
          <Dado className="mt-4 hidden size-24 text-marco lg:block" />
        </div>
        <div className="marco self-start bg-superficie px-5 py-2 sm:px-8">
          <Esquinas remate />
          <Acordeon preguntas={PREGUNTAS} />
        </div>
      </div>
    </section>
  )
}
