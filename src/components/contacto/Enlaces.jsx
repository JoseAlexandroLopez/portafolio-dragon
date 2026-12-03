import { CONTACTO } from '../../data/contacto'
import { canalesDe } from '../../lib/canales'
import { useAjustes } from '../../lib/useDatos'
import { useIdioma } from '../../lib/useIdioma'
import Esqueleto from '../estados/Esqueleto'
import EstadoError from '../estados/EstadoError'

const FILA =
  'flex min-h-14 flex-wrap items-center justify-between gap-x-4 py-3.5'

function Nombre({ children }) {
  return (
    <span className="font-titulo text-[0.8125rem] font-bold tracking-[0.2em] text-niebla uppercase">
      {children}
    </span>
  )
}

// Enlaces de la tabla ajustes. Se editan en la guarida, en Ajustes.
function Enlaces() {
  const idioma = useIdioma()
  const t = CONTACTO[idioma]
  const { data, isPending, isLoadingError, refetch } = useAjustes()

  if (isPending) return <Esqueleto seccion="ajustes" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />

  return (
    <ul
      aria-label={t.enlaces}
      className="w-full max-w-xl divide-y divide-linea border-y border-linea"
    >
      {canalesDe(data?.redes, idioma).map((fila) => (
        <li key={fila.canal}>
          <a
            href={fila.href}
            target={fila.externo ? '_blank' : undefined}
            rel={fila.externo ? 'noreferrer' : undefined}
            className={`${FILA} transition-colors hover:text-oro`}
          >
            <Nombre>{fila.nombre}</Nombre>
            <span className="min-w-0 font-bold wrap-anywhere">
              {fila.texto}
              {fila.externo && (
                <>
                  {' '}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">{t.nuevaPestana}</span>
                </>
              )}
            </span>
          </a>
        </li>
      ))}
      <li className={FILA}>
        <Nombre>{t.desde[0]}</Nombre>
        <span className="font-bold">{t.desde[1]}</span>
      </li>
    </ul>
  )
}

export default Enlaces
