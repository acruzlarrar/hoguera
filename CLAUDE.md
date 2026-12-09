# Hoguera

Proyecto final individual de DAW de Alfonso Cruz Larrar (Alfo). Web de partidas de rol y eventos de tienda: quien busca mesa ve la ficha de cada partida (quién dirige, cuándo, dónde, plazas) y reserva.

## Cómo se trabaja

- Todo en castellano: textos de la web, nombres de archivos, variables, funciones, comentarios, commits y documentación.
- El proyecto es individual: nunca en plural como si fuera un grupo.
- Nada de puntos medios (` · `) ni emojis en textos, títulos o documentación.
- Al terminar cada cambio:
  1. `npm test`, `npm run lint`, `npm run typecheck` y `npm run build` sin errores.
  2. Comprobar en el navegador a 1280 y 375 px, en claro y en oscuro.
  3. Añadir un apartado a `MEMORIA.md` (pedido, hecho, decisiones, problemas, comprobado) y actualizar «Estado actual».
  4. Si cambia cómo se usa o se organiza, actualizar el `README.md`.
- Commits cortos en castellano que digan qué cambia, por ejemplo «Ficha de la partida con reserva».

## Diseño

- Dirección visual Y2: claro por defecto con remates de manual de rol, oscuro como opción.
- Colores y letras solo como variables de `app/globals.css`. Ningún componente lleva colores escritos a mano.
- La portada es oscura en los dos modos.
- Botón principal: clase `cta`, con las puntas cortadas. Marcos: `marco` con las cuatro `esquina`.
- Tabletop sin parecer un juguete.
- Accesible con teclado, con un solo `h1` por página y etiquetas en todos los campos.

## Datos

- De momento, `datos/partidas.json`. Las páginas solo leen datos con las funciones de `lib/partidas.ts`.
- Las fechas se guardan con su desfase y se muestran con `lib/formato.ts`, en hora de España.
