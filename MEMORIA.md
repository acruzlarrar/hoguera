# Memoria del proyecto

Registro de lo que se ha ido haciendo en Hoguera, con las decisiones y los problemas encontrados. Lo más reciente va al final. Cómo se instala y cómo funciona está en el [README](README.md).

**Cómo mantenerla:** al terminar cada cambio, añade un apartado con qué se ha pedido, qué se ha hecho, por qué y cómo se ha comprobado. Actualiza también «Estado actual». El repositorio es público: aquí no van claves ni contraseñas.

## Estado actual

- Home de la dirección visual Y2 en claro y en oscuro, ya usable: el buscador de la portada, los filtros rápidos y «Explora por juego» filtran la lista de mesas con plaza de la propia home.
- Estilos con Tailwind 4, limitado a las variables de `app/globals.css`.
- Componentes adaptados de shadcn/ui en `app/componentes/ui/`: desplegable, ficha flotante, menú lateral, acordeón, pistas y avisos.
- La home es la versión con componentes animados (brasas, cartas, mazo, bento). La anterior está archivada en `/archivo`, sin indexar.
- Pendiente: pasar Lighthouse a la home nueva, que carga `motion` y anima el título al entrar.
- Pruebas automáticas: 30, todas correctas (`npm test`).
- Código en GitHub: https://github.com/acruzlarrar/hoguera
- Speed Insights de Vercel instalado; empezará a medir cuando la web esté en Vercel.
- Pendiente: conectar con Vercel y apuntar `hoguerarol.com`.
- Pendiente: paleta y letra definitivas, según el resultado de la encuesta.
- Pendiente: las páginas a las que ya llevan los enlaces (`/partidas/[slug]`, `/entrar`, `/directores`, `/publicar`). Mientras tanto muestran el aviso de `app/not-found.tsx`.

## 1. Home inicial

**Pedido:** empezar la home con la dirección visual Y2 para tenerla en GitHub y en Vercel y empezar a posicionar la web. Mismo stack y misma forma de trabajar que en la Mesa de debate IA.

**Hecho:**
- Proyecto en Next.js 16 con TypeScript, ESLint y Vitest, como la Mesa de debate.
- La home por bloques: cabecera con buscador, portada, ficha destacada, «Por qué una ficha», «Esta semana cerca de Sabadell» y pie.
- Modo claro por defecto y oscuro con botón. La primera vez sigue al sistema.
- Paleta y letras en variables, para cambiarlas en un solo sitio tras la encuesta.
- Partidas de ejemplo en `datos/partidas.json`, leídas solo desde `lib/partidas.ts`.
- Metadatos, Open Graph, `sitemap.xml`, `robots.txt` e icono.

**Decisiones:**
- Letras con Fontsource y no con `next/font/google`: se sirven desde la web, no dependen de Google al compilar y cambiar de letra es instalar otro paquete.
- Fechas siempre en hora de España (`Europe/Madrid`): en Vercel el servidor va en UTC y las partidas saldrían una hora antes.
- «Esta semana» muestra las tres próximas partidas con plaza, sin filtrar por fecha. Con datos de ejemplo fijos, al pasar la semana se quedaría vacía.
- Si la partida destacada se llena, se destaca otra con plaza.
- Las imágenes de las partidas son, de momento, un hueco con rayas con el banderín del sistema.
- El buscador aún no filtra: no existe la página de resultados.

**Problemas:**
- La inicial del director no se veía: una regla para el texto gris de la caja también la pintaba a ella. Corregido.
- Con Vitest 4, `npm install` fallaba por un paquete opcional que ya pide Vitest 5. Se usa Vitest 5.

**Comprobado:** 14 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. En Chrome, a 1280, 1024 y 375 px, en claro y en oscuro, sin desplazamiento lateral ni errores en la consola. El botón cambia el tema y la elección se mantiene al recargar.

## 2. Arranque en local y subida a GitHub

**Pedido:** abrir el proyecto en local para verlo, ir actualizando esta memoria con cada cambio y subir el código a GitHub.

**Hecho:**
- `npm install` y `npm run dev`: la web se ve en http://localhost:3000.
- Repositorio git con la rama `main`, subido a https://github.com/acruzlarrar/hoguera.

