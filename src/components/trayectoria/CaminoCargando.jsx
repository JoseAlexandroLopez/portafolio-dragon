import Esqueleto from '../estados/Esqueleto'

// Guarda el alto del camino: así lo de abajo (#certificados) no se mueve al cargar.
function CaminoCargando() {
  return (
    <div className="flex min-h-160 w-full items-center">
      <Esqueleto seccion="trayectoria" />
    </div>
  )
}

export default CaminoCargando
