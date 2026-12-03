import { useSyncExternalStore } from 'react'

const CLAVE = 'dragon-secretos'
const oyentes = new Set()

export const TOTAL_SECRETOS = 7

// Número de cada secreto. Los demás se agregan al construir su sección.
export const SECRETOS = {
  despertar: 1,
  mate: 4,
  encestar: 5,
  camino: 6,
  sellar: 7,
}

function leer() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE))
    if (!Array.isArray(guardados)) return []
    return guardados.filter(
      (n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_SECRETOS,
    )
  } catch {
    return []
  }
}

let hallados = [...new Set(leer())]

// Guarda un secreto encontrado. Suma también los que haya guardado otra pestaña.
export function descubrirSecreto(numero) {
  hallados = [...new Set([...hallados, ...leer(), numero])]
  try {
    localStorage.setItem(CLAVE, JSON.stringify(hallados))
  } catch {
    // Sin almacenamiento, solo se recuerda hasta recargar.
  }
  oyentes.forEach((avisar) => avisar())
}

function suscribir(avisar) {
  oyentes.add(avisar)
  return () => oyentes.delete(avisar)
}

// Números de los secretos encontrados: [1, 4]
export function useSecretos() {
  return useSyncExternalStore(suscribir, () => hallados)
}
