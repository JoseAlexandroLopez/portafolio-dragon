import { useLayoutEffect, useMemo, useState } from 'react'
import { ContextoIdioma, guardarIdioma, leerIdioma } from './idioma'

// Idioma del sitio público. Lo cambia el selector ES/EN del encabezado.
function ProveedorIdioma({ children }) {
  const [idioma, setIdioma] = useState(leerIdioma)

  // Al pasar al panel, que está en español, vuelve a "es".
  useLayoutEffect(() => {
    document.documentElement.lang = idioma
    return () => {
      document.documentElement.lang = 'es'
    }
  }, [idioma])

  const valor = useMemo(
    () => ({
      idioma,
      cambiarIdioma: (nuevo) => {
        guardarIdioma(nuevo)
        setIdioma(nuevo)
      },
    }),
    [idioma],
  )

  return <ContextoIdioma value={valor}>{children}</ContextoIdioma>
}

export default ProveedorIdioma
