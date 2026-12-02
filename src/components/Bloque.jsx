import Etiqueta from './Etiqueta'

const TITULOS = {
  h1: 'text-[clamp(2.5rem,8vw,5.125rem)]',
  h2: 'text-[clamp(2.25rem,6vw,3.5rem)]',
}

// Franja del alto de la pantalla: etiqueta (ícono + "01 · NOMBRE"), título y contenido.
// Con "id" se puede llegar a ella con un enlace (#id).
// "chico" baja el tamaño del título, para los que son largos.
// "lado" va a la derecha del texto; en pantallas angostas, debajo.
// El margen izquierdo deja sitio a los nombres de la columna del dragón.
function Bloque({
  id,
  icono,
  numero,
  etiqueta,
  titulo,
  nivel: Titulo = 'h1',
  chico = false,
  papel = false,
  lado,
  children,
}) {
  const texto = (
    <>
      <Etiqueta icono={icono} papel={papel}>
        {numero ? `${numero} · ${etiqueta}` : etiqueta}
      </Etiqueta>
      <Titulo
        className={`max-w-full leading-tight font-bold wrap-anywhere ${TITULOS[chico ? 'h2' : Titulo]}`}
      >
        {titulo}
      </Titulo>
      {children}
    </>
  )

  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      className={`flex min-h-[calc(100svh-8.75rem)] flex-1 scroll-mt-19 flex-col items-start justify-center gap-6 px-6 py-16 outline-none! sm:px-16 md:min-h-[calc(100svh-4.75rem)] lg:pl-48 ${
        papel ? 'papel' : ''
      }`}
    >
      {lado ? (
        <div className="grid w-full max-w-7xl grid-cols-1 items-center gap-12 xl:grid-cols-2 xl:gap-16">
          <div className="flex min-w-0 flex-col items-start gap-6">{texto}</div>
          {lado}
        </div>
      ) : (
        texto
      )}
    </section>
  )
}

export default Bloque
