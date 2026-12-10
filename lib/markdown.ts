// Versión en Markdown de las páginas, para agentes de IA. Se sirve en la misma
// dirección que el HTML cuando la petición lleva «Accept: text/markdown»
// (negociación de contenido; ver next.config.ts y app/md/). También genera el
// llms.txt (https://llmstxt.org).

import { BENEFICIOS, LLAMADA, ORGANIZADORES, PASOS, PREGUNTAS, PRESENTACION } from "./contenido"
import { filtrar, OPCIONES_CUANDO, resumenJuegos, SIN_FILTROS, ciudades } from "./filtros"
import { edad, fechaLarga, plazasLibres, precio, valoracion } from "./formato"
import { libres, type Partida } from "./modelo"
import { PAGINAS_DE_TEXTO, type PaginaDeTexto } from "./paginas"
import { SITIO } from "./sitio"

/** Dirección absoluta dentro de la web */
export const enlace = (ruta: string) => new URL(ruta, `${SITIO.url}/`).href

const lista = (elementos: readonly string[]) => elementos.map((e) => `- ${e}`).join("\n")

function fichaDePartida(p: Partida): string {
  const { director } = p
  return [
    `### ${p.titulo}`,
    "",
    lista([
      `Juego: ${p.juego.nombre}`,
      `Formato: ${p.formato}`,
      `Cuándo: ${fechaLarga(p.inicio, p.fin)} (hora de España)`,
      `Dónde: ${p.lugar.nombre}, ${p.lugar.ciudad}`,
      `Plazas: ${plazasLibres(libres(p), p.plazas)}${p.plazaLiberada ? " (plaza liberada hace poco)" : ""}`,
      `Precio: ${precio(p.precio)}`,
      `Edad: ${edad(p.edadMinima)}`,
      `Apta para principiantes: ${p.principiantes ? "sí" : "no"}`,
      `Quién dirige: ${director.nombre}, ${director.partidas} partidas dirigidas, nota ${valoracion(director.valoracion)} de 5 en ${director.resenas} reseñas`,
    ]),
  ].join("\n")
}

/** Las secciones de enlaces del pie, comunes a todas las páginas */
function masInformacion(): string {
  return [
    "## Más información",
    "",
    lista([
      `[Inicio](${enlace("/")})`,
      ...PAGINAS_DE_TEXTO.map((p) => `[${p.titulo}](${enlace(p.ruta)})`),
      `[Guía para agentes (llms.txt)](${enlace("/llms.txt")})`,
      `[Mapa del sitio](${enlace("/sitemap.xml")})`,
    ]),
  ].join("\n")
}

/** La home en Markdown: lo mismo que la página, con todas las mesas con plaza */
export function markdownDeInicio(partidas: Partida[]): string {
  const conPlaza = filtrar(partidas, SIN_FILTROS, null)
  return [
    `# ${SITIO.nombre}: partidas de rol cerca de ti`,
    "",
    "> Encuentra mesa, siéntate a jugar. Cada partida tiene su ficha: quién la dirige, cuándo, dónde y cuántas plazas quedan de verdad.",
    "",
    `## ${PRESENTACION.titulo}`,
    "",
    PRESENTACION.problema,
    "",
    PRESENTACION.solucion,
    "",
    lista(PRESENTACION.perfiles.map((p) => `**${p.titulo}.** ${p.texto}`)),
    "",
    "## Cómo funciona",
    "",
    PASOS.map((p, i) => `${i + 1}. **${p.titulo}.** ${p.texto}`).join("\n"),
    "",
    `## Mesas con plaza (${conPlaza.length})`,
    "",
    "Partidas de ejemplo: Hoguera está en desarrollo y todavía no se puede reservar desde la web.",
    "",
    conPlaza.map(fichaDePartida).join("\n\n"),
    "",
    "## Lo que ganas",
    "",
    lista(BENEFICIOS.map((b) => `**${b.titulo}.** ${b.texto}`)),
    "",
    "## Preguntas de quien empieza",
    "",
    PREGUNTAS.map((p) => `### ${p.pregunta}\n\n${p.respuesta}`).join("\n\n"),
    "",
    "## Para quien organiza",
    "",
    ORGANIZADORES.map((o) => `### ${o.titulo}\n\n${lista(o.puntos)}`).join("\n\n"),
    "",
    `## ${LLAMADA.titulo}`,
    "",
    LLAMADA.texto,
    "",
    masInformacion(),
    "",
  ].join("\n")
}

