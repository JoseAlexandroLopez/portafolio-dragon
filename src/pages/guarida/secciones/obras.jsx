import { z } from 'zod'
import CampoImagenes from '../../../components/guarida/formulario/CampoImagenes'
import CampoOpciones from '../../../components/guarida/formulario/CampoOpciones'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaObra from '../../../components/TarjetaObra'
import { TIPOS_OBRA } from '../../../data/opciones'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { bilingue, imagenObligatoria, opcion, texto } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    nuevo: 'Nueva obra',
    editar: 'Editar obra',
    tecnica: 'Técnica',
  },
  en: {
    nuevo: 'New artwork',
    editar: 'Edit artwork',
    tecnica: 'Technique',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

const esquema = z.object({
  imagen_path: imagenObligatoria(),
  ...bilingue('titulo', 120, { obligatorio: true }),
  ...bilingue('tecnica', 120),
  tipo: opcion(TIPOS_OBRA),
  anio: texto(40),
  publicado: z.boolean(),
})

const vacio = {
  imagen_path: null,
  titulo_es: '',
  titulo_en: '',
  tecnica_es: '',
  tecnica_en: '',
  tipo: '',
  anio: '',
  publicado: false,
}

function campos() {
  return (
    <>
      <CampoImagenes nombre="imagen_path" etiqueta={t.imagen} obligatorio />
      <CamposBilingues
        campos={[
          { nombre: 'titulo', etiqueta: t.titulo, obligatorio: true, ancho: true },
          { nombre: 'tecnica', etiqueta: t.tecnica, ancho: true },
        ]}
      />
      <CampoOpciones nombre="tipo" etiqueta={t.tipo} opciones={TIPOS_OBRA} />
      <CampoTexto nombre="anio" etiqueta={t.anio} placeholder="2026" />
      <Interruptor nombre="publicado" etiqueta={t.publicado} />
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return <TarjetaObra obra={valores} idioma={idioma} />
}

// Sección Arte del panel.
export const obras = {
  tabla: 'obras',
  bucket: 'obras',
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.titulo_es,
  buscarEn: (f) => [
    f.titulo_es,
    f.titulo_en,
    f.tecnica_es,
    f.anio,
    TIPOS_OBRA[f.tipo]?.[IDIOMA],
  ],
  resumir: (f) => ({
    titulo: f.titulo_es,
    detalle: [TIPOS_OBRA[f.tipo]?.[IDIOMA], f.tecnica_es, f.anio]
      .filter(Boolean)
      .join(' · '),
    imagen: f.imagen_path,
  }),
}
