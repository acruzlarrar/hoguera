import { metadatosDePagina, PaginaTexto } from "../componentes/pagina-texto"
import { paginaDeTexto } from "@/lib/paginas"

const pagina = paginaDeTexto("/sobre-hoguera")!

export const metadata = metadatosDePagina(pagina)

export default function Pagina() {
  return <PaginaTexto pagina={pagina} />
}
