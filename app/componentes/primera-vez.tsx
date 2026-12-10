import { Dado, Esquinas } from "./adornos"
import { BotonFiltro } from "./boton-filtro"
import { Acordeon } from "./ui/acordeon"

// Las dudas de quien nunca ha jugado (el usuario tipo de la Fase 03). Las
// respuestas siguen las reglas del proyecto: cancelar gratis hasta 48 horas
// antes y el cobro, si lo hay, fuera de la web.
const PREGUNTAS = [
  {
    pregunta: "¿Tengo que saberme las reglas?",
    respuesta:
      "No. En las partidas aptas para principiantes, quien dirige explica las reglas al empezar y muchas veces deja personajes hechos. Solo tienes que venir con ganas.",
  },
  {
    pregunta: "¿Voy a jugar con gente que no conozco?",
    respuesta:
      "Casi siempre, y es lo normal. Por eso cada ficha enseña quién dirige, cuántas partidas lleva y qué nota le han puesto quienes ya han jugado en su mesa, antes de que te apuntes.",
  },
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "La mayoría de partidas son gratis. Si una tiene precio, lo verás en la ficha, y se paga en la tienda o a quien dirige: Hoguera no cobra nada.",
  },
  {
    pregunta: "¿Qué tengo que llevar?",
    respuesta:
      "La ficha lo dice. Lo habitual es no llevar nada: quien dirige o la tienda ponen los dados, las hojas de personaje y los lápices.",
  },
  {
    pregunta: "¿Y si al final no puedo ir?",
    respuesta:
      "Cancela la plaza. Hasta 48 horas antes vuelve a quedar libre sin más; después también puedes cancelar, y la plaza se marca como liberada para que otra persona la aproveche a tiempo.",
  },
]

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
