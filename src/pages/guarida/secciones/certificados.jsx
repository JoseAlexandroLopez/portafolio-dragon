import { z } from 'zod'
import CampoPdf from '../../../components/guarida/formulario/CampoPdf'
import CamposBilingues from '../../../components/guarida/formulario/CamposBilingues'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import TarjetaCertificado from '../../../components/TarjetaCertificado'
import { IDIOMA } from '../../../data/idiomaPanel'
import { COMUNES } from '../../../data/textosPanel'
import { archivo, bilingue, fecha, texto, url } from '../../../lib/esquemas'
import { fechaLegible } from '../../../lib/fechas'

const TEXTOS = {
  es: {
    nuevo: 'Nuevo certificado',
    editar: 'Editar certificado',
    nombre: 'Nombre',
    institucion: 'Institución',
    fecha: 'Fecha',
    siglas: 'Siglas del sello',
    siglasAyuda: 'Hasta 6 letras.',
    credencial: 'ID de la credencial',
    verificacion: 'Enlace para verificarlo',
    pdf: 'PDF del certificado',
    pdfAyuda:
      'Cualquiera con el enlace podrá abrirlo, aunque no esté publicado. Revisa que no muestre tu DNI ni otros datos personales.',
  },
  en: {
    nuevo: 'New certificate',
    editar: 'Edit certificate',
    nombre: 'Name',
    institucion: 'Institution',
    fecha: 'Date',
    siglas: 'Seal initials',
    siglasAyuda: 'Up to 6 letters.',
    credencial: 'Credential ID',
    verificacion: 'Verification link',
    pdf: 'Certificate PDF',
    pdfAyuda:
      'Anyone with the link can open it, even if it is not published. Check that it does not show your ID number or other personal data.',
  },
}
const t = { ...COMUNES, ...TEXTOS[IDIOMA] }

const esquema = z.object({
  ...bilingue('nombre', 160, { obligatorio: true }),
  institucion: texto(160),
  fecha: fecha(),
  siglas: texto(6),
  credencial_id: texto(120),
  url_verificacion: url(),
  archivo_path: archivo(),
  publicado: z.boolean(),
})

const vacio = {
  nombre_es: '',
  nombre_en: '',
  institucion: '',
  fecha: '',
  siglas: '',
  credencial_id: '',
  url_verificacion: '',
  archivo_path: null,
  publicado: false,
}

function campos() {
  return (
    <>
      <CamposBilingues
        campos={[
          { nombre: 'nombre', etiqueta: t.nombre, obligatorio: true, ancho: true },
        ]}
      />
      <CampoTexto nombre="institucion" etiqueta={t.institucion} />
      <div className="grid gap-4.5 sm:grid-cols-2">
        <CampoTexto
          nombre="fecha"
          etiqueta={t.fecha}
          ayuda={t.fechaAyuda}
          placeholder="2026-03-10"
        />
        <CampoTexto
          nombre="siglas"
          etiqueta={t.siglas}
          ayuda={t.siglasAyuda}
          placeholder="CCNA"
        />
        <CampoTexto nombre="credencial_id" etiqueta={t.credencial} />
        <CampoTexto
          nombre="url_verificacion"
          etiqueta={t.verificacion}
          type="url"
          placeholder="https://"
        />
      </div>
      <CampoPdf nombre="archivo_path" etiqueta={t.pdf} ayuda={t.pdfAyuda} />
      <Interruptor nombre="publicado" etiqueta={t.publicado} />
    </>
  )
}

function vistaPrevia(valores, idioma) {
  return (
    <div className="papel w-full rounded-2xl p-5">
      <TarjetaCertificado certificado={valores} idioma={idioma} />
    </div>
  )
}

export const certificados = {
  tabla: 'certificados',
  bucket: 'certificados',
  textos: t,
  esquema,
  vacio,
  campos,
  vistaPrevia,
  nombrar: (fila) => fila.nombre_es,
  buscarEn: (f) => [
    f.nombre_es,
    f.nombre_en,
    f.institucion,
    f.siglas,
    f.credencial_id,
    f.fecha,
  ],
  resumir: (f) => ({
    titulo: f.nombre_es,
    detalle: [f.siglas, f.institucion, fechaLegible(f.fecha, IDIOMA)]
      .filter(Boolean)
      .join(' · '),
    icono: 'medalla',
  }),
}
