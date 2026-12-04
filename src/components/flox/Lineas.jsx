import { LINEAS } from '../../data/flox'
import { useTextos } from '../../lib/useIdioma'
import Aparece from '../Aparece'
import Icono from '../Icono'

// Al tocar el nombre se abre el detalle. Es un <details>: funciona con el teclado.
function Servicio({ servicio, abierto }) {
  return (
    <li className="border-t border-linea">
      <details open={abierto} className="group">
        <summary className="my-1 flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2.5 leading-snug font-bold transition-colors hover:text-oro [&::-webkit-details-marker]:hidden">
          {servicio.nombre}
          <Icono
            nombre="desplegar"
            tamano={20}
            className="text-oro transition-transform group-open:rotate-180"
          />
        </summary>
        <p className="pb-4">{servicio.texto}</p>
      </details>
    </li>
  )
}

function Linea({ linea, espera }) {
  const t = useTextos().flox.lineas
  const { id, nombre, icono, pronto } = linea
  const servicios = t.servicios[id]

  return (
    <Aparece
      como="li"
      espera={espera}
      className={`flex flex-col gap-4 rounded-[14px] border bg-sumi-2 p-6 ${
        pronto ? 'border-dashed border-oro' : 'border-linea'
      }`}
    >
      <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2">
        <Icono nombre={icono} tamano={30} className="text-bermellon" />
        <h3 className="text-xl leading-tight font-bold">{nombre}</h3>
        {pronto && (
          <p className="rounded-full border-2 border-dashed border-oro px-3 py-1 font-titulo text-[0.8125rem] leading-snug font-bold text-oro">
            {t.pronto}
          </p>
        )}
      </div>
      <ul>
        {servicios.map((servicio, i) => (
          <Servicio
            key={i}
            servicio={servicio}
            abierto={servicios.length === 1}
          />
        ))}
      </ul>
    </Aparece>
  )
}

// Las tres líneas de FLOX con sus servicios.
function Lineas() {
  const t = useTextos().flox.lineas

  return (
    <div className="flex w-full max-w-7xl flex-col gap-6">
      <p className="max-w-2xl text-lg">{t.intro}</p>
      <ul className="grid items-start gap-5 lg:grid-cols-3">
        {LINEAS.map((linea, i) => (
          <Linea key={linea.id} linea={linea} espera={i * 0.06} />
        ))}
      </ul>
      <p className="text-lg">{t.nota}</p>
    </div>
  )
}

export default Lineas
