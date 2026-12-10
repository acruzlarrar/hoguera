const PASOS = ["Busca por juego, zona y fecha.", "Mira quién dirige.", "Reserva, y te avisamos antes de cada sesión."]
const ROMANOS = ["I", "II", "III"]

export function PorQue() {
  return (
    <aside
      className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5 min-[1060px]:pt-[120px]"
      aria-labelledby="titulo-por-que"
    >
      <h2 id="titulo-por-que" className="text-2xl text-titulo">
        Por qué una ficha
      </h2>
      <p className="leading-[1.55] text-suave">
        Lo que más frena a quien busca mesa es no saber con quién va a jugar. La ficha lo enseña antes de
        apuntarte.
      </p>
      <ol className="flex flex-col gap-3 border-t border-linea pt-3.5">
        {PASOS.map((paso, i) => (
          <li key={paso} className="flex items-baseline gap-3">
            <span className="w-[26px] flex-none font-titulos text-2xl leading-none font-bold text-oro" aria-hidden="true">
              {ROMANOS[i]}
            </span>
            <span>{paso}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}
