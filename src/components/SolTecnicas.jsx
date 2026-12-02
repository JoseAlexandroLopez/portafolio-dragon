import { useId, useState } from 'react'
import { rutaProyecto } from '../data/secciones'
import { enIdioma } from '../lib/enIdioma'
import { useHabilidades } from '../lib/useDatos'
import { useIdioma } from '../lib/useIdioma'
import Boton from './Boton'
import EstadoError from './estados/EstadoError'
import EstadoVacio from './estados/EstadoVacio'
import Esqueleto from './estados/Esqueleto'
import Icono from './Icono'
import Sol from './Sol'
import TarjetaHabilidad from './TarjetaHabilidad'

const TEXTOS = {
  es: { anterior: 'Anterior', siguiente: 'Siguiente' },
  en: { anterior: 'Previous', siguiente: 'Next' },
}

// Una llama por área, en el orden del panel. Si un área tiene varias
// habilidades, su llama mide lo que la más profunda. Sin nivel queda en 0.
function porArea(habilidades) {
  const grupos = new Map()
  for (const habilidad of habilidades) {
    const grupo = grupos.get(habilidad.area) ?? []
    grupos.set(habilidad.area, [...grupo, habilidad])
  }
  return [...grupos].map(([area, lista]) => ({
    area,
    habilidades: lista,
    profundidad: Math.max(...lista.map((h) => h.profundidad ?? 0)),
  }))
}

// Proyectos publicados donde apliqué estas habilidades, sin repetir.
function proyectosDe(habilidades, idioma) {
  const proyectos = new Map()
  for (const { proyecto } of habilidades) {
    if (proyecto) proyectos.set(proyecto.slug, proyecto)
  }
  return [...proyectos.values()].map((proyecto) => ({
    clave: proyecto.slug,
    nombre: enIdioma(proyecto, 'titulo', idioma),
    ruta: rutaProyecto(proyecto.slug),
  }))
}

const dosCifras = (n) => String(n).padStart(2, '0')

function Tecnicas({ areas }) {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const id = useId()
  const idPanel = `${id}-panel`
  const idDe = (i) => `${id}-area-${i}`
  const [actual, setActual] = useState(0)
  const total = areas.length
  // Por si al actualizar los datos quedan menos áreas.
  const elegida = actual % total
  const { area, habilidades } = areas[elegida]

  const mover = (pasos) => setActual((elegida + pasos + total) % total)

  // Las flechas también sirven con el foco en Anterior o Siguiente.
  function alPresionarTecla(evento) {
    if (evento.key === 'ArrowRight') mover(1)
    else if (evento.key === 'ArrowLeft') mover(-1)
  }

  return (
    <div className="grid w-full max-w-7xl grid-cols-1 items-start gap-12 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:gap-16">
      {/* En pantallas anchas usa parte del margen izquierdo. */}
      <div className="lg:-ml-16">
        <Sol
          areas={areas}
          elegida={elegida}
          alElegir={setActual}
          idDe={idDe}
          idPanel={idPanel}
        />
      </div>
      <div
        id={idPanel}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={idDe(elegida)}
        className="min-w-0 rounded-[14px]"
      >
        <TarjetaHabilidad
          key={area}
          habilidades={habilidades}
          proyectos={proyectosDe(habilidades, idioma)}
          idioma={idioma}
          nivel="h2"
          rotulo={`${dosCifras(elegida + 1)} / ${dosCifras(total)}`}
        />
        {total > 1 && (
          <div
            onKeyDown={alPresionarTecla}
            className="mt-5 flex justify-between gap-3"
          >
            <Boton variante="secundario" onClick={() => mover(-1)}>
              <Icono nombre="anterior" /> {t.anterior}
            </Boton>
            <Boton onClick={() => mover(1)}>
              {t.siguiente} <Icono nombre="siguiente" />
            </Boton>
          </div>
        )}
      </div>
    </div>
  )
}

// Contenido de la página Habilidades.
function SolTecnicas() {
  const { data, isPending, isLoadingError, refetch } = useHabilidades()

  if (isPending) return <Esqueleto seccion="habilidades" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="habilidades" />
  return <Tecnicas areas={porArea(data)} />
}

export default SolTecnicas
