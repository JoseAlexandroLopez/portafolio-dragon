import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { clienteDatos } from './lib/clienteDatos'
import { precargarPaginas } from './lib/paginas'

precargarPaginas()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={clienteDatos}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