**Decisiones:**
- Se sube todo menos lo que ya excluye `.gitignore` (`node_modules`, `.next`, `.env`).

**Problemas:**
- `npm test` fallaba con «Cannot read properties of undefined (reading 'config')» y 0 pruebas. Pasaba al lanzarlo desde `d:\Alfonso\hoguera` (unidad en minúscula, como la abre VS Code): Vitest trabaja en `D:` y en Windows carga dos copias de sí mismo. Desde `D:\Alfonso\hoguera` pasan las 14. No es un fallo del código; si vuelve a salir, abrir la terminal en `D:`.

**Comprobado:** 14 pruebas automáticas (desde `D:`), `npm run lint`, `npm run typecheck` y `npm run build` sin errores. La web carga en local. No cambia nada visible, así que no hace falta revisar los tamaños ni los modos.

## 3. Speed Insights de Vercel

**Pedido:** añadir Speed Insights de Vercel.

**Hecho:**
- Instalado `@vercel/speed-insights`.
- Componente `<SpeedInsights />` en `app/layout.tsx`, al final del `body`, para que mida todas las páginas.

**Decisiones:**
- Se usa la versión para Next.js (`@vercel/speed-insights/next`), que sigue los cambios de página sin recargar.
- No hace falta configurar nada en el código. Para que lleguen datos hay que activar Speed Insights en el panel del proyecto en Vercel.

**Problemas:** ninguno.

**Comprobado:** 14 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. La web carga en local con el script incluido. El componente no pinta nada, así que no cambia nada visible.

## 4. Revisión con Lighthouse

**Pedido:** revisar lo que dice PageSpeed Insights de https://hoguera.vercel.app y mejorarlo.

**Hecho:**
- Lighthouse lanzado en local contra la web publicada, en escritorio y en móvil, porque la API de PageSpeed había agotado su cupo diario. Es el mismo motor que usa PageSpeed.
- Notas en los dos: rendimiento 100, accesibilidad 100, prácticas recomendadas 96 y SEO 100. En móvil: primer contenido y mayor contenido a 0,9 s, bloqueo 10 ms y desplazamiento 0,03.
- Enlace «Ver ficha» de las tarjetas: el `aria-label` pasa de «Ver la ficha de …» a «Ver ficha de …». El nombre accesible tiene que empezar por el texto que se ve, para que quien usa la web con la voz pueda decir «Ver ficha».

**Decisiones:**
- Los 404 de la consola, que son lo que baja prácticas recomendadas a 96, no se tocan: Next precarga los enlaces a `/partidas/[slug]`, `/entrar`, `/directores` y `/publicar`, que aún no existen. Desaparecen al hacer esas páginas; quitar la precarga sería un apaño que luego habría que deshacer.
- «JavaScript antiguo» (14 KiB) y «JavaScript sin usar» (29 KiB) salen del código propio de Next y de React, no del proyecto. Los polyfills vienen fijos en `next/dist/build/polyfills/polyfill-module.js` y no se pueden quitar desde la configuración.
- La hoja de estilos que bloquea el pintado (unos 150 ms en móvil, 5 KiB comprimida) se deja enlazada. Se probó `experimental.inlineCss` de Next, que la mete dentro del HTML: Next la repite también en los datos de React y el HTML comprimido pasa de 7 a 20 KiB. Medido con Lighthouse en móvil, tres veces cada versión sobre la compilación de producción en local, el primer contenido sale en unos 860 ms con la opción y en unos 755 ms sin ella. Se descarta.
- Las 8 letras (Barlow 400, 500, 600 y 700; Vollkorn 700, cursiva 400 y 500; Vollkorn SC 700) se usan todas en la home. Quitar alguna cambia el diseño, así que se deja para cuando se elija la letra definitiva.

**Problemas:**
- La API de PageSpeed respondió que se había superado el cupo diario y la página del informe solo se ve con JavaScript. Por eso se usó Lighthouse en local.
- En la primera medición sin `inlineCss` el servidor nuevo no arrancó porque el anterior seguía ocupando el puerto 3001, y se midió otra vez la versión vieja. Se cerró ese proceso y se repitió.

**Comprobado:** 14 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. En local, los tres enlaces llevan «Ver ficha de …». No cambia nada visible.

## 5. Home usable con Tailwind

