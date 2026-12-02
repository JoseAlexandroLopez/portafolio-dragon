import { Route, Routes } from 'react-router'
import EditarRegistro from './EditarRegistro'
import ListaRegistros from './ListaRegistros'
import PanelNoEncontrado from './PanelNoEncontrado'

// Lista + crear + editar de una sección del panel.
function SeccionPanel({ seccion, titulo, ruta }) {
  const padre = { ruta, nombre: titulo }

  return (
    <Routes>
      <Route
        index
        element={
          <ListaRegistros seccion={seccion} titulo={titulo} ruta={ruta} />
        }
      />
      <Route
        path="nuevo"
        element={<EditarRegistro key="nuevo" seccion={seccion} padre={padre} />}
      />
      <Route
        path=":id"
        element={<EditarRegistro key="editar" seccion={seccion} padre={padre} />}
      />
      <Route path="*" element={<PanelNoEncontrado />} />
    </Routes>
  )
}

export default SeccionPanel
