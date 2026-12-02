import { useState } from 'react'
import Icono from '../Icono'

// Recuadro para soltar o elegir archivos. "alElegir" recibe la lista de archivos.
function ZonaArchivo({
  id,
  refInput,
  acepta,
  varias = false,
  ocupada = false,
  titulo,
  detalle,
  alElegir,
  ...aria
}) {
  const [encima, setEncima] = useState(false)

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault()
        setEncima(true)
      }}
      onDragLeave={() => setEncima(false)}
      onDrop={(e) => {
        e.preventDefault()
        setEncima(false)
        if (!ocupada) alElegir([...e.dataTransfer.files])
      }}
      className={`relative flex min-h-28 w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed p-4 text-center has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-oro ${
        encima ? 'border-oro bg-sumi-3' : 'border-piedra'
      } ${ocupada ? 'cursor-wait' : 'cursor-pointer hover:border-oro'}`}
    >
      <input
        ref={refInput}
        id={id}
        type="file"
        accept={acepta}
        multiple={varias}
        aria-disabled={ocupada}
        className="sr-only"
        {...aria}
        onClick={(e) => ocupada && e.preventDefault()}
        onChange={(e) => {
          alElegir([...e.target.files])
          // Permite volver a elegir el mismo archivo.
          e.target.value = ''
        }}
      />
      <Icono nombre="subir" tamano={26} className="text-oro" />
      <span className="font-bold">{titulo}</span>
      <span className="text-sm text-niebla">{detalle}</span>
    </label>
  )
}

export default ZonaArchivo