**Pedido:** que la home empiece a ser usable, se vea bien y tenga identidad de web para encontrar mesa de rol. Instalar Tailwind con la estética que ya hay (opción A) y poder usar componentes de shadcn/ui. Tomar de D&D Beyond el ambiente de web de rol, pero sin pasar a una estética oscura. Las referencias son los documentos de las fases 02, 03 y 04 y la encuesta de estilo.

**Hecho:**
- Tailwind 4 con su cargador para Turbopack (`@tailwindcss/turbopack` en `next.config.ts`).
- Buscador en la portada, como pide la Fase 03 («el buscador como protagonista»): qué quieres jugar, dónde y cuándo, con desplegables de Radix adaptados del Select de shadcn/ui (`app/componentes/ui/selector.tsx`). Debajo, filtros rápidos: aptas para principiantes, gratis y plaza liberada.
- «Explora por juego»: una portadilla por sistema con las mesas con plaza que tiene. Al pulsarla, filtra la lista.
- «Mesas con plaza cerca de Sabadell»: la lista filtrada, con el número de resultados, los filtros puestos (cada uno se quita por separado), el orden por fecha o por plazas libres y un botón para ver más allá de las seis primeras. Si no hay resultados, lo dice, ofrece quitar los filtros y enseña lo más cercano.
- Tarjetas más completas, como las del mockup 02: sistema, formato, fecha, lugar, quién dirige con su nota, asientos libres y precio. Toda la tarjeta lleva a la ficha.
- Franja «Publica tu mesa donde la buscan» para directores y tiendas, con lo que gana cada uno (Fase 03).
- Cabecera fija arriba, con el emblema de la llama junto al nombre. El buscador sale de la cabecera porque ya está en la portada.
- Un d20 en línea fina como motivo: fondo de las imágenes, franja de directores, lista vacía y página no encontrada.
- Once partidas de ejemplo en cuatro ciudades y ocho juegos, para que los filtros tengan con qué trabajar.
- Pruebas de los filtros (`tests/filtros.test.ts`) y del día en hora de España.

**Decisiones:**
- A Tailwind se le quita su paleta y sus letras (`--color-*: initial`). Solo existen las de Hoguera (`bg-fondo`, `text-oro`, `font-titulos`...), apuntando a las mismas variables de siempre. Así sigue siendo imposible poner un color a mano.
- Las piezas de identidad (`cta`, `marco`, `esquina`, `banderin`, `versalitas`...) se quedan como clases propias en `@layer components`; el resto de estilos pasan a clases de Tailwind en cada componente.
- La variante `dark:` sigue al botón del tema (`data-tema="oscuro"`) y no solo al sistema, para que los componentes de shadcn funcionen tal cual.
- Los componentes de shadcn se copian y se adaptan con nombres en castellano (`Selector`, `clases()` en vez de `cn()`), como el resto del proyecto.
- Los filtros viven en la dirección (`?juego=D%26D&cuando=finde`): se pueden compartir, sobreviven a recargar y no hace falta estado compartido entre el buscador, los juegos y la lista. Se leen con `useSyncExternalStore`, así que la página sigue siendo estática.
- La lista filtra en el navegador en cuanto se cambia algo; «Buscar partidas» solo baja hasta los resultados y les pone el foco.
- «Esta semana» va de hoy al domingo y «Este fin de semana» es el sábado y el domingo, calculados en hora de España. En el servidor no se sabe qué día es, así que no se filtra por fecha hasta que carga la página (la primera vista no lleva filtros, de modo que no cambia nada).
- La partida destacada también sale en la lista; si no, al filtrar por D&D la portadilla diría «2 mesas» y la lista enseñaría una.
- Los tipos y la regla de plazas libres pasan a `lib/modelo.ts`, para que los componentes del navegador no carguen el JSON de ejemplo. `lib/partidas.ts` los sigue exportando.
- Desplegables de Radix y no `<select>` nativo: la lista nativa sale con el estilo del sistema, y sobre la portada oscura en Windows desentona. Radix se maneja igual con el teclado.
- Las siglas de las portadillas van en Vollkorn con cifras de línea: Vollkorn SC no tiene esas cifras y «V5» se leía «Vs».

