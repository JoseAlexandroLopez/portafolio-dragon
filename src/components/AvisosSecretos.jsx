import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect } from 'react'
import { TOTAL_SECRETOS } from '../data/secretos'
import { useTextos } from '../lib/useIdioma'
import { cerrarAviso, useAviso } from '../lib/useSecretos'
import { useSitioLibre } from '../lib/useSitioLibre'
import Rombos from './Rombos'

const MS_AVISO = 7000

// Avisos de los secretos, uno por uno. Va en el encabezado: en pantallas grandes
// ocupa el espacio libre del centro y, en las demás, un hueco sin botones de la
// página. No recibe toques, así que nunca bloquea lo que haya debajo. Esc lo quita.
function AvisosSecretos() {
  const t = useTextos().secretos
  const aviso = useAviso()
  const caja = useSitioLibre(Boolean(aviso))

  useEffect(() => {
    if (!aviso) return
    const cerrar = () => cerrarAviso(aviso)
    const alPresionar = ({ key }) => key === 'Escape' && cerrar()
    const espera = setTimeout(cerrar, MS_AVISO)
    window.addEventListener('keydown', alPresionar)
    return () => {
      clearTimeout(espera)
      window.removeEventListener('keydown', alPresionar)
    }
  }, [aviso])

  return (
    // La zona siempre está: así los lectores de pantalla notan cada aviso.
    <div
      ref={caja}
      role="status"
      aria-live="polite"
      className="pointer-events-none flex justify-center max-lg:fixed max-lg:inset-x-4 max-lg:top-21 lg:min-w-0 lg:flex-1"
    >
      <AnimatePresence mode="wait">
        {aviso && (
          <m.div
            key={aviso.clave}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="max-w-lg max-lg:max-w-86 rounded-lg bg-oro px-4 py-2 font-titulo text-sm leading-tight text-sumi"
          >
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold">
              {t.titulos[aviso.clave] ?? t.secreto(aviso.clave, TOTAL_SECRETOS)}
              {aviso.llevas && (
                <>
                  <Rombos />
                  {/* Pausa entre frases al leerlo en voz alta. */}
                  <span className="sr-only">. </span>
                  <span>{t.llevas(aviso.llevas)}</span>
                </>
              )}
            </p>
            <p className="mt-1 font-semibold">{t.mensajes[aviso.clave]}</p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AvisosSecretos
