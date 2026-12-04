import { useFormContext } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import { CAJA, describir } from './ayudas'
import Campo from './Campo'

const VACIO = { es: 'Sin elegir', en: 'Not set' }

// Lista desplegable opcional. "opciones" es { clave: { es, en } }.
function CampoLista({ nombre, etiqueta, ayuda, opciones }) {
  const { register, getFieldState, formState } = useFormContext()
  const error = getFieldState(nombre, formState).error?.message
  const id = `campo-${nombre}`

  return (
    <Campo {...{ id, etiqueta, ayuda, error }}>
      <select
        id={id}
        className={CAJA}
        {...describir(id, ayuda, error)}
        {...register(nombre)}
      >
        <option value="">{VACIO[IDIOMA]}</option>
        {Object.entries(opciones).map(([clave, texto]) => (
          <option key={clave} value={clave}>
            {texto[IDIOMA]}
          </option>
        ))}
      </select>
    </Campo>
  )
}

export default CampoLista
