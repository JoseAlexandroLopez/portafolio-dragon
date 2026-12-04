import { useRef, useState } from 'react'
import { useController } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import { simplificar } from '../../../lib/texto'
import { CAJA, describir } from './ayudas'
import Campo from './Campo'

const TEXTOS = {
  es: {
    ayuda: 'Escribe y presiona Enter para agregar.',
    quitar: (e) => `Quitar ${e}`,
  },
  en: {
    ayuda: 'Type and press Enter to add.',
    quitar: (e) => `Remove ${e}`,
  },
}

// Lista de palabras, como el stack de un proyecto.
function CampoEtiquetas({ nombre, etiqueta }) {
  const t = TEXTOS[IDIOMA]
  const { field, fieldState } = useController({ name: nombre })
  const [texto, setTexto] = useState('')
  const caja = useRef(null)
  const error = fieldState.error?.message
  const id = `campo-${nombre}`

  function agregar() {
    const nuevas = [...field.value]
    for (const parte of texto.split(',')) {
      const limpia = parte.trim()
      const repetida = nuevas.some((e) => simplificar(e) === simplificar(limpia))
      if (limpia && !repetida) nuevas.push(limpia)
    }
    if (nuevas.length > field.value.length) field.onChange(nuevas)
    setTexto('')
  }

  // El botón desaparece: el foco pasa a la caja.
  function quitar(palabra) {
    field.onChange(field.value.filter((e) => e !== palabra))
    caja.current.focus()
  }

  return (
    <Campo {...{ id, etiqueta, error }} ayuda={t.ayuda}>
      {field.value.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {field.value.map((e) => (
            <li key={e}>
              <button
                type="button"
                aria-label={t.quitar(e)}
                onClick={() => quitar(e)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-sumi-3 px-3 text-sm font-semibold hover:text-oro"
              >
                {e} <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        ref={(elemento) => {
          caja.current = elemento
          field.ref(elemento)
        }}
        id={id}
        value={texto}
        autoComplete="off"
        className={CAJA}
        {...describir(id, t.ayuda, error)}
        onChange={(e) => setTexto(e.target.value)}
        onBlur={agregar}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ',') return
          // Sin texto, Enter tampoco debe enviar el formulario por accidente.
          e.preventDefault()
          agregar()
        }}
      />
    </Campo>
  )
}

export default CampoEtiquetas
