import { useController, useFormContext } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import { subirPdf } from '../../../lib/archivos'
import { urlDeRuta } from '../../../lib/urlArchivo'
import Boton from '../../Boton'
import ZonaArchivo from '../ZonaArchivo'
import { describir } from './ayudas'
import Campo from './Campo'
import ListaSubidas from './ListaSubidas'
import { useSubidas } from './useSubidas'

const TEXTOS = {
  es: {
    arrastra: 'Arrastra un PDF aquí o elige uno',
    detalle: 'PDF de hasta 10 MB',
    ver: 'Ver PDF',
    quitar: 'Quitar PDF',
  },
  en: {
    arrastra: 'Drag a PDF here or choose one',
    detalle: 'PDF up to 10 MB',
    ver: 'View PDF',
    quitar: 'Remove PDF',
  },
}

// Subida de un PDF. El valor es su ruta o null.
function CampoPdf({ nombre, etiqueta, ayuda }) {
  const t = TEXTOS[IDIOMA]
  const { setValue } = useFormContext()
  const { field, fieldState } = useController({ name: nombre })
  const { subidas, ocupado, agregar, quitar } = useSubidas({
    subir: subirPdf,
    alSubir: ponerRuta,
  })

  const id = `campo-${nombre}`
  const error = fieldState.error?.message

  function ponerRuta(ruta) {
    setValue(nombre, ruta, { shouldDirty: true, shouldValidate: true })
  }

  // El botón desaparece: el foco pasa al recuadro para subir.
  function quitarPdf() {
    ponerRuta(null)
    document.getElementById(id).focus()
  }

  return (
    <Campo {...{ id, etiqueta, ayuda, error }} grupo>
      <div className="flex flex-col gap-3">
        <ZonaArchivo
          id={id}
          refInput={field.ref}
          acepta="application/pdf"
          ocupada={ocupado}
          titulo={t.arrastra}
          detalle={t.detalle}
          alElegir={agregar}
          {...describir(id, ayuda, error)}
        />
        {field.value && (
          <div className="flex flex-wrap gap-3">
            <Boton
              variante="secundario"
              href={urlDeRuta(field.value)}
              target="_blank"
              rel="noreferrer"
            >
              {t.ver} <span aria-hidden="true">↗</span>
            </Boton>
            <Boton variante="secundario" onClick={quitarPdf}>
              {t.quitar}
            </Boton>
          </div>
        )}
        <ListaSubidas subidas={subidas} alCerrar={quitar} />
      </div>
    </Campo>
  )
}

export default CampoPdf
