import { useEffect, useState } from 'react'

const MS_ESPERA = 400 // el título de un expediente cambia cuando llegan sus datos

// Al pasar de una página a otra, los lectores de pantalla oyen su título. Al abrir
// el sitio no hace falta: lo dice el navegador.
function AnuncioPagina() {
  const [titulo, setTitulo] = useState('')

  useEffect(() => {
    const primera = window.location.pathname
    let cambio = false
    let espera

    const vigia = new MutationObserver(() => {
      clearTimeout(espera)
      espera = setTimeout(() => {
        cambio ||= window.location.pathname !== primera
        if (cambio) setTitulo(document.title)
      }, MS_ESPERA)
    })
    vigia.observe(document.querySelector('title'), { childList: true })

    return () => {
      clearTimeout(espera)
      vigia.disconnect()
    }
  }, [])

  return (
    <p role="status" className="sr-only">
      {titulo}
    </p>
  )
}

export default AnuncioPagina
