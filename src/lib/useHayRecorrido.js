import { useConsulta } from './useConsulta'

// El camino horizontal necesita espacio y movimiento. En el celular (también
// acostado), con mucho zoom o con movimiento reducido va la lista.
// Con la barra inferior (menos de 64rem) hace falta más alto.
const CON_MOVIMIENTO = '(prefers-reduced-motion: no-preference)'
const CABE = [
  `${CON_MOVIMIENTO} and (min-width: 64rem) and (min-height: 37.5rem)`,
  `${CON_MOVIMIENTO} and (min-width: 48rem) and (min-height: 41.5rem)`,
].join(', ')

export function useHayRecorrido() {
  return useConsulta(CABE)
}
