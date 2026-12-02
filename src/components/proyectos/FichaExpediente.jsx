import { AREAS, ESTADOS } from '../../data/proyectos'
import { enIdioma } from '../../lib/enIdioma'
import EtiquetaTipo from './EtiquetaTipo'

const TEXTOS = {
  es: { rol: 'Rol' },
  en: { rol: 'Role' },
}

const CHIP =
  'rounded-full border px-3 py-1 text-[0.8125rem] leading-snug font-bold wrap-anywhere'

// Fila de datos cortos: código, tipo, área, rol, año y estado.
// El borde usa el color del texto: sirve sobre sumi y sobre washi.
function FichaExpediente({ proyecto, idioma }) {
  const { codigo, tipo, area, anio, estado } = proyecto
  const rol = enIdioma(proyecto, 'rol', idioma)
  const datos = [
    AREAS[area]?.[idioma],
    rol && `${TEXTOS[idioma].rol}: ${rol}`,
    anio,
    ESTADOS[estado]?.[idioma] ?? estado,
  ].filter(Boolean)

  return (
    <ul className="flex flex-wrap items-center gap-2 font-titulo">
      {codigo && (
        <li className={`${CHIP} border-sumi bg-bermellon text-sumi`}>
          {codigo}
        </li>
      )}
      <li className="flex empty:hidden">
        <EtiquetaTipo tipo={tipo} idioma={idioma} />
      </li>
      {datos.map((dato) => (
        <li key={dato} className={`${CHIP} border-current/40`}>
          {dato}
        </li>
      ))}
    </ul>
  )
}

export default FichaExpediente
