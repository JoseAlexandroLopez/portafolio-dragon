import { useTextos } from '../../lib/useIdioma'
import Boton from '../Boton'

// Se muestra cuando una sección no se pudo cargar.
// "alReintentar" es el refetch de los hooks de useDatos.js.
// "titulo" es la etiqueta de su título: 'h1' si ocupa toda la página.
function EstadoError({ alReintentar, titulo: Titulo = 'p' }) {
  const t = useTextos().estados.error

  function reintentar({ currentTarget }) {
    // El botón desaparece: el foco se queda en la sección.
    currentTarget.closest('[tabindex="-1"]')?.focus({ preventScroll: true })
    alReintentar()
  }

  return (
    <div
      role="alert"
      className="flex w-full max-w-xl flex-col items-start gap-4 rounded-[14px] border border-bermellon p-6"
    >
      <div>
        <Titulo className="font-titulo text-xl font-semibold">{t.titulo}</Titulo>
        <p className="mt-1">{t.texto}</p>
      </div>
      <Boton onClick={reintentar}>{t.reintentar}</Boton>
    </div>
  )
}

export default EstadoError
