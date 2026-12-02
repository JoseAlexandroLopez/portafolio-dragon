// "Diseño" -> "diseno". Sirve para buscar sin importar tildes ni mayúsculas.
export function simplificar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}

// "Web Perú Misterios" -> "web-peru-misterios". Para direcciones y nombres de archivo.
export function aSlug(texto) {
  return simplificar(texto)
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 60)
    .replace(/^-+|-+$/g, '')
}
