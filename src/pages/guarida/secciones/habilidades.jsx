import { z } from 'zod'
import CampoEtiquetas from '../../../components/guarida/formulario/CampoEtiquetas'
import CampoOpciones from '../../../components/guarida/formulario/CampoOpciones'
import CampoRelacion from '../../../components/guarida/formulario/CampoRelacion'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import NombreRelacion from '../../../components/guarida/formulario/NombreRelacion'
import TarjetaHabilidad from '../../../components/TarjetaHabilidad'
import { NIVELES } from '../../../data/opciones'
import { AREAS } from '../../../data/proyectos'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { bilingue, opcion, opcionNumero, texto } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    nuevo: 'Nueva habilidad',
    editar: 'Editar habilidad',
    area: 'Área',
    nivel: 'Nivel',
    herramientas: 'Herramientas',
    proyecto: 'Proyecto donde la apliqué',
  },
  en: {
    nuevo: 'New skill',
    editar: 'Edit skill',
    area: 'Area',
    nivel: 'Level',
    herramientas: 'Tools',
    proyecto: 'Project where I applied it',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

const esquema = z.object({
  ...bilingue('titulo', 120, { obligatorio: true }),
  ...bilingue('descripcion', 1000),
  area: opcion(AREAS),
  profundidad: opcionNumero(NIVELES),
  herramientas: z.array(texto(40)),
  proyecto_id: z.string(),
  publicado: z.boolean(),
})

const vacio = {
  titulo_es: '',
  titulo_en: '',
  descripcion_es: '',
  descripcion_en: '',
  area: '',
  profundidad: '',
  herramientas: [],
  proyecto_id: '',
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
      <CampoOpciones nombre="area" etiqueta={t.area} opciones={AREAS} />
      <CampoOpciones nombre="profundidad" etiqueta={t.nivel} opciones={NIVELES} />
      <CampoEtiquetas nombre="herramientas" etiqueta={t.herramientas} />
      <CampoRelacion
        nombre="proyecto_id"
        etiqueta={t.proyecto}
        tabla="proyectos"
        nombrar={(proyecto) => proyecto.titulo_es}
      />
      <Interruptor nombre="publicado" etiqueta={t.publicado} />
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return (
    <TarjetaHabilidad
      habilidades={[valores]}
      idioma={idioma}
      proyectos={
        valores.proyecto_id
          ? [
              {
                clave: valores.proyecto_id,
                nombre: (
                  <NombreRelacion
                    tabla="proyectos"
                    id={valores.proyecto_id}
                    campo="titulo"
                    idioma={idioma}
                  />
                ),
              },
            ]
          : []
      }
    />
  )
}

export const habilidades = {
  tabla: 'habilidades',
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.titulo_es,
  buscarEn: (f) => [
    f.titulo_es,
    f.titulo_en,
    f.descripcion_es,
    f.herramientas,
    AREAS[f.area]?.[IDIOMA],
  ],
  resumir: (f) => ({
    titulo: f.titulo_es,
    detalle: [AREAS[f.area]?.[IDIOMA], NIVELES[f.profundidad]?.[IDIOMA]]
      .filter(Boolean)
      .join(' · '),
    icono: 'sol',
  }),
}
