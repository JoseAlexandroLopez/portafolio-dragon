import { useEffect, useId, useRef } from 'react'
import Icono from './Icono'

// Ventana sobre la página. Se cierra con Esc, con la X o tocando afuera, y el foco
// vuelve a donde estaba: lo hace el <dialog>. "className" le da el ancho.
function Ventana({ titulo, cerrar, alCerrar, className = '', children }) {
  const ventana = useRef(null)
  const idTitulo = useId()

  useEffect(() => {
    if (!ventana.current.open) ventana.current.showModal()
  }, [])

  return (
    <dialog
      ref={ventana}
      tabIndex={-1}
      aria-labelledby={idTitulo}
      onClose={alCerrar}
      // Un clic en el fondo oscuro llega al propio <dialog>.
      onClick={({ target }) => {
        if (target === ventana.current) ventana.current.close()
      }}
      className="m-auto max-h-[calc(100dvh-1rem)] max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain rounded-[20px] border border-linea bg-sumi text-washi outline-none! backdrop:bg-sumi/85 motion-safe:animate-aparecer"
    >
      <div className={`flex max-w-full flex-col gap-3 p-4 ${className}`}>
        <div className="flex items-center justify-between gap-3">
          <h2
            id={idTitulo}
            className="line-clamp-2 min-w-0 text-lg leading-tight font-bold wrap-anywhere"
          >
            {titulo}
          </h2>
          <button
            type="button"
            aria-label={cerrar}
            onClick={() => ventana.current.close()}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-piedra hundible hover:border-bermellon"
          >
            <Icono nombre="cerrar" tamano={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export default Ventana
