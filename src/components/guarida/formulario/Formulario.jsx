import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import { borrarArchivos } from '../../../lib/archivos'
import { desplazarA } from '../../../lib/desplazar'
import { actualizar, crear } from '../../../lib/registros'
import { useSalirSinGuardar } from '../../../lib/useSalirSinGuardar'
import Boton from '../../Boton'
import Aviso from '../Aviso'
import PaginaPanel from '../PaginaPanel'
import { ContextoFormulario } from './contexto'

const TEXTOS = {
  es: {
    guardar: 'Guardar',
    guardando: 'Guardando…',
    guardado: 'Guardado.',
    subiendo: 'Subiendo archivos…',
    vistaPrevia: 'Vista previa',
    errorTitulo: 'No se guardó',
    repetido: 'Este valor ya lo usa otro registro.',
    errores: {
      campos: 'Revisa los campos marcados.',
      conexion: 'Revisa tu conexión e inténtalo otra vez.',
      permiso: 'No tienes permiso. Cierra la sesión y vuelve a entrar.',
      repetido: 'Hay un valor repetido. Revisa los campos marcados.',
      'falta-tabla': 'Falta ejecutar 001_esquema.sql en Supabase.',
      otro: 'Algo falló en Supabase. Inténtalo otra vez.',
    },
  },
  en: {
    guardar: 'Save',
    guardando: 'Saving…',
    guardado: 'Saved.',
    subiendo: 'Uploading files…',
    vistaPrevia: 'Preview',
    errorTitulo: 'It was not saved',
    repetido: 'Another record already uses this value.',
    errores: {
      campos: 'Check the marked fields.',
      conexion: 'Check your connection and try again.',
      permiso: 'You have no permission. Sign out and sign in again.',
      repetido: 'There is a repeated value. Check the marked fields.',
      'falta-tabla': 'Run 001_esquema.sql in Supabase first.',
      otro: 'Something failed in Supabase. Try again.',
    },
  },
}

// Deja solo los campos del formulario y cambia los null por su valor vacío.
// Las cajas y opciones trabajan con texto, así que un número pasa a texto.
function aValores({ vacio, aFormulario }, fila) {
  const datos = { ...fila, ...aFormulario?.(fila) }
  return Object.fromEntries(
    Object.entries(vacio).map(([campo, valor]) => {
      const guardado = datos[campo] ?? valor
      return [campo, typeof valor === 'string' ? String(guardado) : guardado]
    }),
  )
}

// En la base de datos, un texto vacío se guarda como null.
function aFila(valores) {
  return Object.fromEntries(
    Object.entries(valores).map(([campo, v]) => [campo, v === '' ? null : v]),
  )
}

function rutasDe(valores, carpeta) {
  return Object.values(valores)
    .flat()
    .filter((v) => typeof v === 'string' && v.startsWith(`${carpeta}/`))
}

function PanelPrevio({ control, seccion, idioma }) {
  const t = TEXTOS[IDIOMA]
  const valores = useWatch({ control })
  const { vistaPrevia, textos } = seccion

  return (
    <aside
      aria-labelledby="vista-previa"
      className="min-w-0 flex-[1_1_18rem] self-start rounded-[14px] border border-linea bg-sumi-2 p-5 lg:sticky lg:top-7"
    >
      <h2
        id="vista-previa"
        className="mb-3.5 text-xs font-bold tracking-[0.22em] text-niebla uppercase"
      >
        {t.vistaPrevia}
      </h2>
      <div className="flex justify-center">
        {vistaPrevia(valores, idioma)}
      </div>
      {textos.notaPrevia && (
        <p className="mt-3.5 text-center text-sm text-niebla">
          {textos.notaPrevia}
        </p>
      )}
    </aside>
  )
}

