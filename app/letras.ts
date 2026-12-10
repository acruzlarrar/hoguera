import localFont from "next/font/local"

// Las letras de Hoguera, con los archivos de Fontsource (solo el subconjunto
// latino, que incluye todas las letras del castellano). next/font las sirve
// desde la propia web, las precarga y crea una letra de reserva con las mismas
// medidas para que el texto no salte al cambiar de una a otra.
// Solo se cargan los pesos que se usan; las citas en cursiva 400 usan la 500.

export const barlow = localFont({
  src: [
    { path: "../node_modules/@fontsource/barlow/files/barlow-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/barlow/files/barlow-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../node_modules/@fontsource/barlow/files/barlow-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--fuente-barlow",
  display: "swap",
  adjustFontFallback: "Arial",
})

export const vollkorn = localFont({
  src: [
    { path: "../node_modules/@fontsource/vollkorn/files/vollkorn-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../node_modules/@fontsource/vollkorn/files/vollkorn-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--fuente-vollkorn",
  display: "swap",
  adjustFontFallback: "Times New Roman",
})

export const vollkornVersalitas = localFont({
  src: [{ path: "../node_modules/@fontsource/vollkorn-sc/files/vollkorn-sc-latin-700-normal.woff2", weight: "700", style: "normal" }],
  variable: "--fuente-vollkorn-sc",
  display: "swap",
  adjustFontFallback: "Times New Roman",
})
