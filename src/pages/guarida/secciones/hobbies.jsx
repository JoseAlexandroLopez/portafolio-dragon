import { z } from 'zod'
import CampoImagenes from '../../../components/guarida/formulario/CampoImagenes'
import CampoOpciones from '../../../components/guarida/formulario/CampoOpciones'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaHobby from '../../../components/TarjetaHobby'
import { ICONOS_HOBBY } from '../../../data/opciones'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { archivo, bilingue, opcion } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    nuevo: 'Nuevo hobby',
    editar: 'Editar hobby',
    icono: 'Ícono',
  },
  en: {
    nuevo: 'New hobby',
    editar: 'Edit hobby',
    icono: 'Icon',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

const esquema = z.object({
  ...bilingue('titulo', 120, { obligatorio: true }),
  ...bilingue('descripcion', 1000),
  icono: opcion(ICONOS_HOBBY),
  imagen_path: archivo(),
  publicado: z.boolean(),
})

const vacio = {
  titulo_es: '',
  titulo_en: '',
  descripcion_es: '',
  descripcion_en: '',
  icono: '',
  imagen_path: null,
  publicado: false,
}

function campos() {
  return (
    <>
      <CamposBilingues
        campos={[
          { nombre: 'titulo', etiqueta: t.titulo, obligatorio: true, ancho: true },
          { nombre: 'descripcion', etiqueta: t.descripcion, filas: 4, ancho: true },
        ]}
      />
      <CampoOpciones
        nombre="icono"
        etiqueta={t.icono}
        opciones={ICONOS_HOBBY}
        conIcono
      />
      <CampoImagenes nombre="imagen_path" etiqueta={t.imagen} />
      <Interruptor nombre="publicado" etiqueta={t.publicado} />
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return <TarjetaHobby hobby={valores} idioma={idioma} />
}

export const hobbies = {
  tabla: 'hobbies',
  bucket: 'fotos', // los hobbies no tienen un bucket propio
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.titulo_es,
  buscarEn: (f) => [f.titulo_es, f.titulo_en, f.descripcion_es],
  resumir: (f) => ({
    titulo: f.titulo_es,
    detalle: f.descripcion_es,
    icono: f.icono ?? 'mando',
  }),
}
