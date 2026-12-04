import { TEXTOS } from '../i18n/textos'
import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import Icono from './Icono'
import ImagenRayas from './ImagenRayas'

// Tarjeta de "Fuera del código".
function TarjetaHobby({ hobby, idioma, nivel: Titulo = 'h3' }) {
  return (
    <article className="papel flex w-full flex-col gap-4 rounded-[18px] p-6">
      <div className="flex items-center gap-3.5">
        {hobby.icono && (
          <Icono
            nombre={hobby.icono}
            tamano={42}
            className="text-bermellon-osc"
          />
        )}
        <Titulo className="min-w-0 text-2xl leading-tight font-bold wrap-anywhere">
          {enIdioma(hobby, 'titulo', idioma) || TEXTOS[idioma].falta.titulo}
        </Titulo>
      </div>
      {hobby.imagen_path && (
        <ImagenRayas
          src={urlArchivo('fotos', hobby.imagen_path)}
          alt=""
          ancho={640}
          alto={480}
          className="aspect-4/3 w-full rounded-xl"
        />
      )}
      <p className="wrap-anywhere">{enIdioma(hobby, 'descripcion', idioma)}</p>
    </article>
  )
}

export default TarjetaHobby
