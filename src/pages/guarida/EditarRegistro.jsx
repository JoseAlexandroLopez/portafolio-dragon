import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Boton from '../../components/Boton'
import EstadoCarga from '../../components/guarida/EstadoCarga'
import Formulario from '../../components/guarida/formulario/Formulario'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import { IDIOMA } from '../../data/idiomaPanel'
import { leer, listar } from '../../lib/registros'

const TEXTOS = {
  es: {
    noExiste: 'Este registro no existe',
    volver: 'Volver a la lista',
  },
  en: {
    noExiste: 'This record does not exist',
    volver: 'Back to the list',
  },
}

// Un registro nuevo va al final y puede traer datos sugeridos, como el siguiente código.
async function prepararNuevo({ tabla, sugerir }) {
  const { datos, error } = await listar(tabla)
  if (error) return { error }
  const orden = Math.max(0, ...datos.map((fila) => fila.orden)) + 1
  return { datos: { ...sugerir?.(datos), orden } }
}

// Crear (sin id en la dirección) o editar un registro de cualquier sección.
function EditarRegistro({ seccion, padre }) {
  const t = TEXTOS[IDIOMA]
  const { id } = useParams()
  const navegar = useNavigate()
  const [carga, setCarga] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true
    const pedido = id ? leer(seccion.tabla, id) : prepararNuevo(seccion)
    pedido.then((resultado) => {
      if (vigente) setCarga(resultado)
    })
    return () => {
      vigente = false
    }
  }, [id, seccion, intento])

  function reintentar() {
    setCarga(null)
    setIntento((n) => n + 1)
  }

  const titulo = id
    ? (carga?.datos && seccion.nombrar(carga.datos)) || seccion.textos.editar
    : seccion.textos.nuevo

  if (carga?.datos) {
    return (
      <Formulario
        seccion={seccion}
        fila={carga.datos}
        esNuevo={!id}
        titulo={titulo}
        padre={padre}
        alGuardar={() => navegar(padre.ruta, { state: { guardado: true } })}
      />
    )
  }

  return (
    <PaginaPanel titulo={titulo} padre={padre}>
      {(!carga || carga.error) && (
        <EstadoCarga error={carga?.error} reintentar={reintentar} />
      )}
      {carga && !carga.error && (
        <>
          <p className="text-lg">{t.noExiste}</p>
          <Boton to={padre.ruta}>{t.volver}</Boton>
        </>
      )}
    </PaginaPanel>
  )
}

export default EditarRegistro
