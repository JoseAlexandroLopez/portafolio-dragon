import { useTextos } from '../../lib/useIdioma'

// Usa el color del texto muy suave: sirve sobre sumi y sobre washi.
function Pieza({ className }) {
  return <div className={`bg-current/12 ${className}`} />
}

function Lineas({ anchos }) {
  return (
    <div className="flex w-full flex-col gap-2.5">
      {anchos.map((ancho, i) => (
        <Pieza key={i} className={`h-3.5 rounded-full ${ancho}`} />
      ))}
    </div>
  )
}

function veces(n, crear) {
  return Array.from({ length: n }, (_, i) => crear(i))
}

// Expediente abierto: captura a un lado y textos al otro.
function Expediente() {
  return (
    <div className="flex w-full flex-wrap gap-8 rounded-[20px] border border-current/12 p-6 sm:p-10">
      <Pieza className="aspect-16/10 min-w-0 flex-[1_1_16rem] rounded-xl" />
      <div className="flex min-w-0 flex-[2_1_18rem] flex-col gap-6">
        <Pieza className="h-9 w-2/3 rounded-lg" />
        <Lineas anchos={['w-full', 'w-11/12', 'w-3/4']} />
        <Lineas anchos={['w-full', 'w-5/6']} />
      </div>
    </div>
  )
}

// Baraja de cinco cartas (en el celular se ve la del medio) y un expediente.
function Proyectos() {
  return (
    <div className="flex w-full flex-col gap-9">
      <div className="flex justify-center gap-4 overflow-hidden">
        {['opacity-40', 'opacity-70', '', 'opacity-70', 'opacity-40'].map(
          (opacidad, i) => (
            <Pieza
              key={i}
              className={`h-92.5 w-65 max-w-full shrink-0 rounded-2xl ${opacidad}`}
            />
          ),
        )}
      </div>
      <Expediente />
    </div>
  )
}

const LLAMAS = [
  'top-0 left-1/2',
  'top-1/4 left-[93%]',
  'top-3/4 left-[93%]',
  'top-full left-1/2',
  'top-3/4 left-[7%]',
  'top-1/4 left-[7%]',
]

