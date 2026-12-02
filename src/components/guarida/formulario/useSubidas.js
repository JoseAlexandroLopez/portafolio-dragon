import { useState } from 'react'
import { useFormularioPanel } from './contexto'

// Subidas en curso de un campo. "subir" es subirImagen o subirPdf y
// "alSubir" recibe la ruta de cada archivo que terminó.
export function useSubidas({ subir, alSubir, varias = false }) {
  const { carpeta, sigueAbierto, registrarSubida, cambiarSubidas } =
    useFormularioPanel()
  const [subidas, setSubidas] = useState([])
  const ocupado = !varias && subidas.some((s) => !s.error)

  function cambiar(id, cambios) {
    setSubidas((lista) =>
      lista.map((s) => (s.id === id ? { ...s, ...cambios } : s)),
    )
  }

  function quitar({ id, vista }) {
    URL.revokeObjectURL(vista)
    setSubidas((lista) => lista.filter((s) => s.id !== id))
  }

  async function agregar(archivos) {
    if (ocupado) return
    const elegidos = varias ? archivos : archivos.slice(0, 1)
    const nuevas = elegidos.map((archivo) => ({
      id: crypto.randomUUID(),
      nombre: archivo.name,
      vista: URL.createObjectURL(archivo),
      progreso: 0,
      error: null,
    }))
    setSubidas((lista) => [...lista.filter((s) => !s.error), ...nuevas])
    cambiarSubidas(nuevas.length)

    // Uno por uno, para que queden en el orden elegido.
    for (const [i, subida] of nuevas.entries()) {
      if (!sigueAbierto()) return
      try {
        const ruta = await subir(elegidos[i], carpeta, (progreso) =>
          cambiar(subida.id, { progreso }),
        )
        if (!registrarSubida(ruta)) return
        alSubir(ruta)
        quitar(subida)
      } catch (fallo) {
        cambiar(subida.id, { error: fallo.tipo ?? 'subida' })
      }
      cambiarSubidas(-1)
    }
  }

  return { subidas, ocupado, agregar, quitar }
}
