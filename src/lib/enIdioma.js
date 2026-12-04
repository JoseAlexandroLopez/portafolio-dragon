// enIdioma(fila, 'titulo', 'en') -> titulo_en. Si está vacío, devuelve el español.
export function enIdioma(fila, campo, idioma) {
  const texto = fila[`${campo}_${idioma}`]
  return texto?.trim() ? texto : fila[`${campo}_es`]
}
