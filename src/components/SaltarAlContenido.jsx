import { useTextos } from '../lib/useIdioma'

// Enlace oculto que aparece con el teclado. Lleva al <main id="contenido">.
function SaltarAlContenido() {
  return (
    <a
      href="#contenido"
      className="fixed top-4 left-4 z-30 inline-flex min-h-11 -translate-y-24 items-center rounded-lg bg-bermellon px-6 font-titulo font-semibold text-sumi focus:translate-y-0"
    >
      {useTextos().comunes.saltar}
    </a>
  )
}

export default SaltarAlContenido
