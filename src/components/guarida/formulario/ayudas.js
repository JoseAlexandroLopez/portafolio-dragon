// Estilo común de las cajas de texto del panel.
export const CAJA =
  'w-full rounded-lg border border-piedra bg-sumi px-3.5 py-2.5 min-h-11 font-normal text-washi aria-invalid:border-bermellon'

// Une la caja con su ayuda y su error para los lectores de pantalla.
export function describir(id, ayuda, error) {
  const ids = [ayuda && `${id}-ayuda`, error && `${id}-error`].filter(Boolean)
  return {
    'aria-describedby': ids.join(' ') || undefined,
    'aria-invalid': Boolean(error),
  }
}
