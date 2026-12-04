import { useState } from 'react'
import Boton from '../../components/Boton'
import Aviso from '../../components/guarida/Aviso'
import BarraProgreso from '../../components/guarida/BarraProgreso'
import EstadoCarga from '../../components/guarida/EstadoCarga'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import ZonaArchivo from '../../components/guarida/ZonaArchivo'
import { IDIOMA } from '../../data/idiomaPanel'
import { ERRORES_SUBIDA } from '../../data/textosPanel'
import { revisarCv, RUTA_CV, subirCv } from '../../lib/archivos'
import { actualizar, leerAjustes } from '../../lib/registros'
import { urlArchivo } from '../../lib/urlArchivo'
import { useCarga } from '../../lib/useCarga'
import { useSalirSinGuardar } from '../../lib/useSalirSinGuardar'

const TEXTOS = {
  es: {
    ver: 'Ver CV actual',
    sinCv: 'Todavía no subiste tu CV.',
    cuidadoTitulo: 'Cualquiera podrá abrir este PDF',
    cuidado:
      'Antes de subirlo, quita tu dirección, fecha de nacimiento, DNI y otros datos personales.',
    arrastra: 'Arrastra tu CV aquí o elígelo',
    detalle: 'PDF de hasta 5 MB',
    elegido: 'Elegiste:',
    reemplaza: 'El CV actual se borrará y quedará este.',
    subir: 'Subir CV',
    reemplazar: 'Reemplazar CV',
    cancelar: 'Cancelar',
    progreso: 'Subiendo el CV',
    listo: 'Listo: tu CV quedó actualizado.',
    errorTitulo: 'No se subió el CV',
    anotarTitulo: 'El PDF se subió, pero falta un paso',
    anotar: 'No pude guardar el cambio en los ajustes. Vuelve a presionar el botón.',
  },
  en: {
    ver: 'View current résumé',
    sinCv: 'You have not uploaded your résumé yet.',
    cuidadoTitulo: 'Anyone will be able to open this PDF',
    cuidado:
      'Before uploading it, remove your address, birth date, ID number and other personal data.',
    arrastra: 'Drag your résumé here or choose it',
    detalle: 'PDF up to 5 MB',
    elegido: 'You chose:',
    reemplaza: 'The current résumé will be deleted and replaced by this one.',
    subir: 'Upload résumé',
    reemplazar: 'Replace résumé',
    cancelar: 'Cancel',
    progreso: 'Uploading the résumé',
    listo: 'Done: your résumé is up to date.',
    errorTitulo: 'The résumé was not uploaded',
    anotarTitulo: 'The PDF was uploaded, but one step is missing',
    anotar: 'I could not save the change in the settings. Press the button again.',
  },
}

// Siempre es el mismo archivo. El ?v= cambia con cada subida,
// así el navegador no muestra el CV viejo que tenía guardado.
function urlCv({ cv_path, updated_at }) {
  return cv_path && `${urlArchivo('cv', cv_path)}?v=${Date.parse(updated_at)}`
}

function Cv({ titulo }) {
  const t = TEXTOS[IDIOMA]
  const { datos, error, cambiar, reintentar } = useCarga(leerAjustes)
  const [archivo, setArchivo] = useState(null)
  const [progreso, setProgreso] = useState(null)
  const [fallo, setFallo] = useState(null)
  const [listo, setListo] = useState(false)

  const subiendo = progreso !== null
  useSalirSinGuardar(subiendo)

  async function elegir([elegido]) {
    if (!elegido) return
    setListo(false)
    setFallo(null)
    setArchivo(null)
    try {
      await revisarCv(elegido)
      setArchivo(elegido)
    } catch (e) {
      setFallo(e.tipo ?? 'pdf')
    }
  }

  async function subir() {
    if (subiendo) return
    setFallo(null)
    setProgreso(0)
    try {
      await subirCv(archivo, setProgreso)
    } catch (e) {
      setFallo(e.tipo ?? 'subida')
      setProgreso(null)
      return
    }

    const anotado = await actualizar('ajustes', datos.id, { cv_path: RUTA_CV })
    setProgreso(null)
    if (anotado.error) {
      setFallo('anotar')
      return
    }
    cambiar(() => anotado.datos)
    setArchivo(null)
    setListo(true)
  }

  if (!datos) {
    return (
      <PaginaPanel titulo={titulo}>
        <EstadoCarga error={error} reintentar={reintentar} />
      </PaginaPanel>
    )
  }

  const actual = urlCv(datos)

  return (
    <PaginaPanel titulo={titulo}>
      <p role="status" className={listo ? 'font-bold text-oro' : 'sr-only'}>
        {listo && t.listo}
      </p>
      {fallo && (
        <Aviso
          tipo="error"
          titulo={fallo === 'anotar' ? t.anotarTitulo : t.errorTitulo}
        >
          {fallo === 'anotar' ? t.anotar : ERRORES_SUBIDA[fallo]}
        </Aviso>
      )}

      <div className="flex w-full max-w-2xl flex-col gap-5 rounded-[14px] border border-linea bg-sumi-2 p-5 sm:p-6.5">
        {actual ? (
          <Boton
            variante="secundario"
            href={actual}
            target="_blank"
            rel="noreferrer"
            className="self-start"
          >
            {t.ver} <span aria-hidden="true">↗</span>
          </Boton>
        ) : (
          <p>{t.sinCv}</p>
        )}

        <div className="border-l-2 border-oro pl-3">
          <p className="font-semibold">{t.cuidadoTitulo}</p>
          <p className="text-sm text-niebla">{t.cuidado}</p>
        </div>

        <ZonaArchivo
          id="archivo-cv"
          acepta="application/pdf"
          ocupada={subiendo}
          titulo={t.arrastra}
          detalle={t.detalle}
          alElegir={elegir}
        />

        {archivo && (
          <div className="flex flex-col gap-3">
            <p className="wrap-anywhere">
              {t.elegido} <strong>{archivo.name}</strong>
            </p>
            {actual && <p className="text-sm text-niebla">{t.reemplaza}</p>}
            {subiendo && (
              <>
                <BarraProgreso etiqueta={t.progreso} valor={progreso} />
                <p className="text-sm text-niebla">
                  {t.progreso} {progreso}%
                </p>
              </>
            )}
            <div className="flex flex-wrap gap-3">
              <Boton aria-disabled={subiendo} onClick={subir}>
                {actual ? t.reemplazar : t.subir}
              </Boton>
              {!subiendo && (
                <Boton variante="secundario" onClick={() => setArchivo(null)}>
                  {t.cancelar}
                </Boton>
              )}
            </div>
          </div>
        )}
      </div>
    </PaginaPanel>
  )
}

export default Cv