**Problemas:**
- Chrome sin ventana no baja de unos 500 px de ancho, así que las capturas «a 375» de antes salían cortadas. Ahora la página se carga dentro de un iframe de 375 px.
- Al parar el servidor de pruebas se cerraba `npx`, pero Next seguía escuchando en el puerto y la siguiente captura enseñaba la versión vieja. Se cierra el proceso que escucha en el puerto.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores; la home sigue siendo estática. En Chrome, a 1280 y 375 px, en claro y en oscuro. Con `?juego=CoC&cuando=finde` sale el aviso sin resultados y lo más cercano; con `?juego=V5`, el buscador aparece con Vampiro elegido. Queda pendiente pasar Lighthouse otra vez, porque ahora la home carga JavaScript de Radix.

## 6. Más componentes de shadcn/ui en la home

**Pedido:** la home solo usaba un componente de shadcn (el desplegable). Añadir los que aporten algo: ficha flotante de quien dirige, menú lateral en móvil, preguntas para quien empieza, aviso al compartir y pistas en las plazas y la nota.

**Hecho:**
- **Ficha flotante** (HoverCard, `ui/ficha-flotante.tsx` y `director.tsx`): al pasar por el nombre de quien dirige en una tarjeta, o al llegar con el tabulador, sale su mini ficha con partidas, nota, cita y el lugar de esa mesa.
- **Menú lateral** (Sheet, `ui/panel-lateral.tsx` y `menu-movil.tsx`): por debajo de 640 px los enlaces de la cabecera y «Entrar» pasan a un panel que entra por la derecha.
- **Preguntas de quien empieza** (Accordion, `ui/acordeon.tsx` y `primera-vez.tsx`): reglas, jugar con desconocidos, precio, qué llevar y qué pasa si no puedes ir. Con un botón que filtra las partidas para principiantes.
- **Avisos** (Sonner, `ui/avisos.tsx`): «Compartir» en la ficha destacada abre el menú de compartir del móvil o, en el ordenador, copia el enlace y avisa.
- **Pistas** (Tooltip, `ui/pista.tsx`): en los asientos («3 de 5 plazas ocupadas») y en la nota de quien dirige.
- Animaciones en `@theme` (aparecer, panel, acordeón). Con «reducir movimiento» del sistema no se ven.

**Decisiones:**
- Cada componente adaptado lleva nombre en castellano y explica de qué componente de shadcn sale.
- La ficha flotante y las pistas son un extra para quien usa ratón: lo que enseñan ya está en la tarjeta (nota, reseñas, «Quedan 2») o se lee con el lector de pantalla. Las pistas no añaden paradas del tabulador, porque serían cuatro por tarjeta.
- El nombre de quien dirige y las pistas quedan por encima del enlace que cubre la tarjeta, para que se puedan señalar sin entrar en la ficha.
- Compartir usa el menú del sistema solo en pantallas táctiles: en el ordenador ese menú es poco habitual y copiar el enlace es lo que hace falta para pegarlo en Instagram o WhatsApp.
- Las respuestas de las preguntas siguen las reglas de la Fase 03: cancelar libre hasta 48 horas antes, la plaza liberada después y el cobro fuera de la web.
- El velo detrás del menú usa el color de la portada, que es oscuro en los dos modos. Con el color del texto, en oscuro aclaraba la página.

**Problemas:**
- Las capturas normales no enseñan componentes abiertos. Se ha comprobado con puppeteer-core sobre el Chrome instalado, fuera del proyecto: se pasa el ratón, se pulsa y se lee el portapapeles.
- El enlace que copia «Compartir» lleva a `/partidas/[slug]`, que aún no existe.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores; la home sigue siendo estática. En Chrome a 1280 y 375 px, en claro y en oscuro: la ficha del director se abre con el ratón y con el foco, el enlace se copia y sale el aviso, el acordeón se abre, el menú pone el foco en «Cerrar» y se cierra con Escape, y en móvil no hay desplazamiento lateral. Sin errores en la consola.

## 7. Versión de prueba de la home con componentes animados

**Pedido:** una versión aparte de la home, como prueba y sin tocar la actual, con componentes más modernos al estilo de suiss/ui, UIAble y React Bits: animaciones, un fondo que se mueva y elementos reconocibles del rol y de los juegos de cartas. Sobre la misma base visual Y2.

