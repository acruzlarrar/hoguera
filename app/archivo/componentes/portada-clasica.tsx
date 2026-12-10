import type { ReactNode } from "react"
import Link from "next/link"

import { Remate } from "@/app/componentes/adornos"

/** La portada oscura con el título y, debajo, el buscador. */
export function PortadaClasica({ children }: { children: ReactNode }) {
  return (
    <section className="portada" aria-labelledby="titulo-portada">
      <div className="relative mx-auto max-w-[980px] px-[var(--margen)] pt-10 pb-[110px] text-center sm:pt-14 sm:pb-[150px]">
        <p className="font-versalitas text-[15px] font-bold tracking-[0.08em] text-portada-oro sm:text-[19px]">
          Partidas de rol y eventos de tienda
        </p>
        <h1 id="titulo-portada" className="mt-3 text-[clamp(38px,6.5vw,60px)] leading-[1.04] text-portada-titulo">
          Encuentra mesa, <em className="block font-medium text-portada-cursiva">siéntate a jugar</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-[clamp(17px,2vw,19px)] leading-[1.55] text-portada-texto">
          Cada partida tiene su ficha: quién la dirige, cuándo, dónde y cuántas plazas quedan de verdad.
        </p>
        <Remate className="mt-6" />
        {children}
        <p className="mt-6 text-portada-texto">
          ¿Diriges partidas?{" "}
          <Link href="/directores" className="font-bold text-portada-oro hover:text-portada-titulo">
            Publica tu mesa
          </Link>
        </p>
      </div>
    </section>
  )
}
