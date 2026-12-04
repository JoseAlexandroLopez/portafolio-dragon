import { useRef } from 'react'
import { Link } from 'react-router'
import { RECORRIDO } from '../../data/inicio'
import { SECCIONES } from '../../data/secciones'
import { TOTAL_SECRETOS } from '../../data/secretos'
import { useTextos } from '../../lib/useIdioma'
import { reiniciarSecretos, useLeyenda, useSecretos } from '../../lib/useSecretos'
import Aparece from '../Aparece'
import Bloque from '../Bloque'
import Boton from '../Boton'
import Icono from '../Icono'
import Rombos from '../Rombos'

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
    nota: 'text-niebla',
  },
  leyenda: {
    caja: 'border-oro bg-oro text-sumi [--foco:var(--color-sumi)]',
    icono: '',
    rotulo: '',
    nota: '',
  },
}

// Con "ruta" es un enlace.
function Escama({ ruta, icono, rotulo, titulo, nota, color, children }) {
  const estilos = COLORES[color]
  const clases = `${ESCAMA} ${estilos.caja}`
  const contenido = (
    <>
      <Icono
        nombre={icono}
        tamano={34}
        className={`transition-[scale] duration-120 ease-out motion-safe:group-active:scale-85 ${estilos.icono}`}
      />
      <span className="flex min-w-0 flex-col gap-1.5">
        <span
          className={`text-xs font-bold tracking-[0.2em] uppercase ${estilos.rotulo}`}
        >
          {rotulo}
        </span>
        <span className="text-[1.1875rem] font-bold">{titulo}</span>
        {nota && (
          <span className={`font-texto text-sm ${estilos.nota}`}>{nota}</span>
        )}
        {children}
      </span>
    </>
  )

  if (!ruta) return <div className={clases}>{contenido}</div>
  return (
    <Link
      to={ruta}
      className={`${clases} group -outline-offset-6! transition-colors`}
    >
      {contenido}
    </Link>
  )
}

// Cuántos secretos se encontraron. Con todos, se pueden reiniciar.
function EscamaSecretos() {
  const t = useTextos().secretos.tarjeta
  const hallados = useSecretos().length
  const leyenda = useLeyenda()
  const marco = useRef(null)

  function reiniciar() {
    reiniciarSecretos()
    // El botón desaparece: el foco se queda en la tarjeta.
    marco.current.focus({ preventScroll: true })
  }

  return (
    <div ref={marco} tabIndex={-1} className="size-full">
      <Escama
        icono="ojo"
        rotulo={leyenda ? t.leyenda : t.rotulo}
        titulo={(leyenda ? t.todos : t.pregunta)(TOTAL_SECRETOS)}
        nota={t.llevas(hallados, TOTAL_SECRETOS)}
        color={leyenda ? 'leyenda' : 'oro'}
      >
        <span className={`mt-1.5 ${leyenda ? '' : 'text-oro'}`}>
          <Rombos />
        </span>
        {leyenda && (
          <Boton
            variante="oscuro"
            onClick={reiniciar}
            className="mt-2 self-start px-4 text-sm"
          >
            {t.reiniciar}
          </Boton>
        )}
      </Escama>
    </div>
  )
}

// Una escama por sección y, al final, los secretos encontrados.
function Recorrido() {
  const textos = useTextos()
  const t = textos.inicio.recorrido

  return (
    <Bloque
      nivel="h2"
      icono={SECCIONES.inicio.icono}
      etiqueta={t.etiqueta}
      titulo={t.titulo}
    >
      <ul className="grid w-full max-w-7xl grid-cols-1 gap-4 min-[30rem]:grid-cols-2 xl:grid-cols-4">
        {RECORRIDO.map((id, i) => {
          const { ruta, icono, numero } = SECCIONES[id]
          return (
            <Aparece como="li" key={id} espera={(i % 4) * 0.06}>
              <Escama
                ruta={ruta}
                icono={icono}
                rotulo={`${numero} · ${textos.secciones[id].nombre}`}
                titulo={t.escamas[id]}
                color={i === 0 ? 'bermellon' : 'sumi'}
              />
            </Aparece>
          )
        })}
        <Aparece como="li" espera={(RECORRIDO.length % 4) * 0.06}>
          <EscamaSecretos />
        </Aparece>
      </ul>
    </Bloque>
  )
}

export default Recorrido
