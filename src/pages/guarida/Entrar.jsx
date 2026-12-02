import { useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router'
import Boton from '../../components/Boton'
import Aviso from '../../components/guarida/Aviso'
import BotonSalir from '../../components/guarida/BotonSalir'
import Cargando from '../../components/guarida/Cargando'
import MarcoGuarida from '../../components/guarida/MarcoGuarida'
import { RUTAS_GUARIDA } from '../../data/guarida'
import { IDIOMA } from '../../data/secciones'
import { supabase } from '../../lib/supabase'

const TEXTOS = {
  es: {
    titulo: 'Entra a la guarida',
    parrafo:
      'Escribe tu correo y te envío un enlace para entrar. No necesitas contraseña.',
    correo: 'Correo',
    enviar: 'Enviar enlace',
    enviando: 'Enviando…',
    enviadoTitulo: 'Revisa tu correo',
    enviado: (correo) =>
      `Envié un enlace a ${correo}. Ábrelo para entrar. Si no lo ves, mira en spam.`,
    otro: 'Usar otro correo',
    reintentar: 'Reintentar',
    errores: {
      invalido: ['Revisa el correo', 'Debe verse así: nombre@dominio.com'],
      sinAcceso: [
        'Ese correo no tiene acceso',
        'Solo el dueño del portafolio puede entrar.',
      ],
      limite: [
        'Demasiados intentos',
        'Espera un momento antes de pedir otro enlace.',
      ],
      noAutorizado: [
        'Supabase no puede escribir a ese correo',
        'Revisa la configuración de envío de correos (SMTP) en Supabase.',
      ],
      conexion: [
        'No hay conexión',
        'Revisa tu internet e inténtalo otra vez.',
      ],
      otro: [
        'No pude enviar el enlace',
        'Inténtalo otra vez en unos minutos.',
      ],
      vencido: [
        'El enlace ya no sirve',
        'Venció o ya se usó. Pide uno nuevo.',
      ],
      enlace: ['El enlace no funcionó', 'Pide uno nuevo.'],
      permiso: [
        'No pude comprobar tu permiso',
        'Revisa tu conexión e inténtalo otra vez.',
      ],
      sinPermiso: [
        'Esta cuenta no tiene permiso',
        'Cierra la sesión y entra con otro correo.',
      ],
    },
  },
  en: {
    titulo: 'Enter the lair',
    parrafo:
      'Type your email and I will send you a link to sign in. No password needed.',
    correo: 'Email',
    enviar: 'Send link',
    enviando: 'Sending…',
    enviadoTitulo: 'Check your email',
    enviado: (correo) =>
      `I sent a link to ${correo}. Open it to sign in. If you cannot see it, check spam.`,
    otro: 'Use another email',
    reintentar: 'Try again',
    errores: {
      invalido: ['Check the email', 'It should look like this: name@domain.com'],
      sinAcceso: [
        'That email has no access',
        'Only the portfolio owner can sign in.',
      ],
      limite: [
        'Too many attempts',
        'Wait a moment before asking for another link.',
      ],
      noAutorizado: [
        'Supabase cannot write to that email',
        'Check the email (SMTP) settings in Supabase.',
      ],
      conexion: ['No connection', 'Check your internet and try again.'],
      otro: ['I could not send the link', 'Try again in a few minutes.'],
      vencido: [
        'The link no longer works',
        'It expired or was already used. Ask for a new one.',
      ],
      enlace: ['The link did not work', 'Ask for a new one.'],
      permiso: [
        'I could not check your permission',
        'Check your connection and try again.',
      ],
      sinPermiso: [
        'This account has no permission',
        'Sign out and use another email.',
      ],
    },
  },
}

const CORREO_VALIDO = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

// Convierte el error de Supabase en uno de los mensajes de arriba.
function tipoDeError({ code, name, status }) {
  switch (code) {
    case 'otp_disabled':
    case 'signup_disabled':
    case 'user_not_found':
      return 'sinAcceso'
    case 'email_address_not_authorized':
      return 'noAutorizado'
    case 'email_address_invalid':
    case 'validation_failed':
      return 'invalido'
  }
  if (status === 429) return 'limite'
  if (name === 'AuthRetryableFetchError' && !status) return 'conexion'
  return 'otro'
}

// Cuando el enlace del correo falla, Supabase vuelve aquí con el error después del #.
function errorDelEnlace() {
  const datos = new URLSearchParams(window.location.hash.slice(1))
  if (!datos.has('error')) return null
  return datos.get('error_code') === 'otp_expired' ? 'vencido' : 'enlace'
}

function AvisoError({ tipo, ...props }) {
  const [titulo, texto] = TEXTOS[IDIOMA].errores[tipo]

  return (
    <Aviso tipo="error" titulo={titulo} {...props}>
      {texto}
    </Aviso>
  )
}

function Enviado({ correo, alCambiar }) {
  const t = TEXTOS[IDIOMA]

  // El formulario desaparece: lleva el foco al mensaje para que se lea en voz alta.
  useEffect(() => {
    document.getElementById('enviado')?.focus()
  }, [])

  return (
    <>
      <Aviso tipo="exito" titulo={t.enviadoTitulo} id="enviado" tabIndex={-1}>
        {t.enviado(correo)}
      </Aviso>
      <Boton variante="secundario" onClick={alCambiar}>
        {t.otro}
      </Boton>
    </>
  )
}

function Formulario() {
  const t = TEXTOS[IDIOMA]
  const campo = useRef(null)
  const [correo, setCorreo] = useState('')
  const [error, setError] = useState(errorDelEnlace)
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)

  function fallar(tipo) {
    setError(tipo)
    campo.current?.focus()
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando) return

    const destino = correo.trim()
    if (!CORREO_VALIDO.test(destino)) {
      fallar('invalido')
      return
    }

    setError(null)
    setEnviando(true)
    const { error: fallo } = await supabase.auth.signInWithOtp({
      email: destino,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: window.location.origin + RUTAS_GUARIDA.entrar,
      },
    })
    setEnviando(false)

    if (fallo) fallar(tipoDeError(fallo))
    else setEnviado(true)
  }

  if (enviado) {
    return (
      <Enviado correo={correo.trim()} alCambiar={() => setEnviado(false)} />
    )
  }

  return (
    <>
      <p className="text-xl">{t.parrafo}</p>
      <form
        onSubmit={enviar}
        noValidate
        className="flex w-full flex-col items-start gap-5"
      >
        <label className="w-full font-medium">
          {t.correo}
          <input
            ref={campo}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
            aria-invalid={error === 'invalido'}
            aria-describedby={error ? 'error-correo' : undefined}
            className="mt-2 block min-h-12 w-full rounded-lg border border-niebla bg-sumi-2 px-4 text-lg font-normal aria-invalid:border-bermellon"
          />
        </label>
        {error && <AvisoError tipo={error} id="error-correo" />}
        <Boton
          type="submit"
          aria-disabled={enviando}
          className="w-full sm:w-auto"
        >
          {enviando ? t.enviando : t.enviar}
        </Boton>
      </form>
    </>
  )
}

function Entrar({ estado, reintentar }) {
  const t = TEXTOS[IDIOMA]

  if (estado === 'cargando') return <Cargando />
  if (estado === 'admin') return <Navigate to={RUTAS_GUARIDA.panel} replace />

  return (
    <MarcoGuarida titulo={t.titulo}>
      {estado === 'sin-sesion' && <Formulario />}
      {estado === 'sin-permiso' && <AvisoError tipo="sinPermiso" />}
      {estado === 'error' && (
        <>
          <AvisoError tipo="permiso" />
          <Boton onClick={reintentar}>{t.reintentar}</Boton>
        </>
      )}
      {estado !== 'sin-sesion' && <BotonSalir />}
    </MarcoGuarida>
  )
}

export default Entrar
