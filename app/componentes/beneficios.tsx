import { BENEFICIOS } from "@/lib/contenido"
import { Separador } from "./adornos"

/** Beneficios: lo que gana quien juega, con una cifra grande que lo resume */
export function Beneficios() {
  return (
    <section className="contenedor pb-16" aria-labelledby="titulo-beneficios">
      <div className="mb-8 text-center">
        <p className="versalitas text-[15px]">Lo que ganas</p>
        <h2 id="titulo-beneficios" className="text-[clamp(26px,3.2vw,34px)] text-titulo">
          Jugar debería ser lo fácil
        </h2>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFICIOS.map((b) => (
          <li key={b.titulo} className="flex flex-col rounded-xl border border-linea bg-superficie p-6">
            <p className="flex items-baseline gap-2">
              <span className="font-titulos text-[44px] leading-none font-bold text-acento lining-nums">{b.cifra}</span>
              <span className="font-versalitas text-[15px] font-bold tracking-[0.06em] text-oro">{b.unidad}</span>
            </p>
            <Separador className="my-3" />
            <h3 className="text-[20px] text-titulo">{b.titulo}</h3>
            <p className="mt-1.5 text-[15px] leading-[1.55] text-suave">{b.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