**Hecho:** página nueva en `/prueba`, con sus componentes en `app/prueba/componentes/`. Usa los mismos datos, el mismo buscador y la misma lista que la home.
- **Portada viva:** resplandor de hoguera que se desplaza despacio y brasas que suben (un canvas). El título aparece palabra a palabra y «siéntate a jugar» lleva un brillo que pasa por encima.
- **Buscador en un panel de cristal**, con el botón magnético y chispas al pulsarlo.
- **Cifras que cuentan desde cero:** mesas con plaza, juegos, ciudades y directores, sacadas de los datos.
- **La ficha destacada** con un borde de luz que gira y, al lado, **un mazo** con las próximas mesas que se baraja solo.
- **Una cinta inclinada** que pasa sin fin con los juegos y los tipos de mesa (campañas, iniciación, torneos de cartas...).
- **«Así funciona»** en una cuadrícula tipo bento, con luz que sigue al ratón y una pequeña animación en cada paso.
- **Las partidas como cartas de juego de cartas:** marco, gema con la sigla donde iría el coste, línea de tipo y las plazas libres sobre el total abajo a la derecha, como ataque y defensa. Se inclinan y brillan siguiendo al ratón.
- Las secciones aparecen al bajar.
- Una franja arriba avisa de que es una prueba y lleva a la home actual.

**Decisiones:**
- De las tres librerías, React Bits es la que tiene este tipo de efectos. suiss/ui es de componentes de aplicación y UIAble de bloques de marketing; de UIAble se toma la cuadrícula tipo bento. Los componentes se escriben aquí, inspirados en los de React Bits («Particles», «Blur Text», «Shiny Text», «Count Up», «Logo Loop», «Spotlight Card», «Tilted Card», «Glare Hover», «Magnet», «Click Spark», «Star Border», «Card Swap»), en vez de instalarlos. Así toman los colores de las variables y siguen las normas del proyecto.
- Animaciones con `motion`, la librería que usan React Bits y UIAble. Las brasas son un canvas propio, sin WebGL.
- Todo se para con «reducir movimiento». Las brasas, además, se paran cuando no se ven o la pestaña está oculta.
- La carta animada se carga aparte (`next/dynamic`): `Resultados` solo la descarga cuando se le pide (`cartas`), así la home no carga `motion`.
- `/prueba` no se indexa (`robots: noindex`) y no está en el mapa del sitio.
- En el mazo, las cartas de atrás son `inert`: no se llega a ellas con el teclado ni las lee el lector. Se puede barajar a mano con un botón, y al pasar el ratón o el foco el mazo se para.
- La cinta inclinada va dentro de un contenedor que recorta lo que sobresale.

**Problemas:**
- Al separar el título en palabras se perdían los espacios («Encuentramesa,»): dentro de un `inline-block` el espacio final no cuenta. El espacio va ahora fuera de cada palabra.
- En móvil la página se salía 10 px por la derecha: las cartas de atrás del mazo se desplazan 44 px. El mazo se mueve 22 px a la izquierda para quedar centrado.
- El botón magnético y las cartas se movían a tirones. Medían la posición del ratón sobre el propio elemento, que ya se había movido o girado, así que cada movimiento cambiaba la medida y entraba en bucle. Ahora se mide un contenedor de fuera que no se mueve. Además, el botón se desplaza menos (unos 8 px a cada lado) y las cartas se inclinan menos y con un muelle más amortiguado. Comprobado con puppeteer: al cruzar el botón con el ratón, su posición avanza en pasos regulares.
- Las animaciones de entrada dejan el título invisible hasta que carga JavaScript. En una versión definitiva habría que medir cómo afecta a Lighthouse.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores; `/` y `/prueba` salen estáticas. Con puppeteer en Chrome, a 1280 y 375 px, en claro y en oscuro, bajando por toda la página: sin errores en la consola y sin desplazamiento lateral, en `/prueba` y en `/`. La carta se inclina y brilla al pasar el ratón.

## 8. Esquinas de manual nuevas y botón sin imán

**Pedido:** quitar del todo el movimiento del botón «Buscar partidas» en `/prueba`, que seguía moviéndose raro. Mejorar las esquinas de los marcos, que salen en varios sitios de la web, al estilo de los marcos de D&D Beyond pero con el estilo propio de Hoguera.

