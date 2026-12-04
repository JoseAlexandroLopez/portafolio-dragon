import { useEffect, useSyncExternalStore } from 'react'

const FRANJA = '-45% 0px -45% 0px' // el medio de la pantalla
const oyentes = new Set()
// { ancla, dentro }: si esa sección está en el medio de la pantalla. null: no se sabe.
let vista = null

function poner(nueva) {
  vista = nueva
  oyentes.forEach((avisar) => avisar())
}

function suscribir(avisar) {
  oyentes.add(avisar)
  return () => oyentes.delete(avisar)
}

export function useEnVista() {
  return useSyncExternalStore(suscribir, () => vista)
}

// Al ir a otra dirección, manda la dirección hasta que la persona se mueva.
export function olvidarVista() {
  poner(null)
}

// Va en una sección que es parte de una página. Avisa cuando entra y cuando sale.
export function useAvisarVista(ancla) {
  useEffect(() => {
    const vigia = new IntersectionObserver(
      (cambios) => poner({ ancla, dentro: cambios.at(-1).isIntersecting }),
      { rootMargin: FRANJA },
    )
    vigia.observe(document.getElementById(ancla))
    return () => {
      vigia.disconnect()
      poner(null)
    }
  }, [ancla])
}
