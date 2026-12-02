import { IDIOMA } from '../data/secciones'

const TEXTO = { es: 'Saltar al contenido', en: 'Skip to content' }

// Enlace oculto que aparece con el teclado. Lleva al <main id="contenido">.
function SaltarAlContenido() {
  return (
    <a
      href="#contenido"
      className="fixed top-4 left-4 z-30 inline-flex min-h-11 -translate-y-24 items-center rounded-lg bg-bermellon px-6 font-titulo font-semibold text-sumi focus:translate-y-0"
    >
      {TEXTO[IDIOMA]}
    </a>
  )
}

export default SaltarAlContenido
