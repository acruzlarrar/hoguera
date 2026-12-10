import { clases } from "@/lib/clases"
import { inicial } from "@/lib/formato"

/** Círculo con la inicial de quien dirige, mientras no haya fotos. */
export function Inicial({ nombre, pequena }: { nombre: string; pequena?: boolean }) {
  return (
    <span
      className={clases(
        "flex flex-none items-center justify-center rounded-full border-[1.5px] border-oro bg-imagen font-titulos font-bold text-inicial",
        pequena ? "size-7 text-[13px]" : "size-11 text-xl",
      )}
      aria-hidden="true"
    >
      {inicial(nombre)}
    </span>
  )
}
