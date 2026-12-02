import { Navigate, Outlet } from 'react-router'
import { RUTAS_GUARIDA } from '../../data/guarida'
import Cargando from './Cargando'

// Solo deja pasar al admin. Cualquier otro caso va a /guarida/entrar.
function RutaAdmin({ estado }) {
  if (estado === 'cargando') return <Cargando />
  if (estado !== 'admin') return <Navigate to={RUTAS_GUARIDA.entrar} replace />
  return <Outlet />
}

export default RutaAdmin
