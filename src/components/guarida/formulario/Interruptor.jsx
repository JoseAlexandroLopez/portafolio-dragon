import { useFormContext } from 'react-hook-form'

function Interruptor({ nombre, etiqueta }) {
  const { register } = useFormContext()

  return (
    <label className="relative flex min-h-11 cursor-pointer items-center gap-3 font-bold">
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        {...register(nombre)}
      />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-linea transition-colors after:absolute after:top-0.75 after:left-0.75 after:size-4.5 after:rounded-full after:bg-niebla after:transition-transform peer-checked:bg-bermellon peer-checked:after:translate-x-5 peer-checked:after:bg-washi peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-oro" />
      {etiqueta}
    </label>
  )
}

export default Interruptor
