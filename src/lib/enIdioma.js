// enIdioma(fila, 'titulo', 'en') -> titulo_en. Si falta, devuelve el español.
export function enIdioma(fila, campo, idioma) {
  return fila[`${campo}_${idioma}`] || fila[`${campo}_es`]
}
