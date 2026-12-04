import { useEffect, useRef } from 'react'
import { useTextos } from '../../lib/useIdioma'
import Boton from '../Boton'
import Sello from '../certificados/Sello'

// La carta se vuelve un sobre cerrado con el sello AL.
// Va encima del formulario, que guarda su sitio: así la página no salta.
function CartaEntregada({ nombre, correo, alEscribirOtra }) {
  const t = useTextos().contacto.entregada
  const sobre = useRef(null)
  const titulo = useRef(null)

  // El formulario ya no está: el foco va al aviso, para que se lea en voz alta.
  useEffect(() => {
    titulo.current.focus({ preventScroll: true })
    sobre.current.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [])

  return (
    <div className="col-start-1 row-start-1 min-w-0 overflow-hidden rounded-md">
      <div ref={sobre} className="scroll-mt-24 scroll-mb-20">
        <div className="relative h-60 sm:h-68">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="size-full"
          >
            <path
              d="M0 0 50 100 100 0"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              className="stroke-sumi"
            />
          </svg>
          <div className="absolute top-full left-1/2 -translate-1/2 -rotate-6">
            <Sello
              siglas="AL"
              className="w-32 motion-safe:animate-estampar"
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 px-6 pt-22 pb-6 text-center">
          <h2
            ref={titulo}
            tabIndex={-1}
            aria-describedby="carta-entregada"
            className="text-3xl leading-tight font-bold outline-none!"
          >
            {t.titulo}
          </h2>
          <p id="carta-entregada" className="max-w-sm wrap-anywhere">
            {t.texto(nombre, correo)}
          </p>
          <Boton variante="borde" onClick={alEscribirOtra}>
            {t.otra}
          </Boton>
        </div>
      </div>
    </div>
  )
}

export default CartaEntregada
