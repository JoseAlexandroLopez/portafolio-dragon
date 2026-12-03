import { FLOX, LINEAS } from '../../data/flox'
import { useIdioma } from '../../lib/useIdioma'
import Icono from '../Icono'

// Al tocar el nombre se abre el detalle. Es un <details>: funciona con el teclado.
function Servicio({ servicio, abierto }) {
  const idioma = useIdioma()

  return (
    <li className="border-t border-linea">
      <details open={abierto} className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2.5 leading-snug font-bold transition-colors hover:text-oro [&::-webkit-details-marker]:hidden">
          {servicio.nombre[idioma]}
          <Icono
            nombre="desplegar"
            tamano={20}
            className="text-oro transition-transform group-open:rotate-180"
          />
        </summary>
        <p className="pb-4">{servicio.texto[idioma]}</p>
      </details>
    </li>
  )
}

function Linea({ linea }) {
  const idioma = useIdioma()
  const { nombre, icono, pronto, servicios } = linea

  return (
    <li
      className={`flex flex-col gap-4 rounded-[14px] border bg-sumi-2 p-6 ${
        pronto ? 'border-dashed border-oro' : 'border-linea'
      }`}
    >
      <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2">
        <Icono nombre={icono} tamano={30} className="text-bermellon" />
        <h3 className="text-xl leading-tight font-bold">{nombre}</h3>
        {pronto && (
          <p className="rounded-full border-2 border-dashed border-oro px-3 py-1 font-titulo text-[0.8125rem] leading-snug font-bold text-oro">
            {pronto[idioma]}
          </p>
        )}
      </div>
      <ul>
        {servicios.map((servicio) => (
          <Servicio
            key={servicio.nombre.es}
            servicio={servicio}
            abierto={servicios.length === 1}
          />
        ))}
      </ul>
    </li>
  )
}

// Las tres líneas de FLOX con sus servicios.
function Lineas() {
  const t = FLOX[useIdioma()].lineas

  return (
    <div className="flex w-full max-w-7xl flex-col gap-6">
      <p className="max-w-2xl text-lg">{t.intro}</p>
      <ul className="grid items-start gap-5 lg:grid-cols-3">
        {LINEAS.map((linea) => (
          <Linea key={linea.nombre} linea={linea} />
        ))}
      </ul>
      <p className="text-lg">{t.nota}</p>
    </div>
  )
}

export default Lineas
