import Link from "next/link"

export const metadata = { title: "Página no encontrada" }

export default function NoEncontrada() {
  return (
    <section className="aviso">
      <p className="versalitas">Mesa vacía</p>
      <h1>Esta página aún no está montada</h1>
      <p>Hoguera está en construcción. De momento puedes ver las partidas de esta semana en la portada.</p>
      <Link href="/" className="cta">
        Volver a la portada
      </Link>
    </section>
  )
}
