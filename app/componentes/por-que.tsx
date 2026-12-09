const PASOS = ["Busca por juego, zona y fecha.", "Mira quién dirige.", "Reserva, y te avisamos antes de cada sesión."]
const ROMANOS = ["I", "II", "III"]

export function PorQue() {
  return (
    <aside className="por-que" aria-labelledby="titulo-por-que">
      <h2 id="titulo-por-que">Por qué una ficha</h2>
      <p>
        Lo que más frena a quien busca mesa es no saber con quién va a jugar. La ficha lo enseña antes de
        apuntarte.
      </p>
      <ol>
        {PASOS.map((paso, i) => (
          <li key={paso}>
            <span className="romano" aria-hidden="true">
              {ROMANOS[i]}
            </span>
            <span>{paso}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}
