import { useFormContext } from 'react-hook-form'
import { CAJA, describir } from './ayudas'
import Campo from './Campo'

// Con "filas" es una caja de varias líneas.
function CampoTexto({ nombre, etiqueta, ayuda, obligatorio, filas, ...props }) {
  const { register, getFieldState, formState } = useFormContext()
  const error = getFieldState(nombre, formState).error?.message
  const id = `campo-${nombre}`
  const Caja = filas ? 'textarea' : 'input'

  return (
    <Campo {...{ id, etiqueta, ayuda, error, obligatorio }}>
      <Caja
        id={id}
        rows={filas}
        aria-required={obligatorio}
        autoComplete="off"
        className={`${CAJA} ${filas ? 'resize-y' : ''}`}
        {...describir(id, ayuda, error)}
        {...register(nombre)}
        {...props}
      />
    </Campo>
  )
}

export default CampoTexto
