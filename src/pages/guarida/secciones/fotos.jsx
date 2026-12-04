import { z } from 'zod'
import CampoImagenes from '../../../components/guarida/formulario/CampoImagenes'
import CampoOpciones from '../../../components/guarida/formulario/CampoOpciones'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaFoto from '../../../components/TarjetaFoto'
import { LUGARES_FOTO } from '../../../data/opciones'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { bilingue, imagenObligatoria, opcion } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    nuevo: 'Nueva foto',
    editar: 'Editar foto',
    foto: 'Foto',
    pie: 'Pie de foto',
    lugar: 'Lugar',
    lugarAyuda:
      'La página del sitio donde aparece. En Hobbies, nombra el hobby en el pie (pintura, ajedrez, básquet o box) y la foto irá a su tarjeta.',
  },
  en: {
    nuevo: 'New photo',
    editar: 'Edit photo',
    foto: 'Photo',
    pie: 'Caption',
    lugar: 'Place',
    lugarAyuda:
      'The page of the site where it appears. In Hobbies, name the hobby in the caption (painting, chess, basketball or boxing) and the photo goes to its card.',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

// El pie es obligatorio: describe la foto a quien no puede verla.
const esquema = z.object({
  imagen_path: imagenObligatoria(),
  ...bilingue('pie', 160, { obligatorio: true }),
  lugar: opcion(LUGARES_FOTO),
  publicado: z.boolean(),
})

const vacio = {
  imagen_path: null,
  pie_es: '',
  pie_en: '',
  lugar: '',
  publicado: false,
}

function campos() {
  return (
    <>
      <CampoImagenes nombre="imagen_path" etiqueta={t.foto} obligatorio />
      <CamposBilingues
        campos={[
          { nombre: 'pie', etiqueta: t.pie, obligatorio: true, ancho: true },
        ]}
      />
      <CampoOpciones
        nombre="lugar"
        etiqueta={t.lugar}
        ayuda={t.lugarAyuda}
        opciones={LUGARES_FOTO}
      />
      <Interruptor nombre="publicado" etiqueta={t.publicado} />
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return <TarjetaFoto foto={valores} idioma={idioma} />
}

export const fotos = {
  tabla: 'fotos',
  bucket: 'fotos',
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.pie_es ?? t.foto,
  buscarEn: (f) => [f.pie_es, f.pie_en, LUGARES_FOTO[f.lugar]?.[IDIOMA]],
  resumir: (f) => ({
    titulo: f.pie_es ?? t.foto,
    detalle: LUGARES_FOTO[f.lugar]?.[IDIOMA],
    imagen: f.imagen_path,
  }),
}
