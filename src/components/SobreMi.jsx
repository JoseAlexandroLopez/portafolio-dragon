import { SECCIONES } from '../data/secciones'
import { SOBRE_MI } from '../data/sobreMi'
import { useIdioma } from '../lib/useIdioma'
import Bloque from './Bloque'
import MesaFotos from './MesaFotos'

const ETIQUETA = 'font-titulo text-xs font-bold tracking-[0.22em] uppercase'

function DatosRapidos({ datos, curioso }) {
  return (
    <dl className="grid w-full grid-cols-2 gap-3">
      {datos.map(({ nombre, valor }) => (
        <div
          key={nombre}
          className="rounded-xl border border-sumi/20 bg-washi-2 p-3.5 sm:px-4.5 sm:py-4"
        >
          <dt className={`${ETIQUETA} text-piedra`}>{nombre}</dt>
          <dd className="mt-1.5 font-titulo leading-tight font-bold text-balance sm:text-lg">
            {valor}
          </dd>
        </div>
      ))}
      <div className="col-span-2 rounded-xl border-2 border-dashed border-bermellon-osc p-3.5 sm:px-4.5 sm:py-4">
        <dt className={`${ETIQUETA} text-bermellon-osc`}>{curioso.nombre}</dt>
        <dd className="mt-1.5 text-[1.0625rem] leading-normal">
          {curioso.valor}
        </dd>
      </div>
    </dl>
  )
}

// Sección dentro de Inicio: /#sobre-mi
function SobreMi() {
  const idioma = useIdioma()
  const { ancla, icono, nombre, titulo, papel } = SECCIONES.sobreMi
  const { bio, datos, curioso } = SOBRE_MI[idioma]

  return (
    <Bloque
      id={ancla}
      nivel="h2"
      icono={icono}
      etiqueta={nombre[idioma]}
      titulo={titulo[idioma]}
      papel={papel}
      lado={<MesaFotos lugar="sobre_mi" />}
    >
      <div className="flex max-w-2xl flex-col gap-4 text-lg text-linea">
        {bio.map((parrafo) => (
          <p key={parrafo}>{parrafo}</p>
        ))}
      </div>
      <DatosRapidos datos={datos} curioso={curioso} />
    </Bloque>
  )
}

export default SobreMi
