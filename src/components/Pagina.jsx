import { useEffect } from 'react'
import Etiqueta from './Etiqueta'

// Base de cada página: etiqueta (ícono + "01 · NOMBRE"), título y contenido.
function Pagina({
  icono,
  numero,
  etiqueta,
  titulo,
  tituloPestana = `${titulo} · Alexandro López`,
  papel = false,
  children,
}) {
  useEffect(() => {
    document.title = tituloPestana
  }, [tituloPestana])

  return (
    <div
      className={`flex flex-1 flex-col items-start justify-center gap-6 px-6 py-16 sm:px-16 ${
        papel ? 'bg-washi text-sumi' : ''
      }`}
    >
      <Etiqueta icono={icono} papel={papel}>
        {numero ? `${numero} · ${etiqueta}` : etiqueta}
      </Etiqueta>
      <h1 className="text-[clamp(2.5rem,8vw,5.125rem)] leading-tight font-bold">
        {titulo}
      </h1>
      {children}
    </div>
  )
}

export default Pagina
