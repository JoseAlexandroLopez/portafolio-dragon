import { useSyncExternalStore } from 'react'
import { TOTAL_SECRETOS } from '../data/secretos'

const CLAVE = 'dragon-secretos'
const oyentes = new Set()

function leer() {
  try {
    const guardados = JSON.parse(localStorage.getItem(CLAVE))
    if (!Array.isArray(guardados)) return []
    return [...new Set(guardados)].filter(
      (n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_SECRETOS,
    )
  } catch {
    return []
  }
}

// Sin almacenamiento, solo se recuerda hasta recargar.
function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(hallados))
  } catch {
    // Está lleno o bloqueado.
  }
}

let hallados = leer()
// Los que faltan mostrar, en orden: { clave, llevas }. "clave" está en MENSAJES.
let avisos = []

function avisarCambio() {
  oyentes.forEach((avisar) => avisar())
}

// Si otra pestaña encuentra un secreto o los reinicia, esta se pone al día.
window.addEventListener('storage', ({ key }) => {
  if (key !== CLAVE && key !== null) return
  hallados = leer()
  avisarCambio()
})

// Guarda un secreto y muestra su aviso. Si ya se había encontrado, no hace nada.
export function descubrirSecreto(numero) {
  const antes = [...new Set([...hallados, ...leer()])]
  if (antes.includes(numero)) return

  hallados = [...antes, numero]
  guardar()
  avisos = [...avisos, { clave: numero, llevas: hallados.length }]
  if (hallados.length === TOTAL_SECRETOS) {
    avisos = [...avisos, { clave: 'leyenda' }]
  }
  avisarCambio()
}

export function reiniciarSecretos() {
  hallados = []
  guardar()
  avisos = [{ clave: 'reinicio' }]
  avisarCambio()
}

// Quita el aviso que ya se mostró.
export function cerrarAviso(aviso) {
  avisos = avisos.filter((otro) => otro !== aviso)
  avisarCambio()
}

function suscribir(avisar) {
  oyentes.add(avisar)
  return () => oyentes.delete(avisar)
}

// Números de los secretos encontrados: [1, 4]
export function useSecretos() {
  return useSyncExternalStore(suscribir, () => hallados)
}

// Modo leyenda: se encontraron todos.
export function useLeyenda() {
  return useSecretos().length === TOTAL_SECRETOS
}

// El aviso que toca mostrar, si hay.
export function useAviso() {
  return useSyncExternalStore(suscribir, () => avisos[0])
}
