/** Un cuadrado por plaza: llenos los ocupados, vacíos los libres. */
export function Plazas({ total, ocupadas }: { total: number; ocupadas: number }) {
  return (
    <div className="plazas" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < ocupadas ? "plaza plaza-ocupada" : "plaza"} />
      ))}
    </div>
  )
}
