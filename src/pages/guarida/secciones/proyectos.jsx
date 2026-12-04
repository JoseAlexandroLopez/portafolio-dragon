import { z } from 'zod'
import CampoEtiquetas from '../../../components/guarida/formulario/CampoEtiquetas'
import CampoImagenes from '../../../components/guarida/formulario/CampoImagenes'
import CampoLista from '../../../components/guarida/formulario/CampoLista'
import CampoOpciones from '../../../components/guarida/formulario/CampoOpciones'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import CampoSlug from '../../../components/guarida/formulario/CampoSlug'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaExpediente from '../../../components/TarjetaExpediente'
import { AREAS, ESTADOS, TIPOS } from '../../../data/proyectos'
import { IDIOMA } from '../../../data/idiomaPanel'
import { bilingue, opcion, slug, texto, url } from '../../../lib/esquemas'

// MODELO PARA LAS DEMÁS SECCIONES: copia este archivo, cambia los datos
// y agrégalo a SECCIONES_LISTAS en Guarida.jsx.

const TEXTOS = {
  es: {
    nuevo: 'Nuevo expediente',
    editar: 'Editar expediente',
    notaPrevia: 'Así se verá en Expedientes',
    titulo: 'Título',
    resumen: 'Resumen',
    problema: 'Problema',
    problemaEjemplo: '¿Qué problema resolviste?',
    solucion: 'Solución',
    solucionEjemplo: '¿Cómo lo resolviste?',
    resultado: 'Resultado',
    resultadoEjemplo: '¿Qué cambió gracias a tu solución?',
    rol: 'Rol',
    codigo: 'Código',
    codigoError: 'Escríbelo así: EXP-05',
    slug: 'Dirección',
    slugAyuda: 'Nombre corto para el enlace. Se llena solo con el título.',
    tipo: 'Tipo',
    area: 'Área',
    anio: 'Año',
    estado: 'Estado',
    stack: 'Stack',
    demo: 'Enlace a la demo',
    repo: 'Enlace al código',
    portada: 'Portada',
    galeria: 'Galería',
    destacado: 'Destacado en el inicio',
    publicado: 'Publicado',
  },
  en: {
    nuevo: 'New case file',
    editar: 'Edit case file',
    notaPrevia: 'This is how it will look in Projects',
    titulo: 'Title',
    resumen: 'Summary',
    problema: 'Problem',
    problemaEjemplo: 'What problem did you solve?',
    solucion: 'Solution',
    solucionEjemplo: 'How did you solve it?',
    resultado: 'Result',
    resultadoEjemplo: 'What changed thanks to your solution?',
    rol: 'Role',
    codigo: 'Code',
    codigoError: 'Write it like this: EXP-05',
    slug: 'Address',
    slugAyuda: 'Short name for the link. It fills itself from the title.',
    tipo: 'Type',
    area: 'Area',
    anio: 'Year',
    estado: 'Status',
    stack: 'Stack',
    demo: 'Demo link',
    repo: 'Code link',
    portada: 'Cover',
    galeria: 'Gallery',
    destacado: 'Featured on the home page',
    publicado: 'Published',
  },
}
const t = TEXTOS[IDIOMA]

// Reglas de cada campo.
const esquema = z.object({
  ...bilingue('titulo', 120, { obligatorio: true }),
  ...bilingue('resumen', 300),
  ...bilingue('problema', 2000),
  ...bilingue('solucion', 2000),
  ...bilingue('resultado', 2000),
  ...bilingue('rol', 120),
  tipo: opcion(TIPOS),
  area: opcion(AREAS),
  codigo: texto(20).regex(/^(EXP-\d{2,})?$/, t.codigoError),
  slug: slug(),
  anio: texto(40),
  estado: texto(40),
  stack: z.array(texto(40)),
  demo_url: url(),
  repo_url: url(),
  portada_path: z.string().nullable(),
  galeria: z.array(z.string()),
  destacado: z.boolean(),
  publicado: z.boolean(),
})

