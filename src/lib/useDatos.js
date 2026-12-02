import { useQuery, useQueryClient } from '@tanstack/react-query'
import * as datos from './datos'

// Hooks para leer el contenido publicado. Así se usan en una página:
//
//   const { data, isPending, isLoadingError, refetch } = useProyectos()
//   if (isPending) return <Esqueleto seccion="proyectos" />
//   if (isLoadingError) return <EstadoError alReintentar={refetch} />
//   if (data.length === 0) return <EstadoVacio seccion="proyectos" />
//
// isLoadingError (y no isError): si ya hay datos en pantalla y falla una
// actualización de fondo, se quedan los datos.

export function useProyectos() {
  return useQuery({ queryKey: ['proyectos'], queryFn: datos.leerProyectos })
}

// data es null si el proyecto no existe o no está publicado.
// Si la lista ya se descargó, empieza con ese dato y no hay que esperar.
export function useProyecto(slug) {
  const cliente = useQueryClient()

  return useQuery({
    queryKey: ['proyectos', slug],
    queryFn: () => datos.leerProyecto(slug),
    initialData: () =>
      cliente.getQueryData(['proyectos'])?.find((p) => p.slug === slug),
    initialDataUpdatedAt: () =>
      cliente.getQueryState(['proyectos'])?.dataUpdatedAt,
  })
}

export function useHabilidades() {
  return useQuery({ queryKey: ['habilidades'], queryFn: datos.leerHabilidades })
}

export function useTrayectoria() {
  return useQuery({ queryKey: ['trayectoria'], queryFn: datos.leerTrayectoria })
}

export function useCertificados() {
  return useQuery({
    queryKey: ['certificados'],
    queryFn: datos.leerCertificados,
  })
}

// useFotos('inicio'), useFotos('sobre_mi') o useFotos('hobbies').
export function useFotos(lugar) {
  return useQuery({
    queryKey: ['fotos', lugar],
    queryFn: () => datos.leerFotos(lugar),
  })
}

export function useObras() {
  return useQuery({ queryKey: ['obras'], queryFn: datos.leerObras })
}

export function useVideos() {
  return useQuery({ queryKey: ['videos'], queryFn: datos.leerVideos })
}

export function useHobbies() {
  return useQuery({ queryKey: ['hobbies'], queryFn: datos.leerHobbies })
}

// data es una sola fila, no una lista. Puede ser null.
export function useAjustes() {
  return useQuery({ queryKey: ['ajustes'], queryFn: datos.leerAjustes })
}
