// En Vercel, VERCEL_PROJECT_PRODUCTION_URL es el dominio de producción del
// proyecto (hoguera.vercel.app ahora; hoguerarol.com cuando se conecte). Así
// la URL canónica, el mapa del sitio y los datos estructurados apuntan siempre
// a donde de verdad se sirve la web.
const dominio = process.env.NEXT_PUBLIC_URL_DEL_SITIO
  ? process.env.NEXT_PUBLIC_URL_DEL_SITIO
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://hoguera.vercel.app"

export const SITIO = {
  nombre: "Hoguera",
  url: dominio.replace(/\/$/, ""),
  descripcion:
    "Partidas de rol y eventos de tienda cerca de ti. Cada partida tiene su ficha: quién la dirige, cuándo, dónde y cuántas plazas quedan.",
  ciudad: "Sabadell",
  provincia: "Barcelona",
  correo: "hola@hoguerarol.com",
  autor: "Alfonso Cruz Larrar",
  /** Temas que cubre la web, para los datos estructurados y las palabras clave */
  temas: [
    "partidas de rol",
    "juegos de rol de mesa",
    "buscar partida de rol",
    "directores de juego",
    "tiendas de juegos de rol",
    "eventos de juegos de cartas",
  ],
}
