# Hoguera

Web donde tiendas y directores de juego publican partidas de rol y eventos de cartas, y los jugadores encuentran mesa, ven quién la dirige y reservan plaza. Proyecto final del ciclo de Desarrollo de Aplicaciones Web.

Se publicará en <https://hoguerarol.com>.

Lo que se ha ido haciendo, y por qué, está en [MEMORIA.md](MEMORIA.md).

## Puesta en marcha

Requisitos: Node 20.9 o superior.

1. Instala las dependencias: `npm install`.
2. Arranca la aplicación con `npm run dev` y abre <http://localhost:3000>.

De momento no hace falta ninguna variable de entorno.

En Windows, lanza `npm test` con la unidad en mayúscula (`D:\Alfonso\hoguera`). Si la terminal está en `d:`, Vitest falla sin pasar ninguna prueba.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compila la versión de producción, igual que Vercel |
| `npm test` | Pruebas automáticas |
| `npm run lint` | Revisa el código con ESLint |
| `npm run typecheck` | Comprueba los tipos de TypeScript |

## La home

Sigue la dirección visual Y2: modo claro con los remates de manual de rol (marco dorado con esquinas, banderín del sistema, botón con las puntas cortadas y el rombo con la llama), y modo oscuro como opción. Lleva componentes animados inspirados en [React Bits](https://reactbits.dev), hechos con `motion`.

1. **Cabecera:** fija arriba, con el logo, «Buscar partidas», «Para directores», «Entrar» y el botón del modo oscuro.
2. **Portada:** oscura en los dos modos. De fondo, una ilustración del grupo de aventureros llegando a la hoguera (`public/imagenes/portada.jpg`, generada con Midjourney), con brasas que suben. El título aparece por palabras. Debajo, el buscador en un panel de cristal (qué quieres jugar, dónde y cuándo) y los filtros rápidos (aptas para principiantes, gratis, plaza liberada). Abajo, la escena de la hoguera, con cifras que cuentan desde cero a los lados.
3. **Ficha destacada:** con un borde de luz que gira. Al lado, un mazo con las próximas mesas que se baraja solo.
4. **Explora por juego:** una portadilla por sistema con sus mesas con plaza. Al pulsarla, filtra la lista.
5. **Así funciona:** cinco pasos en una cuadrícula tipo bento, con luz que sigue al ratón.
6. **Mesas con plaza cerca de Sabadell:** la lista filtrada, con las partidas como cartas de juego de cartas (plazas libres sobre el total abajo a la derecha) que se inclinan con el ratón. Con orden, filtros que se quitan uno a uno y un aviso con lo más cercano si no hay resultados.
7. **¿Primera vez?:** las dudas de quien empieza, en un acordeón.
8. **Publica tu mesa donde la buscan:** qué gana un director y qué gana una tienda.
9. **Pie.**

Las secciones aparecen al bajar. En móvil, los enlaces de la cabecera van en un menú lateral. En las cartas, al pasar por el nombre de quien dirige sale su mini ficha, y «Compartir» copia el enlace de la partida. Todas las animaciones se paran si el sistema pide reducir el movimiento.

### El buscador

Todo filtra al momento, sin recargar. Los filtros se guardan en la dirección de la página, así que una búsqueda se puede compartir: por ejemplo, `/?juego=D%26D&donde=Sabadell&cuando=finde&gratis=si`. Las reglas están en `lib/filtros.ts` y se prueban en `tests/filtros.test.ts`.

### Modo claro y oscuro

La primera vez sigue el modo del sistema. El botón de la cabecera lo cambia y el navegador recuerda la elección. Un guion al principio de la página aplica el tema antes de mostrarla, para que no se vea un destello del otro (`app/guion-tema.ts`).

### Colores y letras

Todos los colores y las letras están como variables al principio de `app/globals.css`: el modo claro en `:root` y el oscuro en `[data-tema="oscuro"]`. Los componentes solo usan esas variables, así que cambiar la paleta o la letra es tocar ese bloque.

Los estilos se escriben con [Tailwind CSS](https://tailwindcss.com) 4. Se le ha quitado su paleta: solo conoce los colores y las letras de Hoguera, con el mismo nombre que la variable (`bg-fondo`, `text-oro`, `border-marco`, `font-titulos`...). Un color nuevo se añade en dos sitios de `globals.css`: su valor en `:root` y en `[data-tema="oscuro"]`, y su línea en `@theme inline`. La variante `dark:` sigue al botón del tema.

Las piezas que dan la identidad (`cta`, `marco` con sus `esquina`, `banderin`, `insignia`, `versalitas`, `boton-borde`, `campo`) son clases propias en `@layer components`. Las esquinas de los marcos se ponen con `<Esquinas />` (`app/componentes/adornos.tsx`); con `<Esquinas remate />` llevan además el adorno del centro del borde de abajo.

### Componentes de shadcn/ui

Se pueden traer de [ui.shadcn.com](https://ui.shadcn.com). Se copian en `app/componentes/ui/`, con nombre en castellano, y se cambian sus colores por los de Hoguera. Usan `radix-ui`, ya instalado, y la función `clases()` de `lib/clases.ts`, que es su `cn()`. Los que hay:

| Archivo | Viene de | Dónde se usa |
| --- | --- | --- |
| `ui/selector.tsx` | Select | Buscador de la portada y orden de la lista |
| `ui/ficha-flotante.tsx` | Hover Card | Quién dirige, en las tarjetas |
| `ui/panel-lateral.tsx` | Sheet | Menú en móvil |
| `ui/acordeon.tsx` | Accordion | ¿Primera vez? |
| `ui/pista.tsx` | Tooltip | Plazas y nota de quien dirige |
| `ui/avisos.tsx` | Sonner | Aviso al copiar un enlace (`toast()` desde cualquier componente) |

Las animaciones están en el bloque `@theme` de `globals.css` y se apagan si el sistema pide reducir el movimiento.

Las letras (Vollkorn, Vollkorn SC y Barlow) se instalan con npm desde [Fontsource](https://fontsource.org) y se sirven desde la propia web, sin pedir nada a Google. Para cambiar una: instala la nueva (`npm install @fontsource/nombre`), cambia sus `import` en `app/layout.tsx` y la variable `--letra-…` de `app/globals.css`.

### Datos de ejemplo

Las partidas salen de `datos/partidas.json`. Las páginas solo las leen con las funciones de `lib/partidas.ts`, así que cuando haya base de datos solo cambia ese archivo.

### Home anterior, archivada

En <http://localhost:3000/archivo> sigue la home anterior, sin animaciones, para poder compararla. Usa los mismos datos, buscador y lista que la actual. No se indexa y no está en el mapa del sitio. Todo lo suyo está en `app/archivo/`; para quitarla se borra esa carpeta y la opción `tarjetas` de `app/componentes/resultados.tsx` (con su `tarjeta.tsx`).

## Posicionamiento

- Título y descripción en `app/layout.tsx`, con plantilla para las páginas que vengan («Título | Hoguera»).
- Open Graph para que el enlace se vea bien al compartirlo.
- `/sitemap.xml` y `/robots.txt`, generados por `app/sitemap.ts` y `app/robots.ts`.
- HTML semántico: un solo `h1`, secciones con su título, fechas en `<time>`, buscador con `role="search"` y etiquetas en los campos.
- Página estática: Next.js la genera al compilar y Vercel la sirve ya hecha.

## Organización del código

- `app/layout.tsx`: letras, metadatos, cabecera, pie y guion del tema.
- `app/page.tsx`: la home.
- `app/archivo/`: la home anterior, archivada, con sus componentes propios (portada, buscador y «Por qué una ficha»).
- `app/globals.css`: colores, letras y estilos de todos los componentes.
- `app/componentes/`: un archivo por bloque (`cabecera`, `menu-movil`, `portada`, `buscador`, `ficha`, `mazo`, `juegos`, `bento`, `resultados`, `primera-vez`, `organizadores`, `pie`) y las piezas que comparten (`adornos`, `carta-partida`, `tarjeta`, `director`, `plazas`, `inicial`, `imagen-partida`, `boton-tema`, `boton-compartir`, `boton-filtro`).
- Efectos animados: `brasas` (fondo de la portada), `revelar` (texto por palabras y secciones que aparecen), `contador` (cifras que cuentan) y `efectos` (luz que sigue al ratón, chispas al pulsar y borde que gira).
- `app/componentes/ui/`: componentes adaptados de shadcn/ui.
- `app/componentes/usar-filtros.ts`: lee y cambia los filtros de la dirección.
- `app/not-found.tsx`: aviso para las páginas que aún no existen.
- `app/sitemap.ts`, `app/robots.ts` y `app/icon.svg`.
- `lib/partidas.ts`: lectura de las partidas. Las páginas solo leen datos desde aquí.
- `lib/modelo.ts`: tipos de una partida y la regla de plazas libres, sin los datos.
- `lib/filtros.ts`: filtros del buscador, en funciones que se pueden probar sin navegador.
- `lib/clases.ts`: junta clases de Tailwind.
- `lib/formato.ts`: fechas en hora de España, precio, plazas y valoraciones.
- `lib/sitio.ts`: nombre, dirección y descripción de la web.
- `datos/partidas.json`: partidas de ejemplo.
- `tests/`: pruebas de `lib/`.

## Desplegar en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, **Add New > Project**, importa el repositorio y pulsa **Deploy**. Detecta Next.js solo; no hace falta cambiar nada.
3. Desde entonces, cada cambio que se sube a `main` se publica solo.
4. Para el dominio: en el proyecto, **Settings > Domains**, añade `hoguerarol.com` y pon en el proveedor del dominio los registros DNS que indica Vercel.
