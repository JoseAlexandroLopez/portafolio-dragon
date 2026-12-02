import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Cargando from './components/guarida/Cargando'
import Layout from './components/Layout'
import { SECCIONES } from './data/secciones'
import Contacto from './pages/Contacto'
import Flox from './pages/Flox'
import FueraDelCodigo from './pages/FueraDelCodigo'
import Habilidades from './pages/Habilidades'
import Inicio from './pages/Inicio'
import NoEncontrada from './pages/NoEncontrada'
import Proyectos from './pages/Proyectos'
import SobreMi from './pages/SobreMi'
import Trayectoria from './pages/Trayectoria'

// El panel se descarga aparte: quien visita el portafolio no lo necesita.
const Guarida = lazy(() => import('./pages/guarida/Guarida'))

function App() {
  return (
    <Routes>
      <Route
        path="/guarida/*"
        element={
          <Suspense fallback={<Cargando />}>
            <Guarida />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route path={SECCIONES.inicio.ruta} element={<Inicio />} />
        <Route path={SECCIONES.sobreMi.ruta} element={<SobreMi />} />
        <Route path={SECCIONES.habilidades.ruta} element={<Habilidades />} />
        <Route path={SECCIONES.proyectos.ruta} element={<Proyectos />} />
        <Route path={SECCIONES.trayectoria.ruta} element={<Trayectoria />} />
        <Route path={SECCIONES.flox.ruta} element={<Flox />} />
        <Route
          path={SECCIONES.fueraDelCodigo.ruta}
          element={<FueraDelCodigo />}
        />
        <Route path={SECCIONES.contacto.ruta} element={<Contacto />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
