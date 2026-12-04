import { useController, useFormContext } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import { subirImagen } from '../../../lib/archivos'
import { urlDeRuta } from '../../../lib/urlArchivo'
import ImagenRayas from '../../ImagenRayas'
import ListaOrdenable from '../ListaOrdenable'
import ZonaArchivo from '../ZonaArchivo'
import { describir } from './ayudas'
import Campo from './Campo'
import ListaSubidas from './ListaSubidas'
import { useSubidas } from './useSubidas'

const TEXTOS = {
  es: {
    arrastraUna: 'Arrastra una imagen aquí o elige una',
    arrastraVarias: 'Arrastra imágenes aquí o elígelas',
    detalle: 'Se comprimen solas al subir · JPG, PNG o WebP',
    imagen: (n) => `imagen ${n}`,
    quitar: 'Quitar',
  },
  en: {
    arrastraUna: 'Drag an image here or choose one',
    arrastraVarias: 'Drag images here or choose them',
    detalle: 'Compressed automatically · JPG, PNG or WebP',
    imagen: (n) => `image ${n}`,
    quitar: 'Remove',
  },
}

// Subida de imágenes. El valor es una ruta (o null) o, con "varias", una lista de rutas.
// Los archivos que se quitan se borran recién al guardar (ver Formulario.jsx).
function CampoImagenes({
  nombre,
  etiqueta,
  ayuda,
  varias = false,
  obligatorio = false,
}) {
  const t = TEXTOS[IDIOMA]
  const { getValues, setValue } = useFormContext()
  const { field, fieldState } = useController({ name: nombre })
  const { subidas, ocupado, agregar, quitar } = useSubidas({
    subir: subirImagen,
    varias,
    alSubir: (ruta) => ponerRutas(varias ? [...getValues(nombre), ruta] : [ruta]),
  })

  const id = `campo-${nombre}`
  const error = fieldState.error?.message
  const rutas = varias ? field.value : [field.value].filter(Boolean)

  function ponerRutas(nuevas) {
    setValue(nombre, varias ? nuevas : (nuevas[0] ?? null), {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  // El botón desaparece: el foco pasa al recuadro para subir.
  function quitarRuta(ruta) {
    ponerRutas(rutas.filter((r) => r !== ruta))
    document.getElementById(id).focus()
  }

  const elementos = rutas.map((ruta, i) => ({
    id: ruta,
    nombre: varias ? t.imagen(i + 1) : etiqueta,
  }))

  return (
    <Campo {...{ id, etiqueta, ayuda, error, obligatorio }} grupo>
      <div className="flex flex-col gap-3">
        <ZonaArchivo
          id={id}
          refInput={field.ref}
          acepta="image/jpeg,image/png,image/webp"
          varias={varias}
          ocupada={ocupado}
          titulo={varias ? t.arrastraVarias : t.arrastraUna}
          detalle={t.detalle}
          alElegir={agregar}
          {...describir(id, ayuda, error)}
        />

        {rutas.length > 0 && (
          <ListaOrdenable
            elementos={elementos}
            alReordenar={ponerRutas}
            className="flex flex-wrap gap-3"
            claseElemento="w-30"
          >
            {(elemento, asa) => (
              <>
                <ImagenRayas
                  src={urlDeRuta(elemento.id)}
                  alt={elemento.nombre}
                  texto={elemento.nombre}
                  className="size-30 rounded-xl"
                />
                <div className="flex">
                  {varias && asa}
                  <button
                    type="button"
                    aria-label={`${t.quitar} ${elemento.nombre}`}
                    onClick={() => quitarRuta(elemento.id)}
                    className="min-h-11 flex-1 cursor-pointer rounded-lg px-2 text-sm font-semibold hover:text-oro"
                  >
                    {t.quitar}
                  </button>
                </div>
              </>
            )}
          </ListaOrdenable>
        )}

        <ListaSubidas subidas={subidas} esImagen alCerrar={quitar} />
      </div>
    </Campo>
  )
}

export default CampoImagenes
