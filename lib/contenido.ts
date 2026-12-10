// Los textos de la home. Los usan los componentes y la versión en Markdown
// para agentes (lib/markdown.ts), así que si se cambian aquí cambian en los
// dos sitios a la vez.

/** Presentación del producto: qué es, para quién y qué problema resuelve */
export const PRESENTACION = {
  antetitulo: "Qué es Hoguera",
  titulo: "Todas las mesas de rol de tu zona, en un solo sitio",
  problema:
    "Hay directores con plazas libres y tiendas que montan partidas cada semana, pero todo eso vive en grupos de WhatsApp, servidores de Discord e Instagram. Si no estás dentro, no te enteras; y si te enteras, no sabes con quién vas a jugar.",
  solucion:
    "Hoguera reúne las partidas de rol presenciales y los eventos de las tiendas, y le da a cada mesa su ficha: quién la dirige, cuándo y dónde se juega, cuánto cuesta y cuántas plazas quedan de verdad.",
  perfiles: [
    {
      id: "jugadores",
      titulo: "Para quien quiere jugar",
      texto:
        "Quieres empezar a jugar a rol, o probar un juego nuevo, y no conoces a nadie de esa comunidad. Buscas cerca de casa, ves con quién vas a jugar y te apuntas.",
    },
    {
      id: "directores",
      titulo: "Para quien dirige",
      texto:
        "Diriges partidas y quieres llenar tu mesa sin perseguir a nadie por privado, y saber con antelación quién viene a cada sesión.",
    },
    {
      id: "tiendas",
      titulo: "Para las tiendas",
      texto:
        "Organizas partidas y eventos en tu local y quieres que lleguen a quien todavía no te sigue en Instagram ni está en tu grupo de WhatsApp.",
    },
  ],
} as const

/** Características: lo que hace la plataforma, paso a paso */
export const PASOS = [
  {
    romano: "I",
    titulo: "Busca por juego, zona y fecha",
    texto: "Todas las mesas de las tiendas y de los directores, en un sitio y sin entrar en ningún grupo.",
  },
  {
    romano: "II",
    titulo: "Mira quién dirige",
    texto: "Cuántas partidas lleva y qué nota le han puesto quienes ya han jugado en su mesa.",
  },
  {
    romano: "III",
    titulo: "Plazas de verdad",
    texto: "Ves cuántas quedan antes de apuntarte, sin preguntar por privado.",
  },
  {
    romano: "IV",
    titulo: "Te avisamos",
    texto: "Antes de cada sesión, tu mesa confirma si viene. Nada de descubrirlo el mismo día.",
  },
  {
    romano: "V",
    titulo: "Si alguien falla, la plaza vuelve",
    texto: "Una baja de última hora sale como plaza liberada, para que otra persona la aproveche.",
  },
] as const

/** Beneficios: lo que gana quien juega */
export const BENEFICIOS = [
  {
    cifra: "1",
    unidad: "sitio",
    titulo: "Dejas de buscar en diez",
    texto: "Tiendas, clubes y directores publican en el mismo lugar. No hace falta seguir a nadie ni entrar en grupos para enterarte.",
  },
  {
    cifra: "0",
    unidad: "sorpresas",
    titulo: "Sabes con quién te sientas",
    texto: "Antes de apuntarte ves quién dirige, su experiencia y su nota. Lo que más frena a quien empieza deja de ser un salto al vacío.",
  },
  {
    cifra: "48",
    unidad: "horas",
    titulo: "Cancelar no es un drama",
    texto: "Hasta 48 horas antes cancelas sin más. Después también, y tu plaza le llega a otra persona en vez de quedar vacía.",
  },
  {
    cifra: "0",
    unidad: "euros",
    titulo: "Gratis para jugar",
    texto: "Buscar y apuntarte no cuesta nada. Si una partida tiene precio, lo pone la tienda o quien dirige, y lo ves en la ficha.",
  },
] as const

/** Lo que gana quien organiza */
export const ORGANIZADORES = [
  {
    id: "directores",
    titulo: "Si diriges partidas",
    puntos: [
      "Las plazas y la lista de inscritos se llevan solas.",
      "Antes de cada sesión, tu mesa confirma si viene.",
      "Si hay que mover la fecha, propones huecos y la mesa elige.",
    ],
    enlace: { href: "/directores", texto: "Publicar mi mesa" },
  },
  {
    id: "tiendas",
    titulo: "Si tienes una tienda",
    puntos: [
      "Una página para tu tienda, con su calendario.",
      "Un enlace de cada partida para tu Instagram y tu WhatsApp.",
      "Asigna las mesas a los directores que juegan en tu sala.",
    ],
    enlace: { href: "/contacto", texto: "Dar de alta mi tienda" },
  },
] as const

/** Las dudas de quien nunca ha jugado (el usuario tipo de la Fase 03) */
export const PREGUNTAS = [
  {
    pregunta: "¿Tengo que saberme las reglas?",
    respuesta:
      "No. En las partidas aptas para principiantes, quien dirige explica las reglas al empezar y muchas veces deja personajes hechos. Solo tienes que venir con ganas.",
  },
  {
    pregunta: "¿Voy a jugar con gente que no conozco?",
    respuesta:
      "Casi siempre, y es lo normal. Por eso cada ficha enseña quién dirige, cuántas partidas lleva y qué nota le han puesto quienes ya han jugado en su mesa, antes de que te apuntes.",
  },
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta:
      "La mayoría de partidas son gratis. Si una tiene precio, lo verás en la ficha, y se paga en la tienda o a quien dirige: Hoguera no cobra nada.",
  },
  {
    pregunta: "¿Qué tengo que llevar?",
    respuesta:
      "La ficha lo dice. Lo habitual es no llevar nada: quien dirige o la tienda ponen los dados, las hojas de personaje y los lápices.",
  },
  {
    pregunta: "¿Y si al final no puedo ir?",
    respuesta:
      "Cancela la plaza. Hasta 48 horas antes vuelve a quedar libre sin más; después también puedes cancelar, y la plaza se marca como liberada para que otra persona la aproveche a tiempo.",
  },
] as const

/** Llamada final a la acción */
export const LLAMADA = {
  antetitulo: "Tu próxima partida",
  titulo: "La mesa está puesta. Falta tu silla.",
  texto: "Busca una partida cerca de ti y apúntate en un minuto. Si diriges o tienes tienda, publica tu mesa y llega a quien todavía no te conoce.",
} as const
