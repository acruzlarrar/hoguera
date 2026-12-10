import { clases } from "@/lib/clases"

/** Un cuadrado por plaza, como asientos: llenos los ocupados, vacíos los libres. */
export function Plazas({ total, ocupadas, compactas }: { total: number; ocupadas: number; compactas?: boolean }) {
  return (
    <div className={clases("flex", compactas ? "gap-1" : "gap-[5px]")} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={clases(
            "rounded-[3px] border-2 border-oro",
            compactas ? "size-3.5" : "size-[18px]",
            i < ocupadas && "bg-oro",
          )}
        />
      ))}
    </div>
  )
}
