import { useEffect, useState } from 'react'

// Carga datos al abrir una página. "pedir" es una función de registros.js sin argumentos.
// Devuelve { datos, error, cambiar, reintentar }. Sin datos ni error, todavía carga.
export function useCarga(pedir) {
  const [resultado, setResultado] = useState({})
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true
    pedir().then(({ datos, error }) => {
      if (vigente) setResultado({ datos, error })
    })
    return () => {
      vigente = false
    }
  }, [pedir, intento])

  return {
    ...resultado,
    // Recibe una función, como setState: cambiar((datos) => nuevosDatos)
    cambiar: (f) => setResultado((r) => ({ ...r, datos: f(r.datos) })),
    reintentar() {
      setResultado({})
      setIntento((n) => n + 1)
    },
  }
}
