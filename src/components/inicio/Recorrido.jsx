import { Link } from 'react-router'
import { RECORRIDO } from '../../data/inicio'
import { SECCIONES } from '../../data/secciones'
import { useIdioma } from '../../lib/useIdioma'
import { TOTAL_SECRETOS, useSecretos } from '../../lib/useSecretos'
import Bloque from '../Bloque'
import Icono from '../Icono'

const TEXTOS = {
  es: {
    etiqueta: 'El recorrido',
    titulo: 'Recorre al dragón, escama por escama.',
    secretos: 'Secretos',
    pregunta: (total) => `¿Encontraste los ${total}?`,
    llevas: (n, total) => `Llevas ${n} de ${total}`,
  },
  en: {
    etiqueta: 'The tour',
    titulo: 'Walk the dragon, scale by scale.',
    secretos: 'Secrets',
    pregunta: (total) => `Did you find all ${total}?`,
    llevas: (n, total) => `You have ${n} of ${total}`,
  },
}

const ESCAMA =
  'flex size-full items-center gap-4 border p-5 pb-7 font-titulo leading-tight [clip-path:polygon(0_0,100%_0,100%_72%,86%_100%,0_100%)] min-[30rem]:flex-col min-[30rem]:items-start min-[30rem]:gap-3.5 min-[30rem]:p-6 min-[30rem]:pb-8'

// La primera va en bermellón: las habilidades son lo más importante.
const COLORES = {
  bermellon: {
    caja: 'border-bermellon bg-bermellon text-sumi [--foco:var(--color-sumi)] hover:border-oro hover:bg-oro',
    icono: '',
    rotulo: '',
  },
  sumi: {
    caja: 'border-linea bg-sumi-2 hover:border-bermellon',
    icono: 'text-bermellon',
    rotulo: 'text-niebla',
  },
  oro: {
    caja: 'border-dashed border-oro',
    icono: 'text-oro',
    rotulo: 'text-oro',
  },
}

// Con "ruta" es un enlace.
function Escama({ ruta, icono, rotulo, titulo, nota, color }) {
  const estilos = COLORES[color]
  const clases = `${ESCAMA} ${estilos.caja}`
  const contenido = (
    <>
      <Icono nombre={icono} tamano={34} className={estilos.icono} />
      <span className="flex min-w-0 flex-col gap-1.5">
        <span
          className={`text-xs font-bold tracking-[0.2em] uppercase ${estilos.rotulo}`}
        >
          {rotulo}
        </span>
        <span className="text-[1.1875rem] font-bold">{titulo}</span>
        {nota && <span className="text-sm text-niebla">{nota}</span>}
      </span>
    </>
  )

  if (!ruta) return <div className={clases}>{contenido}</div>
  return (
    <Link to={ruta} className={`${clases} -outline-offset-6! transition-colors`}>
      {contenido}
    </Link>
  )
}

// Una escama por sección y, al final, los secretos encontrados.
function Recorrido() {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const hallados = useSecretos().length

  return (
    <Bloque
      nivel="h2"
      icono={SECCIONES.inicio.icono}
      etiqueta={t.etiqueta}
      titulo={t.titulo}
    >
      <ul className="grid w-full max-w-7xl grid-cols-1 gap-4 min-[30rem]:grid-cols-2 xl:grid-cols-4">
        {RECORRIDO.map(({ id, titulo }, i) => {
          const { ruta, icono, numero, nombre } = SECCIONES[id]
          return (
            <li key={id}>
              <Escama
                ruta={ruta}
                icono={icono}
                rotulo={`${numero} · ${nombre[idioma]}`}
                titulo={titulo[idioma]}
                color={i === 0 ? 'bermellon' : 'sumi'}
              />
            </li>
          )
        })}
        <li>
          <Escama
            icono="ojo"
            rotulo={t.secretos}
            titulo={t.pregunta(TOTAL_SECRETOS)}
            nota={t.llevas(hallados, TOTAL_SECRETOS)}
            color="oro"
          />
        </li>
      </ul>
    </Bloque>
  )
}

export default Recorrido
