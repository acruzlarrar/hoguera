// Contenido de las páginas de texto (Sobre Hoguera, Contacto, Privacidad).
// Está aquí y no en cada página para que la versión HTML y la versión en
// Markdown para agentes salgan del mismo sitio y no se desincronicen.

import { SITIO } from "./sitio"

export type Seccion = {
  titulo: string
  parrafos: string[]
  /** Lista opcional después de los párrafos */
  lista?: string[]
}

export type PaginaDeTexto = {
  ruta: string
  /** Para el título de la pestaña y del documento */
  titulo: string
  /** Antetítulo en versalitas */
  antetitulo: string
  descripcion: string
  secciones: Seccion[]
}

const SOBRE: PaginaDeTexto = {
  ruta: "/sobre-hoguera",
  titulo: "Sobre Hoguera",
  antetitulo: "Quiénes somos",
  descripcion:
    "Hoguera reúne en un solo sitio las partidas de rol y los eventos de las tiendas de España, con la ficha de cada mesa: quién la dirige, cuándo, dónde y cuántas plazas quedan.",
  secciones: [
    {
      titulo: "Qué es Hoguera",
      parrafos: [
        "Hoguera es una web donde las tiendas y los directores de juego publican sus partidas de rol y sus eventos, y donde los jugadores encuentran mesa, ven quién la dirige y reservan plaza. Está pensada sobre todo para el juego presencial en España: partidas en tiendas, clubes y asociaciones cerca de casa.",
        "Cada partida tiene su ficha, con el juego, el día y la hora, el lugar, el precio si lo tiene, la edad mínima, si es apta para principiantes y cuántas plazas quedan de verdad. También enseña quién dirige, cuántas partidas lleva y qué nota le han puesto quienes ya han jugado en su mesa.",
      ],
    },
    {
      titulo: "Por qué existe",
      parrafos: [
        "Hay directores con plazas libres y tiendas que organizan partidas cada semana, pero esa información vive en grupos de WhatsApp, servidores de Discord, Instagram y las redes de cada tienda. Quien no está ya dentro no sabe dónde mirar, y apuntarse cambia en cada caso: un mensaje privado, un formulario, una llamada.",
        "La investigación previa al proyecto, con una tienda, un jugador y un director de juego, confirmó las dos barreras: no saber dónde buscar y no saber con quién vas a jugar. Hoguera junta en una ficha lo que hace falta para decidir y apuntarse en el mismo sitio.",
      ],
    },
    {
      titulo: "Para quién es",
      parrafos: ["Hoguera sirve a tres tipos de persona, con necesidades distintas:"],
      lista: [
        "Quien quiere empezar a jugar a rol, o probar un juego nuevo, y no conoce a nadie de esa comunidad.",
        "Quien dirige partidas y quiere llenar su mesa y saber con antelación quién viene a cada sesión.",
        "Las tiendas que organizan partidas y eventos y quieren llegar a quien todavía no las sigue.",
      ],
    },
    {
      titulo: "Quién está detrás",
      parrafos: [
        `Hoguera es el proyecto final del ciclo de Desarrollo de Aplicaciones Web de ${SITIO.autor}, en Planeta FP L'Hospitalet. Está en desarrollo: de momento se puede buscar y filtrar, y las partidas que se ven son de ejemplo. Las cuentas, la reserva de plaza y el panel para publicar llegarán en las siguientes fases.`,
        `Para cualquier duda o propuesta, escribe a ${SITIO.correo}.`,
      ],
    },
  ],
}

const CONTACTO: PaginaDeTexto = {
  ruta: "/contacto",
  titulo: "Contacto",
  antetitulo: "Hablemos",
  descripcion:
    "Cómo contactar con Hoguera: correo para jugadores, directores de juego y tiendas que quieran publicar sus partidas, avisar de un error o proponer una mejora.",
  secciones: [
    {
      titulo: "Escríbenos",
      parrafos: [
        `La forma de contactar con Hoguera es el correo ${SITIO.correo}. Lo lee directamente la persona que desarrolla el proyecto, así que cuéntanos qué necesitas con el detalle que puedas: desde qué ciudad escribes, a qué juegas o qué tienda llevas.`,
      ],
    },
    {
      titulo: "Para qué puedes escribir",
      parrafos: ["Estas son las consultas más habituales:"],
      lista: [
        "Tiendas, clubes y asociaciones que quieran publicar sus partidas y eventos cuando abra el panel de publicación.",
        "Directores de juego que quieran probar Hoguera con su mesa.",
        "Jugadores que buscan partida en una zona donde todavía no hay ninguna publicada.",
        "Errores en la web, datos que no cuadran o problemas de accesibilidad.",
        "Ideas para mejorar la búsqueda, las fichas o cualquier otra parte.",
      ],
    },
    {
      titulo: "Dónde estamos",
      parrafos: [
        `Hoguera nace en ${SITIO.ciudad} (${SITIO.provincia}, España) y de momento se centra en las partidas presenciales de la zona. No hay oficina abierta al público: todo el contacto es por correo.`,
      ],
    },
  ],
}

