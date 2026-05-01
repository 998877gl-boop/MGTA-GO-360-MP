import { Component } from 'react'
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', background: '#f9f9f9', minHeight: '60vh' }}>
          <h2 style={{ color: '#d32f2f' }}>⚠️ Algo salió mal</h2>
          <p>La conexión o los datos no cargaron correctamente.</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              background: '#FF7F50',
              color: '#fff',
              border: 'none',
              padding: '0.5rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              marginTop: '1rem',
            }}
          >
            Recargar página
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
