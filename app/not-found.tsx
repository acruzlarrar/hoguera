import Link from "next/link"

import { Dado } from "./componentes/adornos"

export const metadata = { title: "Página no encontrada" }

export default function NoEncontrada() {
  return (
    <section className="mx-auto flex max-w-[640px] flex-col items-center px-[var(--margen)] pt-20 pb-24 text-center">
      <Dado className="size-16 text-oro" />
      <p className="versalitas mt-4">Mesa vacía</p>
      <h1 className="mt-2 text-[clamp(32px,5vw,44px)] text-titulo">Esta página aún no está montada</h1>
      <p className="mt-3.5 mb-6.5 text-lg text-suave">
        Hoguera está en construcción. De momento puedes buscar mesa en la portada.
      </p>
      <Link href="/" className="cta">
        Volver a la portada
      </Link>
    </section>
  )
}
