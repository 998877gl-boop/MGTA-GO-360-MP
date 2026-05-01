import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '4rem', color: '#eee' }}>404</h1>
      <h2>Página no encontrada</h2>
      <p>Lo que buscas no existe o fue movido.</p>
      <Link to="/" style={{ color: 'var(--dark)', fontWeight: 'bold', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
        Volver al inicio
      </Link>
    </div>
  )
}
