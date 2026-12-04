import { useEffect } from 'react'
import { IDIOMA } from '../data/idiomaPanel'

const PREGUNTA = {
  es: 'Tienes cambios sin guardar. ¿Quieres salir y perderlos?',
  en: 'You have unsaved changes. Do you want to leave and lose them?',
}

// Pregunta antes de cerrar la pestaña o de seguir un enlace con cambios sin guardar.
export function useSalirSinGuardar(hayCambios) {
  useEffect(() => {
    if (!hayCambios) return

    function alCerrar(evento) {
      evento.preventDefault()
    }
    function alHacerClic(evento) {
      const enlace = evento.target.closest('a[href]')
      const saleDeAqui =
        enlace && !enlace.target && !enlace.getAttribute('href').startsWith('#')
      if (saleDeAqui && !window.confirm(PREGUNTA[IDIOMA])) {
        evento.preventDefault()
        evento.stopPropagation()
      }
    }

    window.addEventListener('beforeunload', alCerrar)
    document.addEventListener('click', alHacerClic, true)
    return () => {
      window.removeEventListener('beforeunload', alCerrar)
      document.removeEventListener('click', alHacerClic, true)
    }
  }, [hayCambios])
}