const PRIVACIDAD: PaginaDeTexto = {
  ruta: "/privacidad",
  titulo: "Privacidad",
  antetitulo: "Tus datos",
  descripcion:
    "Qué datos trata Hoguera, para qué y durante cuánto tiempo. Ahora mismo la web no pide registro, no usa cookies de seguimiento y no guarda datos personales.",
  secciones: [
    {
      titulo: "Responsable",
      parrafos: [
        `El responsable de Hoguera es ${SITIO.autor}, que la desarrolla como proyecto final de ciclo. Para cualquier consulta sobre privacidad, escribe a ${SITIO.correo}.`,
      ],
    },
    {
      titulo: "Qué datos tratamos ahora",
      parrafos: [
        "En esta fase Hoguera no tiene cuentas de usuario ni formularios, así que no recoge tu nombre, tu correo ni ningún otro dato personal. Lo único que se guarda es lo siguiente:",
      ],
      lista: [
        "Si eliges el modo claro o el oscuro, esa preferencia se guarda en tu propio navegador (almacenamiento local) para recordarla la próxima vez. No sale de tu equipo.",
        "Los filtros del buscador van en la dirección de la página para que puedas compartir una búsqueda. No se guardan en ningún servidor.",
        "La web está alojada en Vercel, que registra datos técnicos de cada visita (como la dirección IP y el navegador) para servir la página y protegerla de abusos.",
        "Vercel Speed Insights mide la velocidad real de la web de forma anónima y sin cookies, para poder mejorarla.",
      ],
    },
    {
      titulo: "Cookies",
      parrafos: [
        "Hoguera no usa cookies de publicidad, de analítica ni de seguimiento, y no carga servicios de terceros que las pongan. Por eso no verás ningún aviso de cookies.",
      ],
    },
    {
      titulo: "Cuando haya cuentas",
      parrafos: [
        "Cuando se pueda crear una cuenta y reservar plaza, Hoguera tratará los datos imprescindibles para ello (nombre público, correo y las partidas en las que te apuntes) y esta página se actualizará antes de pedirte ninguno. Podrás consultar, corregir o borrar tus datos escribiendo al correo de arriba.",
      ],
    },
  ],
}

const DIRECTORES: PaginaDeTexto = {
  ruta: "/directores",
  titulo: "Para directores y tiendas",
  antetitulo: "Publica tu mesa",
  descripcion:
    "Qué ofrece Hoguera a quien dirige partidas de rol y a las tiendas que las organizan: publicar en pocos minutos, plazas que se llevan solas y sesiones confirmadas antes de jugar.",
  secciones: [
    {
      titulo: "Llega a quien todavía no te conoce",
      parrafos: [
        "Hoy la mayoría de mesas se llenan por grupos de WhatsApp, Instagram o el boca a boca, así que solo llegan a quien ya está dentro. En Hoguera tu partida aparece en el buscador para cualquiera que busque por juego, zona y fecha, con una ficha que explica todo lo que hace falta para decidir: día y hora, lugar, precio, edad mínima, si es apta para principiantes y cuántas plazas quedan.",
      ],
    },
    {
      titulo: "Si diriges partidas",
      parrafos: ["Hoguera está pensada para quitarte el trabajo que no es preparar la aventura:"],
      lista: [
        "Publicas la partida con su periodicidad (sesión única, semanal o cada dos semanas) y las plazas.",
        "La lista de inscritos se monta sola, sin apuntar nombres a mano ni contestar mensajes privados.",
        "Antes de cada sesión tu mesa confirma si viene, y ves con días de antelación quién falta.",
        "Si hay que mover la fecha, propones dos o tres huecos y la mesa marca cuál le sirve.",
        "Tu perfil acumula las partidas dirigidas y la nota de quienes han jugado contigo.",
      ],
    },
    {
      titulo: "Si tienes una tienda",
      parrafos: ["Las tiendas tienen su propia cuenta, con lo que necesita un local que organiza:"],
      lista: [
        "Una página de la tienda con su dirección, su horario y el calendario de sus partidas y eventos.",
        "Un enlace de cada partida para compartir en Instagram y en el canal de WhatsApp.",
        "La posibilidad de asignar cada mesa al director que la lleva en tu sala.",
        "Los torneos de cartas se anuncian con su aforo y el enlace a la aplicación de la editorial, donde se gestiona la inscripción.",
      ],
    },
    {
      titulo: "Cómo empezar",
      parrafos: [
        `El panel para publicar está en desarrollo. Si diriges o tienes una tienda y quieres estar entre los primeros en usarlo, escribe a ${SITIO.correo} contando qué juegos diriges u organizas y en qué ciudad. Publicar en Hoguera es gratis.`,
      ],
    },
  ],
}

export const PAGINAS_DE_TEXTO = [SOBRE, CONTACTO, PRIVACIDAD, DIRECTORES] as const

export function paginaDeTexto(ruta: string): PaginaDeTexto | undefined {
  return PAGINAS_DE_TEXTO.find((p) => p.ruta === ruta)
}