// Sol con un botón por área y el panel de la técnica elegida.
function Habilidades() {
  return (
    <div className="flex w-full flex-wrap items-center gap-12">
      <div className="mx-auto w-full max-w-md flex-[1_1_16rem] px-6 py-5">
        <div className="relative aspect-square">
          <Pieza className="absolute inset-[18%] rounded-full" />
          {LLAMAS.map((lugar) => (
            <Pieza
              key={lugar}
              className={`absolute h-10 w-24 -translate-1/2 rounded-full ${lugar}`}
            />
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_18rem] flex-col gap-7 rounded-[14px] border border-current/12 p-6 sm:p-9">
        <Pieza className="h-8 w-3/4 rounded-lg" />
        <Lineas anchos={['w-full', 'w-11/12', 'w-2/3']} />
        <div className="flex flex-wrap gap-2">
          {veces(4, (i) => (
            <Pieza key={i} className="h-9 w-20 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  )
}

const ALTURAS = ['mt-16', 'mt-4', 'mt-12', 'mt-2', 'mt-10', 'mt-6']

// Seis paradas a distinta altura sobre el sendero.
function Trayectoria() {
  return (
    <div className="w-full overflow-hidden">
      <div className="flex gap-5">
        {ALTURAS.map((alto) => (
          <div key={alto} className={`w-40 shrink-0 ${alto}`}>
            <Pieza className="h-24 rounded-[10px]" />
            <Pieza className="mx-auto mt-4 size-5 rounded-full" />
          </div>
        ))}
      </div>
      <Pieza className="mt-8 h-1 rounded-full" />
    </div>
  )
}

// Libro de sellos: a la izquierda los sellos, a la derecha el abierto.
function Certificados() {
  return (
    <div className="flex w-full flex-wrap rounded-2xl border-2 border-current/20">
      <div className="grid min-w-0 flex-[1_1_18rem] grid-cols-3 gap-5 p-6 sm:p-9">
        {veces(6, (i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <Pieza className="aspect-square w-full max-w-21 rounded-[10px]" />
            <Pieza className="h-3 w-full max-w-21 rounded-full" />
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-[1_1_18rem] gap-7 p-6 sm:p-9">
        <Pieza className="size-24 shrink-0 rounded-[14px]" />
        <Lineas anchos={['w-1/2', 'w-full', 'w-4/5']} />
      </div>
    </div>
  )
}

// Instantánea con otras dos detrás.
function Fotos() {
  return (
    <div className="flex w-full justify-center py-8">
      <div className="relative h-102 w-70 max-w-[80%]">
        <Pieza className="absolute inset-0 rotate-6 rounded" />
        <Pieza className="absolute inset-0 -rotate-5 rounded" />
        <Pieza className="absolute inset-0 rounded" />
      </div>
    </div>
  )
}

function Cuadricula({ forma }) {
  return (
    <div className="grid w-full grid-cols-2 gap-5 xl:grid-cols-4">
      {veces(4, (i) => (
        <Pieza key={i} className={forma} />
      ))}
    </div>
  )
}

// Tarjetas de papel con ícono, dibujo y texto.
function Hobbies() {
  return (
    <div className="grid w-full gap-5 xl:grid-cols-2">
      {veces(4, (i) => (
        <div key={i} className="papel flex flex-col gap-4 rounded-[18px] p-6">
          <div className="flex items-center gap-3.5">
            <Pieza className="size-11 rounded-full" />
            <Pieza className="h-6 w-1/2 rounded-lg" />
          </div>
          <Pieza className="h-50 rounded-xl" />
          <Lineas anchos={['w-full', 'w-3/4']} />
        </div>
      ))}
    </div>
  )
}

// Lista de enlaces de Contacto.
function Ajustes() {
  return (
    <div className="flex w-full max-w-xl flex-col">
      {veces(5, (i) => (
        <div
          key={i}
          className="flex justify-between gap-4 border-b border-current/12 py-5"
        >
          <Pieza className="h-3.5 w-20 rounded-full" />
          <Pieza className="h-3.5 w-2/5 rounded-full" />
        </div>
      ))}
    </div>
  )
}

// Formulario de Contacto.
function Carta() {
  return (
    <div className="papel flex min-h-160 w-full max-w-2xl flex-col gap-10 rounded-md p-6 sm:p-10">
      <Pieza className="h-6 w-1/2 rounded-lg" />
      {veces(3, (i) => (
        <Lineas key={i} anchos={['w-1/4', 'w-full']} />
      ))}
      <Pieza className="mt-auto size-28 self-end rounded-xl" />
    </div>
  )
}

// Texto a un lado y una figura al otro: Inicio y FLOX.
function Portada({ figura }) {
  return (
    <div className="grid w-full max-w-7xl gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-8">
        <Lineas anchos={['w-full', 'w-11/12', 'w-3/4']} />
        <div className="flex flex-wrap gap-3.5">
          <Pieza className="h-11 w-44 rounded-lg" />
          <Pieza className="h-11 w-36 rounded-lg" />
        </div>
      </div>
      <Pieza className={`w-full ${figura}`} />
    </div>
  )
}

// Los enlaces a un lado y la carta al otro.
function Contacto() {
  return (
    <div className="grid w-full max-w-7xl gap-12 xl:grid-cols-2 xl:gap-16">
      <Ajustes />
      <Carta />
    </div>
  )
}

const FORMAS = {
  inicio: <Portada figura="aspect-square max-w-80 rounded-full" />,
  flox: <Portada figura="h-96 max-w-xl rounded-[20px]" />,
  fueraDelCodigo: <Hobbies />,
  contacto: <Contacto />,
  noEncontrada: <Lineas anchos={['w-2/3', 'w-1/2']} />,
  proyectos: <Proyectos />,
  proyecto: <Expediente />,
  habilidades: <Habilidades />,
  trayectoria: <Trayectoria />,
  certificados: <Certificados />,
  fotos: <Fotos />,
  obras: <Cuadricula forma="aspect-4/5 rounded-[14px]" />,
  videos: <Cuadricula forma="aspect-9/16 rounded-2xl" />,
  demos: <Cuadricula forma="h-92.5 rounded-2xl" />,
  hobbies: <Hobbies />,
  ajustes: <Ajustes />,
  carta: <Carta />,
}

// Silueta de la sección mientras carga. "seccion" es una clave de FORMAS.
function Esqueleto({ seccion }) {
  const t = useTextos().comunes

  return (
    <div role="status" className="w-full">
      <span className="sr-only">{t.cargando}</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        {FORMAS[seccion]}
      </div>
    </div>
  )
}

export default Esqueleto
