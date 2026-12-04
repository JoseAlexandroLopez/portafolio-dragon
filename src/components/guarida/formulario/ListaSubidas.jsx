import { IDIOMA } from '../../../data/idiomaPanel'
import { ERRORES_SUBIDA } from '../../../data/textosPanel'
import ImagenRayas from '../../ImagenRayas'
import BarraProgreso from '../BarraProgreso'

const TEXTOS = {
  es: {
    cerrar: 'Cerrar',
    progreso: (n) => `Subiendo ${n}`,
    comprimiendo: 'Comprimiendo',
    subiendo: 'Subiendo',
  },
  en: {
    cerrar: 'Close',
    progreso: (n) => `Uploading ${n}`,
    comprimiendo: 'Compressing',
    subiendo: 'Uploading',
  },
}

function Subida({ subida, esImagen, alCerrar }) {
  const t = TEXTOS[IDIOMA]
  const { nombre, vista, progreso, error } = subida

  if (error) {
    return (
      <li
        role="alert"
        className="w-full rounded-xl border border-bermellon p-3 text-sm"
      >
        <p className="font-semibold wrap-anywhere">{nombre}</p>
        <p>{ERRORES_SUBIDA[error]}</p>
        <button
          type="button"
          onClick={alCerrar}
          className="min-h-11 cursor-pointer rounded-lg px-2 font-semibold hover:text-oro"
        >
          {t.cerrar}
        </button>
      </li>
    )
  }

  // En las imágenes, la primera mitad del progreso es la compresión.
  const fase = esImagen && progreso < 50 ? t.comprimiendo : t.subiendo

  return (
    <li
      className={`flex flex-col gap-2 text-xs text-niebla ${esImagen ? 'w-30' : 'w-full'}`}
    >
      {esImagen ? (
        <ImagenRayas
          src={vista}
          alt=""
          className="size-30 rounded-xl opacity-60"
        />
      ) : (
        <span className="wrap-anywhere">{nombre}</span>
      )}
      <BarraProgreso etiqueta={t.progreso(nombre)} valor={progreso} />
      {fase} {progreso}%
    </li>
  )
}

// Archivos que se están subiendo o que fallaron.
function ListaSubidas({ subidas, esImagen = false, alCerrar }) {
  if (subidas.length === 0) return null

  return (
    <ul className="flex flex-wrap gap-3">
      {subidas.map((subida) => (
        <Subida
          key={subida.id}
          subida={subida}
          esImagen={esImagen}
          alCerrar={() => alCerrar(subida)}
        />
      ))}
    </ul>
  )
}

export default ListaSubidas
