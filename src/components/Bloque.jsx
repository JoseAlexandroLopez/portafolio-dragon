import Aparece from './Aparece'
import Etiqueta from './Etiqueta'
import Marco from './Marco'

const TITULOS = {
  h1: 'text-[clamp(2.5rem,8vw,5.125rem)]',
  h2: 'text-[clamp(2.25rem,6vw,3.5rem)]',
}

// Franja del alto de la pantalla: etiqueta (ícono + "01 · NOMBRE"), título y contenido.
// Con "id" se puede llegar a ella con un enlace (#id).
// "chico" baja el tamaño del título, para los que son largos.
// "lado" va a la derecha del texto; en pantallas angostas, debajo.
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
      <Aparece className="flex max-w-full flex-col items-start gap-6">
        <Etiqueta icono={icono} papel={papel}>
          {numero ? `${numero} · ${etiqueta}` : etiqueta}
        </Etiqueta>
        <Titulo
          className={`max-w-full leading-tight font-bold wrap-anywhere ${TITULOS[chico ? 'h2' : Titulo]}`}
        >
          {titulo}
        </Titulo>
      </Aparece>
      {children}
    </>
  )

  return (
    <Marco id={id} papel={papel}>
      {lado ? (
        <div className="grid w-full max-w-7xl grid-cols-1 items-center gap-12 xl:grid-cols-2 xl:gap-16">
          <div className="flex min-w-0 flex-col items-start gap-6">{texto}</div>
          <Aparece className="grid min-w-0 grid-cols-1">{lado}</Aparece>
        </div>
      ) : (
        texto
      )}
    </Marco>
  )
}

export default Bloque
