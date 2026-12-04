import { useController } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import { useFilas } from '../../../lib/useFilas'
import { CAJA, describir } from './ayudas'
import Campo from './Campo'

const TEXTOS = {
  es: {
    ninguno: 'Ninguno',
    cargando: 'Cargando…',
    elegido: 'El que ya elegiste',
    fallo: 'No pude cargar la lista. Recarga la página para cambiar este dato.',
  },
  en: {
    ninguno: 'None',
    cargando: 'Loading…',
    elegido: 'The one you already chose',
    fallo: 'I could not load the list. Reload the page to change this.',
  },
}

// Elige una fila de otra tabla. Guarda su id. "nombrar" da el texto de cada opción.
function CampoRelacion({ nombre, etiqueta, ayuda, tabla, nombrar }) {
  const t = TEXTOS[IDIOMA]
  const { field, fieldState } = useController({ name: nombre })
  const { filas, fallo } = useFilas(tabla)
  const error = fieldState.error?.message ?? (fallo ? t.fallo : undefined)
  const id = `campo-${nombre}`
  // Mantiene lo elegido aunque la lista todavía no cargue.
  const falta = field.value && !filas.some((fila) => fila.id === field.value)

  return (
    <Campo {...{ id, etiqueta, ayuda, error }}>
      <select
        id={id}
        className={CAJA}
        {...describir(id, ayuda, error)}
        {...field}
      >
        <option value="">{t.ninguno}</option>
        {falta && <option value={field.value}>{fallo ? t.elegido : t.cargando}</option>}
        {filas.map((fila) => (
          <option key={fila.id} value={fila.id}>
            {nombrar(fila)}
          </option>
        ))}
      </select>
    </Campo>
  )
}

export default CampoRelacion
