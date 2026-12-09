/** Rombo con una llama dentro, entre dos líneas que se desvanecen. */
export function Remate() {
  return (
    <div className="remate" aria-hidden="true">
      <span className="remate-linea" />
      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
        <path d="M2 12 L12 12 M32 12 L42 12" stroke="var(--portada-oro)" strokeWidth="1.5" />
        <path d="M22 2 L30 12 L22 22 L14 12 Z" stroke="var(--portada-oro)" strokeWidth="1.5" />
        <path
          d="M22 7 C24.5 10, 25 12, 24 14.5 C23.5 16, 22.6 16.6, 22 16.6 C20.7 16.6, 19.8 15.6, 20 14.2 C20.2 13, 21 12.6, 21 11 C21.7 11.8, 22 12.4, 22.4 12.8 C22.7 11, 22.5 9, 22 7 Z"
          fill="var(--llama)"
        />
      </svg>
      <span className="remate-linea" />
    </div>
  )
}

/** Línea fina con un rombo en medio, para separar dentro de la ficha. */
export function Separador() {
  return (
    <div className="separador" aria-hidden="true">
      <span />
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="var(--oro)" />
      </svg>
      <span />
    </div>
  )
}
