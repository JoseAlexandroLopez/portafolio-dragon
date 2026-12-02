import { useIdioma } from '../../lib/useIdioma'
import Boton from '../Boton'

const TEXTOS = {
  es: {
    titulo: 'El dragón perdió la señal',
    texto: 'No pude cargar esta parte. Revisa tu conexión e inténtalo otra vez.',
    reintentar: 'Reintentar',
  },
  en: {
    titulo: 'The dragon lost its signal',
    texto: 'I could not load this part. Check your connection and try again.',
    reintentar: 'Try again',
  },
}

// Se muestra cuando una sección no se pudo cargar.
// "alReintentar" es el refetch de los hooks de useDatos.js.
function EstadoError({ alReintentar }) {
  const t = TEXTOS[useIdioma()]

  return (
    <div
      role="alert"
      className="flex w-full max-w-xl flex-col items-start gap-4 rounded-[14px] border border-bermellon p-6"
    >
      <div>
        <p className="font-titulo text-xl font-semibold">{t.titulo}</p>
        <p className="mt-1">{t.texto}</p>
      </div>
      <Boton onClick={() => alReintentar()}>{t.reintentar}</Boton>
    </div>
  )
}

export default EstadoError
