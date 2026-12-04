import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Cargando from './components/guarida/Cargando'
import Layout from './components/Layout'
import { SECCIONES } from './data/secciones'
import ProveedorIdioma from './i18n/ProveedorIdioma'
import { PAGINAS } from './lib/paginas'
import { useScrollSuave } from './lib/useScrollSuave'

// El panel se descarga aparte: quien visita el portafolio no lo necesita.
const Guarida = lazy(() => import('./pages/guarida/Guarida'))

function App() {
  useScrollSuave()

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
      <Route
        element={
          <ProveedorIdioma>
            <Layout />
          </ProveedorIdioma>
        }
      >
        <Route path={SECCIONES.inicio.ruta} element={<PAGINAS.inicio />} />
        <Route
          path="/sobre-mi"
          element={<Navigate to={SECCIONES.sobreMi.ruta} replace />}
        />
        <Route
          path={SECCIONES.habilidades.ruta}
          element={<PAGINAS.habilidades />}
        />
        <Route path={SECCIONES.proyectos.ruta} element={<PAGINAS.proyectos />} />
        <Route
          path={`${SECCIONES.proyectos.ruta}/:slug`}
          element={<PAGINAS.proyecto />}
        />
        <Route
          path={SECCIONES.trayectoria.ruta}
          element={<PAGINAS.trayectoria />}
        />
        <Route path={SECCIONES.flox.ruta} element={<PAGINAS.flox />} />
        <Route
          path={SECCIONES.fueraDelCodigo.ruta}
          element={<PAGINAS.fueraDelCodigo />}
        />
        <Route path={SECCIONES.contacto.ruta} element={<PAGINAS.contacto />} />
        <Route path="*" element={<PAGINAS.noEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
