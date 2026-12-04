import { useFormContext } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import Icono from '../../Icono'
import { describir } from './ayudas'
import Campo from './Campo'

// Botones para elegir uno. "opciones" es { clave: { es, en } }.
// Con "conIcono", la clave también es el nombre de un ícono.
function CampoOpciones({ nombre, etiqueta, ayuda, opciones, conIcono = false }) {
  const { register, getFieldState, formState } = useFormContext()
  const error = getFieldState(nombre, formState).error?.message
  const id = `campo-${nombre}`

  return (
    <Campo {...{ id, etiqueta, ayuda, error }} grupo obligatorio>
      <div className="flex flex-wrap gap-2">
        {Object.entries(opciones).map(([clave, texto]) => (
          <label
            key={clave}
            className="relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-piedra px-4 font-titulo text-sm font-bold transition-colors hover:border-oro has-checked:border-oro has-checked:bg-oro has-checked:text-sumi has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-oro"
          >
            <input
              type="radio"
              value={clave}
              className="sr-only"
              {...describir(id, ayuda, error)}
              {...register(nombre)}
            />
            {conIcono && <Icono nombre={clave} tamano={20} />}
            {texto[IDIOMA]}
          </label>
        ))}
      </div>
    </Campo>
  )
}

export default CampoOpciones
