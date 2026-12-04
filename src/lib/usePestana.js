import { useEffect } from 'react'

const MAXIMO = 160 // los buscadores cortan lo que pasa de aquí

function acortar(texto) {
  if (texto.length <= MAXIMO) return texto
  return `${texto.slice(0, texto.lastIndexOf(' ', MAXIMO - 1))}…`
}

// Cambia el título de la pestaña y la meta description.
export function usePestana(titulo, descripcion) {
  useEffect(() => {
    document.title = titulo
  }, [titulo])

  useEffect(() => {
    if (!descripcion) return
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', acortar(descripcion))
  }, [descripcion])
}
