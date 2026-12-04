import * as m from 'motion/react-m'
import { Suspense, useEffect, useState } from 'react'
import { useDesplazamiento } from '../lib/useDesplazamiento'
import { useFocoDePagina } from '../lib/useFocoDePagina'
import { useMovimientoReducido } from '../lib/useMovimientoReducido'
import EsqueletoPagina from './estados/EsqueletoPagina'
import LimiteError from './estados/LimiteError'

const OCULTA = { opacity: 0 }

// La primera página que se abre no espera el fundido.
let yaEntro = false

// Va junto a la página, para esperar a que termine de descargarse.
function Llegada({ ubicacion, tipo }) {
  useDesplazamiento(ubicacion, tipo)
  useFocoDePagina(ubicacion.pathname)
  return null
}

// Fundido corto al entrar y al salir. Va dentro de <AnimatePresence mode="wait">:
// la nueva entra cuando la anterior ya salió, así nunca se ven dos a la vez.
function TransicionPagina({ ubicacion, tipo, children }) {
  const reducido = useMovimientoReducido()
  const [inicial] = useState(() => (yaEntro ? OCULTA : false))

  useEffect(() => {
    yaEntro = true
  }, [])

  return (
    <m.div
      initial={inicial}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: reducido ? 0.15 : 0.12 } }}
      transition={{ duration: reducido ? 0.15 : 0.2, ease: 'easeOut' }}
      className="flex flex-1 flex-col"
    >
      <LimiteError>
        <Suspense
          fallback={
            <EsqueletoPagina ruta={ubicacion.pathname} arriba={tipo !== 'POP'} />
          }
        >
          <Llegada ubicacion={ubicacion} tipo={tipo} />
          {children}
        </Suspense>
      </LimiteError>
    </m.div>
  )
}

export default TransicionPagina
