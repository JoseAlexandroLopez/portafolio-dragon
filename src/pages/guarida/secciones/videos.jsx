import { z } from 'zod'
import CampoImagenes from '../../../components/guarida/formulario/CampoImagenes'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaVideo from '../../../components/TarjetaVideo'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { archivo, bilingue, urlTikTok } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    nuevo: 'Nuevo video',
    editar: 'Editar video',
    url: 'Enlace de TikTok',
    portada: 'Portada',
    portadaAyuda: 'Mejor si es vertical, como el video.',
  },
  en: {
    nuevo: 'New video',
    editar: 'Edit video',
    url: 'TikTok link',
    portada: 'Cover',
    portadaAyuda: 'Better if it is vertical, like the video.',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

// La plataforma no se pide: la base de datos pone "tiktok".
const esquema = z.object({
  url: urlTikTok(),
  ...bilingue('titulo', 120, { obligatorio: true }),
  miniatura_path: archivo(),
  destacado: z.boolean(),
  publicado: z.boolean(),
})

const vacio = {
  url: '',
  titulo_es: '',
  titulo_en: '',
  miniatura_path: null,
  destacado: false,
  publicado: false,
}

function campos() {
  return (
    <>
      <CampoTexto
        nombre="url"
        etiqueta={t.url}
        type="url"
        obligatorio
        placeholder="https://www.tiktok.com/@usuario/video/123"
      />
      <CamposBilingues
        campos={[
          { nombre: 'titulo', etiqueta: t.titulo, obligatorio: true, ancho: true },
        ]}
      />
      <CampoImagenes
        nombre="miniatura_path"
        etiqueta={t.portada}
        ayuda={t.portadaAyuda}
      />
      <div className="flex flex-wrap gap-x-7 gap-y-2">
        <Interruptor nombre="destacado" etiqueta={t.destacado} />
        <Interruptor nombre="publicado" etiqueta={t.publicado} />
      </div>
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return <TarjetaVideo video={valores} idioma={idioma} />
}

export const videos = {
  tabla: 'videos',
  bucket: 'videos',
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.titulo_es,
  buscarEn: (f) => [f.titulo_es, f.titulo_en, f.url],
  resumir: (f) => ({
    titulo: f.titulo_es,
    detalle: f.url,
    imagen: f.miniatura_path,
  }),
}
