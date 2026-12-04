import { TEXTOS } from '../i18n/textos'
import { enIdioma } from '../lib/enIdioma'
import { fechaLegible } from '../lib/fechas'
import { urlArchivo } from '../lib/urlArchivo'
import { useEnPantalla } from '../lib/useEnPantalla'
import Sello from './certificados/Sello'
import EnlaceExterno from './EnlaceExterno'

function Dato({ nombre, valor }) {
  if (!valor) return null
  return (
    <div className="wrap-anywhere">
      <dt className="inline font-bold">{nombre}: </dt>
      <dd className="inline">{valor}</dd>
    </div>
  )
}

// Cae cuando ya está a la vista: en el celular, el detalle queda más abajo.
// Con "luego" espera a que el libro termine de aparecer.
function SelloQueCae({ luego, ...props }) {
  const [marco, vista] = useEnPantalla(0.9)

  return (
    <span ref={marco} className="m-1 block self-start">
      <Sello
        className={`w-33 -rotate-4 ${
          !vista
            ? 'motion-safe:opacity-0'
            : luego
              ? 'motion-safe:animate-sello-luego'
              : 'motion-safe:animate-sello'
        }`}
        {...props}
      />
    </span>
  )
}

// Detalle de un sello, sobre papel. Lo que no se llenó en el panel no sale.
// "numero" es su puesto en el libro: '01'.
function TarjetaCertificado({
  certificado,
  idioma,
  numero,
  color,
  selloLuego = false,
  nivel: Titulo = 'h3',
}) {
  const t = TEXTOS[idioma].certificados
  const {
    siglas,
    institucion,
    fecha,
    credencial_id: credencial,
    url_verificacion: verificacion,
    archivo_path: archivo,
  } = certificado
  const pdf = urlArchivo('certificados', archivo)

  return (
    <article className="flex w-full flex-wrap gap-x-7 gap-y-6">
      <SelloQueCae siglas={siglas} color={color} luego={selloLuego} />
      <div className="min-w-0 flex-[1_1_13rem]">
        <p className="font-titulo text-xs font-bold tracking-[0.24em] text-bermellon-osc uppercase">
          {t.sello} {numero}
        </p>
        <Titulo className="mt-2 text-2xl leading-tight font-bold wrap-anywhere">
          {enIdioma(certificado, 'nombre', idioma) || TEXTOS[idioma].falta.nombre}
        </Titulo>
        <dl className="mt-3.5 flex flex-col gap-1 leading-relaxed text-linea">
          <Dato nombre={t.institucion} valor={institucion} />
          <Dato nombre={t.fecha} valor={fechaLegible(fecha, idioma)} />
          <Dato nombre={t.credencial} valor={credencial} />
        </dl>
        {(pdf || verificacion) && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {pdf && <EnlaceExterno href={pdf}>{t.pdf}</EnlaceExterno>}
            {verificacion && (
              <EnlaceExterno href={verificacion} variante="secundario">
                {t.verificar}
              </EnlaceExterno>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default TarjetaCertificado
