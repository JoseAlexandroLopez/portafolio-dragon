import { Route, Routes } from 'react-router'
import LayoutGuarida from '../../components/guarida/LayoutGuarida'
import RutaAdmin from '../../components/guarida/RutaAdmin'
import { RUTAS_GUARIDA, SECCIONES_PANEL } from '../../data/guarida'
import { IDIOMA } from '../../data/idiomaPanel'
import { useSesion } from '../../lib/useSesion'
import Ajustes from './Ajustes'
import Cv from './Cv'
import Entrar from './Entrar'
import Mensajes from './Mensajes'
import PanelNoEncontrado from './PanelNoEncontrado'
import Resumen from './Resumen'
import SeccionPanel from './SeccionPanel'
import { certificados } from './secciones/certificados'
import { fotos } from './secciones/fotos'
import { habilidades } from './secciones/habilidades'
import { hobbies } from './secciones/hobbies'
import { obras } from './secciones/obras'
import { proyectos } from './secciones/proyectos'
import { trayectoria } from './secciones/trayectoria'
import { videos } from './secciones/videos'

// Secciones con lista y formulario.
const SECCIONES_LISTAS = {
  '/guarida/proyectos': proyectos,
  '/guarida/habilidades': habilidades,
  '/guarida/trayectoria': trayectoria,
  '/guarida/certificados': certificados,
  '/guarida/fotos': fotos,
  '/guarida/arte': obras,
  '/guarida/videos': videos,
  '/guarida/hobbies': hobbies,
}

// Secciones de una sola página.
const PAGINAS = {
  [RUTAS_GUARIDA.panel]: Resumen,
  [RUTAS_GUARIDA.mensajes]: Mensajes,
  '/guarida/cv': Cv,
  '/guarida/ajustes': Ajustes,
}

function paginaDe(ruta, titulo) {
  const seccion = SECCIONES_LISTAS[ruta]
  if (seccion) {
    return <SeccionPanel seccion={seccion} titulo={titulo} ruta={ruta} />
  }
  const Pagina = PAGINAS[ruta]
  return <Pagina titulo={titulo} />
}

// Todo lo que empieza con /guarida. Lo que está dentro de RutaAdmin es solo para el admin.
function Guarida() {
  const { estado, reintentar } = useSesion()

  return (
    <>
      {/* React la sube al <head> mientras se esté dentro de /guarida. */}
      <meta name="robots" content="noindex" />
      <Routes>
        <Route
          path="entrar"
          element={<Entrar estado={estado} reintentar={reintentar} />}
        />
        <Route element={<RutaAdmin estado={estado} />}>
          <Route element={<LayoutGuarida />}>
            {SECCIONES_PANEL.map(({ ruta, nombre }) => {
              // Estas rutas cuelgan de /guarida, así que van sin ese comienzo.
              const path = ruta.slice(RUTAS_GUARIDA.panel.length + 1)
              return (
                <Route
                  key={ruta}
                  path={SECCIONES_LISTAS[ruta] ? `${path}/*` : path}
                  element={paginaDe(ruta, nombre[IDIOMA])}
                />
              )
            })}
            <Route path="*" element={<PanelNoEncontrado />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default Guarida
