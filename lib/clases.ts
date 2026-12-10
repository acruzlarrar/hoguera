import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Junta clases de Tailwind y, si dos chocan, gana la última. Es la función
 * `cn` de shadcn/ui con otro nombre, para poder adaptar sus componentes.
 */
export function clases(...entradas: ClassValue[]) {
  return twMerge(clsx(entradas))
}
