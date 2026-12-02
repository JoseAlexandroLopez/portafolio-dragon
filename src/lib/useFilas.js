import { useEffect, useState } from 'react'
import { listar } from './registros'

// Filas de otra tabla, para elegir una. Devuelve { filas, fallo }.
export function useFilas(tabla) {
  const [estado, setEstado] = useState({ filas: [], fallo: false })

  useEffect(() => {
    let vigente = true
    listar(tabla).then(({ datos, error }) => {
      if (vigente) setEstado({ filas: datos ?? [], fallo: Boolean(error) })
    })
    return () => {
      vigente = false
    }
  }, [tabla])

  return estado
}
