import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { INTERESES } from '../../data/contacto'
import { enviarMensaje } from '../../lib/enviarMensaje'
import { esquemaMensaje, MAXIMOS } from '../../lib/esquemaMensaje'
import { useIdioma } from '../../lib/useIdioma'
import { descubrirSecreto, SECRETOS } from '../../lib/useSecretos'
import CampoCarta from './CampoCarta'
import CartaEntregada from './CartaEntregada'

const TEXTOS = {
  es: {
    carta: 'Escríbeme una carta',
    saludo: 'Querido Alexandro:',
    nombre: ['Tu nombre', 'Miguel'],
    correo: ['Tu correo', 'miguel@correo.com'],
    quiero: 'Quiero (opcional)',
    mensaje: ['Tu mensaje', 'Hola Alexandro, tengo una idea para…'],
    trampa: 'No llenes esta casilla',
    nota: 'Al sellarlo, el dragón entrega tu mensaje.',
    sellar: 'Sellar',
    yEnviar: 'y enviar',
    enviando: 'Enviando…',
    fallo:
      'No pude entregar tu mensaje. Tu texto sigue aquí: revisa tu conexión y séllalo otra vez.',
    errores: {
      falta: {
        nombre: 'Escribe tu nombre.',
        correo: 'Escribe tu correo, para poder responderte.',
        mensaje: 'Escribe tu mensaje.',
      },
      formato: 'Revisa el correo. Debe verse así: nombre@dominio.com',
      largo: (n) => `Usa ${n} caracteres como máximo.`,
    },
  },
  en: {
    carta: 'Write me a letter',
    saludo: 'Dear Alexandro,',
    nombre: ['Your name', 'María Quispe'],
    correo: ['Your email', 'maria@email.com'],
    quiero: 'I want (optional)',
    mensaje: ['Your message', 'Hi Alexandro, I have an idea for…'],
    trampa: 'Leave this box empty',
    nota: 'Once you seal it, the dragon delivers your message.',
    sellar: 'Seal',
    yEnviar: 'and send',
    enviando: 'Sending…',
    fallo:
      'I could not deliver your message. Your text is still here: check your connection and seal it again.',
    errores: {
      falta: {
        nombre: 'Type your name.',
        correo: 'Type your email, so I can answer you.',
        mensaje: 'Type your message.',
      },
      formato: 'Check the email. It should look like this: name@domain.com',
      largo: (n) => `Use ${n} characters at most.`,
    },
  },
}

const VACIA = { nombre: '', correo: '', interes: null, mensaje: '', trampa: '' }

// Los que pueden tener error, en el orden de la carta.
const CAMPOS = ['nombre', 'correo', 'mensaje']

function Opcion({ children, ...props }) {
  return (
    <label className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-sumi px-4 font-titulo text-sm font-bold transition-colors hover:border-bermellon-osc has-checked:bg-sumi has-checked:text-washi has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--foco)">
      <input type="radio" className="sr-only" {...props} />
      {children}
    </label>
  )
}

