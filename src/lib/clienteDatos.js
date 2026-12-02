import { QueryClient } from '@tanstack/react-query'

// Memoria de los datos del sitio: cada lista se pide una vez y se comparte.
export const clienteDatos = new QueryClient({
  defaultOptions: {
    queries: {
      // Durante un minuto no vuelve a pedir lo mismo.
      staleTime: 60_000,
      // Un reintento automático; después se muestra EstadoError.
      retry: 1,
      // Sin internet muestra el error, en vez de esperar sin fin...
      networkMode: 'always',
      // ...y cuando vuelve la conexión, lo intenta solo.
      refetchOnReconnect: true,
    },
  },
})