// Formulario de cualquier sección del panel. "seccion" se explica en secciones/proyectos.jsx.
// "fila" trae los datos iniciales; "esNuevo" dice si se crea o se edita.
// alGuardar es opcional: sin él, la persona se queda en el formulario.
function Formulario({ seccion, fila, esNuevo, titulo, padre, alGuardar }) {
  const t = TEXTOS[IDIOMA]
  const { tabla, bucket, esquema, vacio, campos, aBase } = seccion

  // El id se crea aquí para poder subir archivos a su carpeta antes de guardar.
  const [id] = useState(() => fila.id ?? crypto.randomUUID())
  const carpeta = `${bucket}/${tabla}/${id}`
  const iniciales = useMemo(() => aValores(seccion, fila), [seccion, fila])

  const formulario = useForm({
    resolver: zodResolver(esquema),
    defaultValues: iniciales,
    shouldFocusError: false,
  })
  const { control, getValues, handleSubmit, reset, setError, setFocus, formState } =
    formulario

  const [idioma, setIdioma] = useState('es')
  const [fallo, setFallo] = useState(null)
  const [guardado, setGuardado] = useState(false)
  const [enCurso, setEnCurso] = useState(0)
  const [subidas] = useState(() => new Set())
  const abierto = useRef(true)

  const subiendo = enCurso > 0
  const ocupado = subiendo || formState.isSubmitting
  useSalirSinGuardar(formState.isDirty || subiendo)

  // Si sales sin guardar, se borran los archivos que acabas de subir.
  useEffect(() => {
    abierto.current = true
    return () => {
      abierto.current = false
      borrarArchivos([...subidas])
    }
  }, [subidas])

  const contexto = useMemo(
    () => ({
      idioma,
      setIdioma,
      esNuevo,
      carpeta,
      sigueAbierto: () => abierto.current,
      registrarSubida(ruta) {
        if (abierto.current) subidas.add(ruta)
        else borrarArchivos([ruta])
        return abierto.current
      },
      cambiarSubidas: (n) => setEnCurso((total) => total + n),
    }),
    [idioma, esNuevo, carpeta, subidas],
  )

  // Abre la pestaña del campo, si hace falta, y lo enfoca.
  function irAlCampo(campo) {
    const sufijo = /_(es|en)$/.exec(campo)?.[1]
    if (sufijo) setIdioma(sufijo)
    requestAnimationFrame(() => setFocus(campo))
  }

  function alFallarCampos(errores) {
    setFallo('campos')
    setGuardado(false)
    const primero = Object.keys(vacio).find((campo) => errores[campo])
    if (primero) irAlCampo(primero)
  }

  async function guardar(valores) {
    if (subiendo) return
    setFallo(null)
    setGuardado(false)

    const datos = aFila(aBase ? aBase(valores, fila) : valores)
    const { error, campo } = esNuevo
      ? await crear(tabla, { ...datos, id, orden: fila.orden })
      : await actualizar(tabla, id, datos)

    if (error) {
      setFallo(error)
      if (error === 'repetido' && campo in vacio) {
        setError(campo, { message: t.repetido })
        irAlCampo(campo)
      } else {
        // El aviso está arriba: sube para que se vea.
        desplazarA(0)
      }
      return
    }

    // Ya guardado: se borran los archivos que dejaron de usarse.
    const enUso = rutasDe(valores, carpeta)
    const sobran = [...rutasDe(iniciales, carpeta), ...subidas].filter(
      (ruta) => !enUso.includes(ruta),
    )
    subidas.clear()
    borrarArchivos(sobran)
    // Lo guardado pasa a ser el punto de partida: ya no hay cambios pendientes.
    reset(getValues())
    setGuardado(true)
    alGuardar?.()
  }

  function enviar(evento) {
    evento.preventDefault()
    if (!ocupado) handleSubmit(guardar, alFallarCampos)(evento)
  }

  const textoBoton = subiendo
    ? t.subiendo
    : formState.isSubmitting
      ? t.guardando
      : t.guardar

  const botonGuardar = (
    <Boton type="submit" form="formulario-panel" aria-disabled={ocupado}>
      {textoBoton}
    </Boton>
  )

  return (
    <PaginaPanel titulo={titulo} padre={padre} acciones={botonGuardar}>
      <p
        role="status"
        className={
          guardado && !formState.isDirty ? 'font-bold text-oro' : 'sr-only'
        }
      >
        {guardado && !formState.isDirty && t.guardado}
      </p>
      {fallo && (
        <Aviso tipo="error" titulo={t.errorTitulo}>
          {t.errores[fallo]}
        </Aviso>
      )}
      <div className="flex w-full flex-wrap gap-6">
        <FormProvider {...formulario}>
          <ContextoFormulario value={contexto}>
            <form
              id="formulario-panel"
              noValidate
              onSubmit={enviar}
              className="flex min-w-0 flex-[999_1_32rem] flex-col gap-5 rounded-[14px] border border-linea bg-sumi-2 p-5 sm:p-6.5"
            >
              {campos()}
              {botonGuardar}
            </form>
          </ContextoFormulario>
        </FormProvider>
        {seccion.vistaPrevia && (
          <PanelPrevio control={control} seccion={seccion} idioma={idioma} />
        )}
      </div>
    </PaginaPanel>
  )
}

export default Formulario
