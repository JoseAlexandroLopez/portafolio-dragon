import { useEffect } from 'react'
import { SECRETOS } from '../../data/secretos'
import { useEnPantalla } from '../../lib/useEnPantalla'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import { descubrirSecreto } from '../../lib/useSecretos'
import Aparece from '../Aparece'
import TarjetaEtapa from '../TarjetaEtapa'

const PUNTO =
  'relative pl-8 before:absolute before:top-7 before:-left-[7px] before:size-3 before:rotate-45'

// El camino como lista: en el celular y para quien pidió menos movimiento.
function ListaEtapas({ etapas }) {
  const idioma = useIdioma()
  const { meta } = useTextos().trayectoria
  const [final, vista] = useEnPantalla()

  useEffect(() => {
    if (vista) descubrirSecreto(SECRETOS.camino)
  }, [vista])

  return (
    <div className="w-full max-w-3xl">
      <ol className="ml-2 flex flex-col gap-4 border-l-2 border-linea">
        {etapas.map((etapa) => (
          <Aparece
            como="li"
            key={etapa.id}
            className={`${PUNTO} before:bg-bermellon`}
          >
            <TarjetaEtapa etapa={etapa} idioma={idioma} nivel="h2" />
          </Aparece>
        ))}
        <li
          ref={final}
          className={`${PUNTO} before:border-2 before:border-niebla before:bg-sumi`}
        >
          <div className="rounded-[14px] border border-dashed border-piedra p-5 sm:px-7">
            <p className="font-titulo text-xs font-bold tracking-[0.14em] text-niebla uppercase">
              {meta.rotulo}
            </p>
            <h2 className="mt-1.5 text-xl leading-tight font-bold">
              {meta.titulo}
            </h2>
          </div>
        </li>
      </ol>
    </div>
  )
}

export default ListaEtapas
