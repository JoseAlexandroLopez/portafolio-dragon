import { Component } from 'react'
import Marco from '../Marco'
import EstadoError from './EstadoError'

// Si una parte de la página no se pudo descargar (sin internet, o se publicó una
// versión nueva), muestra el error en vez de dejar todo en blanco.
class LimiteError extends Component {
  state = { fallo: false }

  static getDerivedStateFromError() {
    return { fallo: true }
  }

  render() {
    if (!this.state.fallo) return this.props.children
    return (
      <Marco>
        <EstadoError
          titulo="h1"
          alReintentar={() => window.location.reload()}
        />
      </Marco>
    )
  }
}

export default LimiteError