**Hecho:**
- Fuera el efecto magnético: el botón se queda quieto y solo suelta chispas al pulsarlo. Se borra el componente `Magnetico`.
- Esquinas nuevas (`Esquinas` en `adornos.tsx`): doble línea, la de fuera gruesa con la punta cortada, como el botón principal, y un remate en cada extremo; la de dentro fina. En el hueco, un rombo. Es un solo dibujo en SVG que el CSS gira para cada esquina.
- Remate para el centro del borde de abajo (`<Esquinas remate />`): la línea del marco sube en un escalón con una línea fina dentro, un rombo encima de la línea y una punta hacia fuera. Se pone en los marcos grandes: la ficha destacada y la caja de preguntas.
- La caja de preguntas ya no se estira hasta la altura de la columna de al lado.

**Decisiones:**
- Se toma de D&D Beyond la forma (doble línea dorada y el escalón con punta en el centro), no el aspecto oscuro. Los motivos son los de Hoguera: la punta cortada del botón y el rombo.
- Colores de las variables: `--remate` para la línea gruesa y la punta, `--marco` para la fina y el escalón, `--oro` para los rombos. En oscuro cambian solos.
- La ficha destacada deja de llevar `overflow: hidden`, que cortaba la punta del remate; ahora es la imagen la que redondea sus esquinas de arriba.

**Problemas:** el primer remate se quedaba pequeño a tamaño real; se amplió a 168 por 28 px.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. Capturas a doble resolución de las esquinas y del remate, en claro y en oscuro. Con puppeteer, en `/` y en `/prueba`, a 1280 y 375 px y en los dos modos: sin desplazamiento lateral ni errores.

## 9. La versión animada pasa a ser la home

**Pedido:** que la versión de prueba sea la home y que la anterior se archive.

**Hecho:**
- `/` es ahora la home con componentes animados (apartado 7). Desaparece `/prueba` y su franja de aviso.
- La home anterior queda en `/archivo`, con una franja que dice que es la versión anterior y lleva a la actual. No se indexa y no está en el mapa del sitio.
- Los componentes de la prueba pasan a `app/componentes/`. Lo que solo usa la home archivada se mueve a `app/archivo/componentes/`: su portada (`PortadaClasica`), su buscador (`BuscadorClasico`) y «Por qué una ficha».
- La lista de resultados enseña cartas por defecto. La opción `tarjetas` vuelve a las tarjetas sencillas, y solo la usa la home archivada.
- `TODOS` e `Interruptor`, que comparten los dos buscadores, pasan al buscador de la home; el archivado los toma de ahí.

**Decisiones:**
- La home anterior se archiva como página y no solo en el historial de git, para poder compararlas en la defensa. Para quitarla basta con borrar `app/archivo/` y la opción `tarjetas`.
- La carta ya no se carga aparte con `next/dynamic`: ahora es la lista normal.
- Los archivos se movieron con `git mv` cuando ya estaban en git, para que conserven su historial.

**Problemas:** después de borrar `/prueba`, `npm run typecheck` fallaba porque los tipos que genera Next en `.next/types` todavía la nombraban. Se arreglan solos al volver a compilar con `npm run build`.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores; `/` y `/archivo` salen estáticas. Con puppeteer, en las dos páginas, a 1280 y 375 px y en claro y en oscuro: sin desplazamiento lateral ni errores en la consola.

## 10. Fuera la cinta

**Pedido:** quitar la cinta inclinada con los juegos y los tipos de mesa, que no acababa de gustar.

**Hecho:** se quita de la home, se borra `app/componentes/cinta.tsx` y su animación de `globals.css`. Después de la ficha destacada y el mazo viene directamente «Explora por juego».

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. Con puppeteer, a 1280 y 375 px y en claro y en oscuro: sin desplazamiento lateral ni errores en la consola.

## 11. Paisaje de fondo en la portada

**Pedido:** poner una ilustración (un paisaje al atardecer con un castillo sobre un risco) de fondo en la portada, por detrás de las brasas, y ajustar lo necesario para que quede bien.