function Carta() {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const { register, handleSubmit, reset, resetField, setFocus, formState } =
    useForm({
      resolver: zodResolver(esquemaMensaje),
      defaultValues: VACIA,
      shouldFocusError: false,
    })
  const { errors, isSubmitting, submitCount } = formState

  const ocupado = useRef(false)
  const [fallo, setFallo] = useState(false)
  const [sacude, setSacude] = useState(false)
  const [entregada, setEntregada] = useState(null) // { nombre, correo }
  const [otra, setOtra] = useState(false)

  // El foco va al primer error cuando ya están a la vista: al aparecer mueven
  // la página. Solo al sellar, no mientras se corrige.
  const primero = useRef(null)
  useEffect(() => {
    primero.current = CAMPOS.find((nombre) => errors[nombre])
  })
  useEffect(() => {
    if (submitCount > 0 && primero.current) setFocus(primero.current)
  }, [submitCount, setFocus])

  // Al escribir otra carta, el foco va al mensaje.
  useEffect(() => {
    if (otra && !entregada) setFocus('mensaje')
  }, [otra, entregada, setFocus])

  function fallar() {
    setFallo(true)
    setSacude(true)
  }

  async function sellar(valores) {
    setFallo(false)
    // La trampa no se ve: si tiene texto, lo más probable es que sea un bot.
    // Se vacía por si la llenó el navegador de una persona.
    if (valores.trampa) {
      resetField('trampa')
      fallar()
      return
    }
    if (!(await enviarMensaje(valores))) {
      fallar()
      return
    }
    descubrirSecreto(SECRETOS.sellar)
    setEntregada({ nombre: valores.nombre, correo: valores.correo })
    reset({ ...VACIA, nombre: valores.nombre, correo: valores.correo })
  }

  // "ocupado" frena un segundo envío antes de que React apague el botón.
  async function alEnviar(evento) {
    evento.preventDefault()
    if (ocupado.current) return
    ocupado.current = true
    try {
      await handleSubmit(sellar)(evento)
    } finally {
      ocupado.current = false
    }
  }

  function campo(nombre, props) {
    const [etiqueta, ejemplo] = t[nombre]
    const tipo = errors[nombre]?.message
    const textos = t.errores[tipo]
    const error =
      tipo === 'falta'
        ? textos[nombre]
        : tipo === 'largo'
          ? textos(MAXIMOS[nombre])
          : textos
    return (
      <CampoCarta
        id={`carta-${nombre}`}
        etiqueta={etiqueta}
        placeholder={ejemplo}
        error={error}
        {...register(nombre)}
        {...props}
      />
    )
  }

  return (
    <div
      onAnimationEnd={() => setSacude(false)}
      className={`papel grid w-full max-w-2xl scheme-light rounded-md sm:-rotate-1 ${
        sacude ? 'motion-safe:animate-sacudir' : ''
      }`}
    >
      <form
        noValidate
        aria-label={t.carta}
        aria-busy={isSubmitting}
        onSubmit={alEnviar}
        className={`relative col-start-1 row-start-1 flex min-h-160 min-w-0 flex-col gap-4.5 p-6 sm:p-10 ${
          entregada ? 'invisible' : ''
        }`}
      >
        <p className="font-titulo text-[1.375rem] font-bold">{t.saludo}</p>
        {campo('nombre', { autoComplete: 'name' })}
        {campo('correo', { type: 'email', autoComplete: 'email' })}
        <fieldset className="min-w-0">
          <legend className="mb-2 font-titulo text-[0.8125rem] font-bold tracking-[0.16em] text-piedra uppercase">
            {t.quiero}
          </legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(INTERESES).map(([clave, nombre]) => (
              <Opcion key={clave} value={clave} {...register('interes')}>
                {nombre[idioma]}
              </Opcion>
            ))}
          </div>
        </fieldset>
        {campo('mensaje', { filas: 4 })}

        {/* Trampa para bots: las personas no la ven ni llegan con el teclado. */}
        <label aria-hidden="true" className="sr-only">
          {t.trampa}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-lpignore="true"
            {...register('trampa')}
          />
        </label>

        <div role="alert">
          {fallo && (
            <p className="border-l-2 border-bermellon-osc pl-3 font-bold">
              {t.fallo}
            </p>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <p className="max-w-56 text-sm text-piedra">{t.nota}</p>
          <button
            type="submit"
            aria-disabled={isSubmitting}
            className="flex size-28 shrink-0 -rotate-6 cursor-pointer items-center justify-center rounded-xl bg-bermellon-osc text-washi-2 transition-transform enabled:hover:scale-105 enabled:active:scale-95 aria-disabled:scale-100 aria-disabled:cursor-wait aria-disabled:opacity-60"
          >
            <span className="flex size-[94%] flex-col items-center justify-center gap-1 rounded-lg border-3 border-washi-2">
              <span
                aria-hidden="true"
                className="text-[2.375rem] leading-none font-bold"
              >
                AL
              </span>
              <span className="text-xs font-bold tracking-[0.12em] uppercase">
                {isSubmitting ? (
                  t.enviando
                ) : (
                  <>
                    {t.sellar} <span className="sr-only">{t.yEnviar}</span>
                  </>
                )}
              </span>
            </span>
          </button>
        </div>
      </form>
      {entregada && (
        <CartaEntregada
          {...entregada}
          alEscribirOtra={() => {
            setEntregada(null)
            setOtra(true)
          }}
        />
      )}
    </div>
  )
}

export default Carta
