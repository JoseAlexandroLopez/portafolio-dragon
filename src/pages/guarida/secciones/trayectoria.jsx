import { z } from 'zod'
import CampoOpciones from '../../../components/guarida/formulario/CampoOpciones'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaEtapa from '../../../components/TarjetaEtapa'
import { TIPOS_TRAYECTORIA } from '../../../data/opciones'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { bilingue, fecha, opcion, texto } from '../../../lib/esquemas'
import { periodoLegible, terminaAntes } from '../../../lib/fechas'

const TEXTOS = {
  es: {
    nuevo: 'Nueva etapa',
    editar: 'Editar etapa',
    rol: 'Rol',
    organizacion: 'Organización',
    inicio: 'Inicio',
    fin: 'Fin',
    finAyuda: 'Déjalo vacío si sigue hasta hoy.',
    finError: 'El fin no puede ser antes del inicio.',
  },
  en: {
    nuevo: 'New stage',
    editar: 'Edit stage',
    rol: 'Role',
    organizacion: 'Organization',
    inicio: 'Start',
    fin: 'End',
    finAyuda: 'Leave it empty if it is still going on.',
    finError: 'The end cannot be before the start.',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

const esquema = z
  .object({
    ...bilingue('titulo', 120, { obligatorio: true }),
    ...bilingue('rol', 120),
    ...bilingue('descripcion', 1000),
    tipo: opcion(TIPOS_TRAYECTORIA),
    organizacion: texto(120),
    inicio: fecha(),
    fin: fecha(),
    publicado: z.boolean(),
  })
  .refine(({ inicio, fin }) => !terminaAntes(inicio, fin), {
    path: ['fin'],
    error: t.finError,
    // Así el aviso aparece aunque otros campos tengan errores.
    when: ({ value }) =>
      typeof value.inicio === 'string' && typeof value.fin === 'string',
  })

const vacio = {
  titulo_es: '',
  titulo_en: '',
  rol_es: '',
  rol_en: '',
  descripcion_es: '',
  descripcion_en: '',
  tipo: '',
  organizacion: '',
  inicio: '',
  fin: '',
  publicado: false,
}

function campos() {
  return (
    <>
      <CamposBilingues
        campos={[
          { nombre: 'titulo', etiqueta: t.titulo, obligatorio: true, ancho: true },
          { nombre: 'rol', etiqueta: t.rol, ancho: true },
          { nombre: 'descripcion', etiqueta: t.descripcion, filas: 4, ancho: true },
        ]}
      />
      <CampoOpciones
        nombre="tipo"
        etiqueta={t.tipo}
        opciones={TIPOS_TRAYECTORIA}
      />
      <CampoTexto nombre="organizacion" etiqueta={t.organizacion} />
      <div className="grid gap-4.5 sm:grid-cols-2">
        <CampoTexto
          nombre="inicio"
          etiqueta={t.inicio}
          ayuda={t.fechaAyuda}
          placeholder="2025-11"
        />
        <CampoTexto
          nombre="fin"
          etiqueta={t.fin}
          ayuda={t.finAyuda}
          placeholder="2025-12"
        />
      </div>
      <Interruptor nombre="publicado" etiqueta={t.publicado} />
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return <TarjetaEtapa etapa={valores} idioma={idioma} />
}

export const trayectoria = {
  tabla: 'trayectoria',
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.titulo_es,
  buscarEn: (f) => [
    f.titulo_es,
    f.titulo_en,
    f.organizacion,
    f.rol_es,
    f.inicio,
    f.fin,
    TIPOS_TRAYECTORIA[f.tipo]?.[IDIOMA],
  ],
  resumir: (f) => ({
    titulo: f.titulo_es,
    detalle: [f.organizacion, periodoLegible(f.inicio, f.fin, IDIOMA)]
      .filter(Boolean)
      .join(' · '),
    icono: 'montana',
  }),
}
