import Link from "next/link"

import { Remate } from "./remate"

export function Portada() {
  return (
    <section className="portada" aria-labelledby="titulo-portada">
      <div className="portada-dentro">
        <p className="portada-antetitulo">Partidas de rol y eventos de tienda</p>
        <h1 id="titulo-portada">
          Encuentra mesa, <em>siéntate a jugar</em>
        </h1>
        <p className="portada-texto">
          Cada partida tiene su ficha: quién la dirige, cuándo, dónde y cuántas plazas quedan de verdad.
        </p>
        <Remate />
        <div className="portada-acciones">
          <a href="#esta-semana" className="cta cta-grande">
            Buscar partidas
          </a>
          <Link href="/publicar">Publicar mi mesa →</Link>
        </div>
      </div>
    </section>
  )
}