// Valores de un registro nuevo. El orden es el de la pantalla:
// así el primer error enfocado es el de más arriba.
const vacio = {
  titulo_es: '',
  titulo_en: '',
  resumen_es: '',
  resumen_en: '',
  problema_es: '',
  problema_en: '',
  solucion_es: '',
  solucion_en: '',
  resultado_es: '',
  resultado_en: '',
  rol_es: '',
  rol_en: '',
  tipo: '',
  area: '',
  codigo: '',
  slug: '',
  anio: '',
  estado: '',
  stack: [],
  demo_url: '',
  repo_url: '',
  portada_path: null,
  galeria: [],
  destacado: false,
  publicado: false,
}

// Los campos del formulario, de arriba a abajo.
function campos() {
  return (
    <>
      <CamposBilingues
        campos={[
          { nombre: 'titulo', etiqueta: t.titulo, obligatorio: true, ancho: true },
          { nombre: 'resumen', etiqueta: t.resumen, filas: 2, ancho: true },
          {
            nombre: 'problema',
            etiqueta: t.problema,
            placeholder: t.problemaEjemplo,
            filas: 4,
          },
          {
            nombre: 'solucion',
            etiqueta: t.solucion,
            placeholder: t.solucionEjemplo,
            filas: 4,
          },
          {
            nombre: 'resultado',
            etiqueta: t.resultado,
            placeholder: t.resultadoEjemplo,
            filas: 4,
          },
          { nombre: 'rol', etiqueta: t.rol },
        ]}
      />
      <CampoOpciones nombre="tipo" etiqueta={t.tipo} opciones={TIPOS} />
      <CampoOpciones nombre="area" etiqueta={t.area} opciones={AREAS} />
      <div className="grid gap-4.5 sm:grid-cols-2">
        <CampoTexto nombre="codigo" etiqueta={t.codigo} placeholder="EXP-05" />
        <CampoSlug etiqueta={t.slug} ayuda={t.slugAyuda} />
        <CampoTexto nombre="anio" etiqueta={t.anio} placeholder="2026" />
        <CampoLista nombre="estado" etiqueta={t.estado} opciones={ESTADOS} />
      </div>
      <CampoEtiquetas nombre="stack" etiqueta={t.stack} />
      <div className="grid gap-4.5 sm:grid-cols-2">
        <CampoTexto
          nombre="demo_url"
          etiqueta={t.demo}
          type="url"
          placeholder="https://"
        />
        <CampoTexto
          nombre="repo_url"
          etiqueta={t.repo}
          type="url"
          placeholder="https://"
        />
      </div>
      <CampoImagenes nombre="portada_path" etiqueta={t.portada} />
      <CampoImagenes nombre="galeria" etiqueta={t.galeria} varias />
      <div className="flex flex-wrap gap-x-7 gap-y-2">
        <Interruptor nombre="destacado" etiqueta={t.destacado} />
        <Interruptor nombre="publicado" etiqueta={t.publicado} />
      </div>
    </>
  )
}

// Lo que se ve a la derecha mientras escribes.
function vistaPrevia(valores, idioma) {
  return <TarjetaExpediente proyecto={valores} idioma={idioma} activa />
}

// Sugiere el código que sigue: si el mayor es EXP-04, propone EXP-05.
function sugerir(filas) {
  const numeros = filas.map(({ codigo }) =>
    Number(/^EXP-(\d+)$/.exec(codigo)?.[1] ?? 0),
  )
  const siguiente = Math.max(0, ...numeros) + 1
  return { codigo: `EXP-${String(siguiente).padStart(2, '0')}` }
}

export const proyectos = {
  tabla: 'proyectos',
  bucket: 'portadas', // dónde se suben las imágenes
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  sugerir, // opcional
  nombrar: (fila) => fila.titulo_es,
  // Textos donde busca el buscador.
  buscarEn: (f) => [
    f.titulo_es,
    f.titulo_en,
    f.codigo,
    f.stack,
    f.resumen_es,
    AREAS[f.area]?.[IDIOMA],
    TIPOS[f.tipo]?.[IDIOMA],
  ],
  // Lo que se ve en cada fila de la lista.
  resumir: (f) => ({
    titulo: f.titulo_es,
    detalle: [f.codigo, AREAS[f.area]?.[IDIOMA], TIPOS[f.tipo]?.[IDIOMA]]
      .filter(Boolean)
      .join(' · '),
    imagen: f.portada_path,
  }),
}
