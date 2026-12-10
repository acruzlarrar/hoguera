import datos from "@/datos/partidas.json"
import { libres, type Partida } from "./modelo"

export { libres, type Director, type Partida } from "./modelo"

// Datos de ejemplo hasta que haya base de datos. Las páginas solo usan estas
// funciones, así que cambiar el origen no obliga a tocar los componentes.
const partidas = datos as Partida[]

export function todasLasPartidas(): Partida[] {
  return partidas
}

export function partidaDestacada(lista: Partida[] = partidas): Partida | undefined {
  return lista.find((p) => p.destacada && libres(p) > 0) ?? lista.find((p) => libres(p) > 0)
}
