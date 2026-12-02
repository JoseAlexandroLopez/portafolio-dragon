import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import Boton from '../../components/Boton'
import Aviso from '../../components/guarida/Aviso'
import { CAJA } from '../../components/guarida/formulario/ayudas'
import ListaOrdenable from '../../components/guarida/ListaOrdenable'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import Icono from '../../components/Icono'
import ImagenRayas from '../../components/ImagenRayas'
import { IDIOMA } from '../../data/secciones'
import { listar, reordenar } from '../../lib/registros'
import { simplificar } from '../../lib/texto'
import { urlArchivo } from '../../lib/urlArchivo'

const TEXTOS = {
  es: {
    buscar: 'Buscar',
    cargando: 'Cargando…',
    vacia: 'Todavía no hay nada aquí.',
    sinResultados: 'Nada coincide con tu búsqueda.',
    ordenar: 'Arrastra los puntos para cambiar el orden.',
    ordenBuscando: 'Borra la búsqueda para cambiar el orden.',
    guardado: 'Guardado.',
    ordenGuardado: 'Orden guardado.',
    guardandoOrden: 'Guardando el orden…',
    publicado: 'Publicado',
    borrador: 'Borrador',
    destacado: 'Destacado',
    errorTitulo: 'No pude cargar la lista',
    errorOrden: 'No pude guardar el orden',
    error: 'Revisa tu conexión e inténtalo otra vez.',
    reintentar: 'Reintentar',
  },
  en: {
    buscar: 'Search',
    cargando: 'Loading…',
    vacia: 'There is nothing here yet.',
    sinResultados: 'Nothing matches your search.',
    ordenar: 'Drag the dots to change the order.',
    ordenBuscando: 'Clear the search to change the order.',
    guardado: 'Saved.',
    ordenGuardado: 'Order saved.',
    guardandoOrden: 'Saving the order…',
    publicado: 'Published',
    borrador: 'Draft',
    destacado: 'Featured',
    errorTitulo: 'I could not load the list',
    errorOrden: 'I could not save the order',
    error: 'Check your connection and try again.',
    reintentar: 'Try again',
  },
}

function Marca({ clase, children }) {
  return (
    <span
      className={`rounded-full border px-3 py-0.5 font-titulo text-xs font-bold ${clase}`}
    >
      {children}
    </span>
  )
}

function Fila({ fila, resumen, ruta, asa }) {
  const t = TEXTOS[IDIOMA]
  const { titulo, detalle, imagen, icono } = resumen

  return (
    <div className="flex items-center gap-2 p-2 sm:gap-3">
      {asa}
      <Link
        to={`${ruta}/${fila.id}`}
        className="group flex min-h-14 min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2"
      >
        {icono ? (
          <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-sumi-3 text-oro">
            <Icono nombre={icono} tamano={24} />
          </span>
        ) : (
          <ImagenRayas
            src={urlArchivo(imagen)}
            alt=""
            className="size-14 rounded-lg"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-titulo font-semibold wrap-anywhere group-hover:text-oro">
            {titulo}
          </span>
          <span className="line-clamp-2 text-sm text-niebla wrap-anywhere">
            {detalle}
          </span>
        </span>
        <span className="flex flex-wrap gap-2 max-sm:w-full sm:pr-2">
          {fila.destacado && (
            <Marca clase="border-oro text-oro">{t.destacado}</Marca>
          )}
          {fila.publicado ? (
            <Marca clase="border-washi bg-washi text-sumi">{t.publicado}</Marca>
          ) : (
            <Marca clase="border-piedra text-niebla">{t.borrador}</Marca>
          )}
        </span>
      </Link>
    </div>
  )
}

// Lista de cualquier sección: buscar, reordenar y abrir un registro.
function ListaRegistros({ seccion, titulo, ruta }) {
  const t = TEXTOS[IDIOMA]
  const { state } = useLocation()
  const [filas, setFilas] = useState(null)
  const [errorCarga, setErrorCarga] = useState(false)
  const [intento, setIntento] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [errorOrden, setErrorOrden] = useState(false)
  const [guardandoOrden, setGuardandoOrden] = useState(false)
  const [mensaje, setMensaje] = useState(state?.guardado ? t.guardado : '')

  useEffect(() => {
    let vigente = true
    listar(seccion.tabla).then(({ datos, error }) => {
      if (!vigente) return
      setErrorCarga(Boolean(error))
      if (!error) setFilas(datos)
    })
    return () => {
      vigente = false
    }
  }, [seccion, intento])

  const recargar = () => setIntento((n) => n + 1)

  async function alReordenar(ids) {
    const nuevas = ids.map((id) => filas.find((fila) => fila.id === id))
    setFilas(nuevas)
    setErrorOrden(false)
    setGuardandoOrden(true)
    setMensaje(t.guardandoOrden)

    const { error } = await reordenar(seccion.tabla, nuevas)

    setGuardandoOrden(false)
    if (error) {
      // Pudo guardarse a medias: se vuelve a leer el orden real.
      setMensaje('')
      setErrorOrden(true)
      recargar()
    } else {
      setMensaje(t.ordenGuardado)
      setFilas(nuevas.map((fila, i) => ({ ...fila, orden: i + 1 })))
    }
  }

  const buscado = simplificar(busqueda)
  const visibles = (filas ?? []).filter((fila) =>
    simplificar(seccion.buscarEn(fila).flat().join(' ')).includes(buscado),
  )

  return (
    <PaginaPanel
      titulo={titulo}
      acciones={<Boton to={`${ruta}/nuevo`}>{seccion.textos.nuevo}</Boton>}
    >
      <p role="status" className={mensaje ? 'font-medium text-oro' : 'sr-only'}>
        {mensaje}
      </p>
      {(errorCarga || errorOrden) && (
        <Aviso
          tipo="error"
          titulo={errorCarga ? t.errorTitulo : t.errorOrden}
        >
          {t.error}
        </Aviso>
      )}
      {errorCarga && <Boton onClick={recargar}>{t.reintentar}</Boton>}

      {!filas && !errorCarga && (
        <p className="text-lg text-niebla">{t.cargando}</p>
      )}
      {filas?.length === 0 && <p className="text-lg">{t.vacia}</p>}

      {filas?.length > 0 && (
        <>
          <label className="w-full max-w-md text-sm font-bold text-niebla">
            {t.buscar}
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className={`mt-1.5 ${CAJA}`}
            />
          </label>
          <p className="text-sm text-niebla">
            {buscado ? t.ordenBuscando : t.ordenar}
          </p>
          {visibles.length === 0 && (
            <p role="status" className="text-lg">
              {t.sinResultados}
            </p>
          )}
          <ListaOrdenable
            elementos={visibles.map((fila) => ({
              id: fila.id,
              nombre: seccion.nombrar(fila),
              fila,
            }))}
            alReordenar={alReordenar}
            bloqueada={Boolean(buscado) || guardandoOrden}
            className="flex w-full flex-col gap-2"
            claseElemento="rounded-[14px] border border-linea bg-sumi-2"
          >
            {({ fila }, asa) => (
              <Fila
                fila={fila}
                resumen={seccion.resumir(fila)}
                ruta={ruta}
                asa={asa}
              />
            )}
          </ListaOrdenable>
        </>
      )}
    </PaginaPanel>
  )
}

export default ListaRegistros
