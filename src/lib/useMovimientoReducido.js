import { useConsulta } from './useConsulta'

// true si la persona pidió menos movimiento en su sistema.
export function useMovimientoReducido() {
  return useConsulta('(prefers-reduced-motion: reduce)')
}
