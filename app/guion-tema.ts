export const CLAVE = "hoguera-tema"

/**
 * Va al principio de la página para que no se vea un destello del otro modo
 * al cargar. Si se eligió con el botón, manda esa elección; si no, la del
 * sistema. Sin JavaScript se queda en claro.
 */
export const GUION_DEL_TEMA = `try{var t=localStorage.getItem("${CLAVE}");if(t!=="claro"&&t!=="oscuro")t=matchMedia("(prefers-color-scheme: dark)").matches?"oscuro":"claro";document.documentElement.dataset.tema=t}catch(e){}`
