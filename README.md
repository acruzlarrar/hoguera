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

Sigue la dirección visual Y2: modo claro con los remates de manual de rol (marco dorado con esquinas, banderín del sistema, botón con las puntas cortadas y el rombo con la llama), y modo oscuro como opción.

1. **Cabecera:** logo, buscador por juego y zona, «Para directores», «Entrar» y el botón del modo oscuro.
2. **Portada:** oscura en los dos modos, con la imagen oscurecida detrás.
3. **Ficha destacada:** banner 16:9 con el sistema, plazas que quedan, cuándo, dónde, precio, edad y quién dirige.
4. **Por qué una ficha:** los tres pasos.
5. **Esta semana cerca de Sabadell:** las próximas partidas con plaza.
6. **Pie.**

### Modo claro y oscuro

La primera vez sigue el modo del sistema. El botón de la cabecera lo cambia y el navegador recuerda la elección. Un guion al principio de la página aplica el tema antes de mostrarla, para que no se vea un destello del otro (`app/guion-tema.ts`).

### Colores y letras

Todos los colores y las letras están como variables al principio de `app/globals.css`: el modo claro en `:root` y el oscuro en `[data-tema="oscuro"]`. Los componentes solo usan esas variables, así que cambiar la paleta o la letra es tocar ese bloque.

Las letras (Vollkorn, Vollkorn SC y Barlow) se instalan con npm desde [Fontsource](https://fontsource.org) y se sirven desde la propia web, sin pedir nada a Google. Para cambiar una: instala la nueva (`npm install @fontsource/nombre`), cambia sus `import` en `app/layout.tsx` y la variable `--letra-…` de `app/globals.css`.

### Datos de ejemplo

Las partidas salen de `datos/partidas.json`. Las páginas solo las leen con las funciones de `lib/partidas.ts`, así que cuando haya base de datos solo cambia ese archivo.

## Posicionamiento

- Título y descripción en `app/layout.tsx`, con plantilla para las páginas que vengan («Título | Hoguera»).
- Open Graph para que el enlace se vea bien al compartirlo.
- `/sitemap.xml` y `/robots.txt`, generados por `app/sitemap.ts` y `app/robots.ts`.
- HTML semántico: un solo `h1`, secciones con su título, fechas en `<time>`, buscador con `role="search"` y etiquetas en los campos.
- Página estática: Next.js la genera al compilar y Vercel la sirve ya hecha.

## Organización del código

- `app/layout.tsx`: letras, metadatos, cabecera, pie y guion del tema.
- `app/page.tsx`: la home.
- `app/globals.css`: colores, letras y estilos de todos los componentes.
- `app/componentes/`: un archivo por bloque (`cabecera`, `portada`, `ficha`, `tarjeta`, `por-que`, `esta-semana`, `pie`) y las piezas que comparten (`remate`, `plazas`, `imagen-partida`, `boton-tema`).
- `app/not-found.tsx`: aviso para las páginas que aún no existen.
- `app/sitemap.ts`, `app/robots.ts` y `app/icon.svg`.
- `lib/partidas.ts`: tipos y lectura de las partidas.
- `lib/formato.ts`: fechas en hora de España, precio, plazas y valoraciones.
- `lib/sitio.ts`: nombre, dirección y descripción de la web.
- `datos/partidas.json`: partidas de ejemplo.
- `tests/`: pruebas de `lib/`.

## Desplegar en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel, **Add New > Project**, importa el repositorio y pulsa **Deploy**. Detecta Next.js solo; no hace falta cambiar nada.
3. Desde entonces, cada cambio que se sube a `main` se publica solo.
4. Para el dominio: en el proyecto, **Settings > Domains**, añade `hoguerarol.com` y pon en el proveedor del dominio los registros DNS que indica Vercel.