/** Una página de texto (Sobre Hoguera, Contacto, Privacidad) en Markdown */
export function markdownDePagina(pagina: PaginaDeTexto): string {
  return [
    `# ${pagina.titulo}`,
    "",
    `> ${pagina.descripcion}`,
    "",
    pagina.secciones
      .map((s) => [`## ${s.titulo}`, "", s.parrafos.join("\n\n"), s.lista ? `\n${lista(s.lista)}` : ""].join("\n"))
      .join("\n\n"),
    "",
    masInformacion(),
    "",
  ].join("\n")
}

/** Cuerpo de las respuestas 404 para agentes */
export function markdownNoEncontrada(ruta: string | null): string {
  const donde = ruta ? `\`${ruta}\`` : "esta dirección"
  return [
    "# Página no encontrada",
    "",
    `No hay ninguna página en ${donde}. Puede que la dirección esté mal escrita o que la página todavía no exista: ${SITIO.nombre} está en desarrollo y algunas secciones aún no están montadas.`,
    "",
    "Puedes seguir desde aquí:",
    "",
    lista([
      `[Inicio, con todas las partidas con plaza](${enlace("/")})`,
      `[Guía para agentes (llms.txt)](${enlace("/llms.txt")})`,
      `[Mapa del sitio](${enlace("/sitemap.xml")})`,
    ]),
    "",
  ].join("\n")
}

/** El llms.txt: qué es Hoguera, cuándo usarla y cómo, y sus páginas */
export function llmsTxt(partidas: Partida[]): string {
  const juegos = resumenJuegos(partidas).map((j) => j.nombre)
  const lugares = ciudades(partidas)
  const cuando = OPCIONES_CUANDO.map((o) => `\`${o.valor}\` (${o.texto.toLowerCase()})`).join(", ")
  return [
    `# ${SITIO.nombre}`,
    "",
    `> Web para encontrar partidas de rol presenciales y eventos de tiendas en España. Cada partida tiene su ficha: juego, día y hora, lugar, precio, plazas libres y quién la dirige, con su experiencia y su nota.`,
    "",
    `${SITIO.nombre} está en desarrollo: se puede buscar y filtrar, pero todavía no reservar desde la web, y las partidas publicadas son de ejemplo. Ahora mismo hay mesas de ${juegos.join(", ")} en ${lugares.join(", ")}.`,
    "",
    "**Cuándo usar Hoguera (when to use):**",
    "",
    lista([
      "Alguien quiere jugar una partida de rol presencial cerca de Sabadell o Barcelona y no tiene grupo.",
      "Alguien quiere empezar a jugar a rol o probar un juego nuevo y busca partidas aptas para principiantes.",
      "Hay que saber quién dirige una mesa, cuántas plazas quedan, cuánto cuesta o qué edad mínima pide antes de apuntarse.",
      "Un director de juego o una tienda busca dónde publicar sus partidas para llegar a gente nueva.",
    ]),
    "",
    "**Cuándo no usarla:** para partidas solo en línea, para inscribirse en torneos oficiales de juegos de cartas (se hace en la aplicación de cada editorial) o para comprar juegos.",
    "",
    "**Cómo usarla:**",
    "",
    lista([
      `Pide cualquier página con la cabecera \`Accept: text/markdown\` y recibirás esta misma información en Markdown. La portada (${enlace("/")}) incluye todas las mesas con plaza, con su ficha completa.`,
      `Para enlazar una búsqueda, añade filtros a la dirección de la portada: \`juego\` (sigla del juego, por ejemplo \`D%26D\`), \`donde\` (ciudad), \`cuando\` (${cuando}), \`principiantes=si\`, \`gratis=si\`, \`liberada=si\` y \`orden=plazas\`. Por ejemplo: ${enlace("/?donde=Sabadell&cuando=finde&principiantes=si")}`,
      `Para contactar, el correo es ${SITIO.correo}.`,
    ]),
    "",
    "## Páginas",
    "",
    lista([
      `[Inicio](${enlace("/")}): buscador y todas las mesas con plaza, con quién dirige cada una.`,
      ...PAGINAS_DE_TEXTO.map((p) => `[${p.titulo}](${enlace(p.ruta)}): ${p.descripcion}`),
    ]),
    "",
    "## Optional",
    "",
    lista([`[Mapa del sitio](${enlace("/sitemap.xml")}): todas las páginas públicas.`]),
    "",
  ].join("\n")
}

/** Respuesta HTTP con Markdown, con las cabeceras que piden los agentes */
export function respuestaMarkdown(cuerpo: string, { estado = 200, canonica }: { estado?: number; canonica?: string } = {}) {
  const cabeceras: Record<string, string> = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
  }
  if (canonica) cabeceras.Link = `<${enlace(canonica)}>; rel="canonical"`
  return new Response(cuerpo, { status: estado, headers: cabeceras })
}
