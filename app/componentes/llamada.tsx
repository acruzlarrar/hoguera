import Link from "next/link"

import { LLAMADA } from "@/lib/contenido"
import { Remate } from "./adornos"

/** Llamada final a la acción, oscura como la portada, justo antes del pie */
export function Llamada() {
  return (
    <section className="portada" aria-labelledby="titulo-llamada">
      <div className="relative mx-auto max-w-[820px] px-[var(--margen)] py-16 text-center sm:py-20">
        <p className="font-versalitas text-[15px] font-bold tracking-[0.08em] text-portada-oro sm:text-[17px]">
          {LLAMADA.antetitulo}
        </p>
        <h2 id="titulo-llamada" className="mt-2 text-[clamp(30px,4.6vw,46px)] leading-[1.08] text-portada-titulo">
          {LLAMADA.titulo}
        </h2>
        <p className="mx-auto mt-4 max-w-[600px] text-[17px] leading-[1.6] text-portada-texto">{LLAMADA.texto}</p>
        <Remate className="mt-7" />
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Link href="/#partidas" className="cta cta-grande">
            Buscar partidas
          </Link>
          <Link href="/directores" className="font-bold text-portada-oro hover:text-portada-titulo">
            Publicar mi mesa
          </Link>
        </div>
      </div>
    </section>
  )
}
