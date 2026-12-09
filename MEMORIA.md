# Memoria del proyecto

Registro de lo que se ha ido haciendo en Hoguera, con las decisiones y los problemas encontrados. Lo más reciente va al final. Cómo se instala y cómo funciona está en el [README](README.md).

**Cómo mantenerla:** al terminar cada cambio, añade un apartado con qué se ha pedido, qué se ha hecho, por qué y cómo se ha comprobado. Actualiza también «Estado actual». El repositorio es público: aquí no van claves ni contraseñas.

## Estado actual

- Home de la dirección visual Y2 maquetada, en claro y en oscuro, con datos de ejemplo.
- Pruebas automáticas: 14, todas correctas (`npm test`).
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
