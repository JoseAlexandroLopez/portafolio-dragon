import { IDIOMA } from '../../data/idiomaPanel'
import Boton from '../Boton'
import Aviso from './Aviso'

const TEXTOS = {
  es: {
    cargando: 'Cargando…',
    errorTitulo: 'No pude cargar los datos',
    error: 'Revisa tu conexión e inténtalo otra vez.',
    reintentar: 'Reintentar',
  },
  en: {
    cargando: 'Loading…',
    errorTitulo: 'I could not load the data',
    error: 'Check your connection and try again.',
    reintentar: 'Try again',
  },
}

// Lo que se ve mientras los datos cargan o si fallan. Va con useCarga.
function EstadoCarga({ error, reintentar }) {
  const t = TEXTOS[IDIOMA]

  if (!error) {
    return (
      <p role="status" className="text-lg text-niebla">
        {t.cargando}
      </p>
    )
  }

  return (
    <>
      <Aviso tipo="error" titulo={t.errorTitulo}>
        {t.error}
      </Aviso>
      <Boton onClick={reintentar}>{t.reintentar}</Boton>
    </>
  )
}

export default EstadoCarga