**Hecho:**
- La ilustración traía un marco dorado pintado de unos 21 px por lado. Se recortan 24 px de cada borde con `sharp` (el que ya trae Next) y se guarda en `public/imagenes/portada.jpg` (1536 por 720 px, 205 KiB).
- Va en la portada con `next/image`, a sangre (`fill` y `object-cover`), por debajo de todo lo demás: velo, resplandor, brasas y texto. Encuadrada un poco a la derecha (`object-[68%_center]`) para que se vea el castillo.
- Un velo propio (`.portada-ilustrada`) deja ver el cielo arriba, oscurece el centro, donde va el texto, y funde abajo con el color de la portada, donde empieza la ficha destacada.
- El resplandor naranja baja de intensidad: con el paisaje ya hay color, y lo empañaba.

**Decisiones:**
- `loading="eager"` y `fetchPriority="high"`, como pide la guía de Next 16 para la imagen principal (`priority` está obsoleto desde la 16). Next la sirve en el formato y el tamaño que pide cada pantalla, y con `placeholder="blur"` se ve una versión borrosa mientras carga.
- Sin texto alternativo (`alt=""`): es decoración. Lo que importa de la portada ya está en el texto.
- El velo usa `--portada-fundido`, como antes, así que en claro y en oscuro se ve igual: la portada es oscura en los dos modos.
- La home archivada no cambia: sigue con la portada de rayas.

**Problemas:** la imagen mide 1536 px de ancho y en pantallas muy anchas se amplía. Con el velo y las brasas encima no se nota a 1440 px; si se nota en una pantalla más grande, habrá que pedirla con más resolución.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. Con puppeteer a 1440, 1280 y 375 px, en claro y en oscuro: la imagen carga con prioridad alta y sin espera, el texto se lee y no hay desplazamiento lateral.

## 12. Nueva ilustración de la portada: el grupo llegando a la hoguera

**Pedido:** cambiar la ilustración de la portada por otra nueva, a la mejor calidad posible, y adaptarla para que quede lo mejor posible en la web.

**Hecho:**
- La nueva ilustración está hecha por Alfonso con Midjourney: un grupo de aventureros (guerrero, maga, explorador y pícara) llegando a una hoguera entre ruinas. Encaja con el nombre de la web.
- El enlace de Midjourney no se pudo descargar desde aquí: su CDN devuelve una página de comprobación de Cloudflare a las descargas automáticas. Alfonso pasó el archivo a 6336 por 3072 px. Se guarda en `public/imagenes/portada.jpg` a 3840 px de ancho (lo más grande que Next sirve), JPEG progresivo de calidad 84, 921 KiB. Next genera a partir de ahí las versiones de cada pantalla.
- No trae marco, así que no se recorta nada.
- La portada se reorganiza para que se vea la escena, que en el dibujo está abajo en el centro:
  - El título y el buscador van arriba, sobre el cielo oscuro.
  - Abajo queda una franja libre con el grupo y la hoguera, y en pantallas anchas las cifras van a los lados: dos a la izquierda y dos a la derecha.
  - Se quita de la portada «¿Diriges partidas? Publica tu mesa», que ya está en la cabecera y en la franja de organizadores.
- En pantallas anchas la imagen cubre toda la portada, un poco más alta que ella y anclada arriba. En las estrechas la portada es muy alta y la imagen se ampliaba tanto que el grupo no cabía: ahí va anclada abajo, con 640 px de alto (780 en tableta), y por arriba se funde con el fondo oscuro.
- El velo oscurece arriba, donde va el texto, y deja casi limpia la franja de la escena. El resplandor animado se coloca sobre la hoguera del dibujo.
- Los filtros rápidos llevan fondo oscuro translúcido, y en pantallas estrechas las cifras van en un panel igual: debajo puede haber una parte clara del dibujo.
- «Mesas con plaza» ya no se parte en dos líneas.

**Decisiones:**
- Se pidió a Alfonso que descargara el archivo en vez de intentar saltarse la protección de Midjourney.
- La ilustración está generada con IA: hay que mencionarlo en la declaración de uso de inteligencia artificial de la entrega.

**Comprobado:** 30 pruebas automáticas, `npm run lint`, `npm run typecheck` y `npm run build` sin errores. Con puppeteer a 1440, 1280 y 375 px, en claro y en oscuro: el grupo y la hoguera se ven enteros, el texto, los filtros y las cifras se leen, la imagen carga con prioridad alta y no hay desplazamiento lateral.
