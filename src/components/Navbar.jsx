import { Link, NavLink } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import { useCurrency } from '../context/CurrencyContext'

function PrefetchLink({ to, children, onMouseEnter, ...props }) {
  const handleMouseEnter = (e) => {
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.href = to
    document.head.appendChild(link)
    if (onMouseEnter) onMouseEnter(e)
  }
  return (
    <NavLink to={to} onMouseEnter={handleMouseEnter} {...props}>
      {children}
    </NavLink>
  )
}
export default function Navbar() {
  const { lang, setLang, t } = useI18n()
  const { currency, setCurrency } = useCurrency()
  const n = t.nav || {}
  const linkStyle = { textDecoration: 'none', color: 'inherit' }
  const activeStyle = { fontWeight: 'bold', borderBottom: '2px solid #FF7F50' }
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        borderBottom: '1px solid #eee',
        background: '#fff',
      }}
      aria-label="Navegación principal"
    >
      <Link to="/" style={{ fontWeight: 'bold', ...linkStyle }}>
        Margarita GO 360
      </Link>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <PrefetchLink to="/" end style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
          {n.home}
        </PrefetchLink>
        <PrefetchLink to="/ride" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
          {n.ride}
        </PrefetchLink>
        <PrefetchLink to="/stay" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
          {n.stay}
        </PrefetchLink>
        <PrefetchLink to="/experience" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
          {n.exp}
        </PrefetchLink>
        <PrefetchLink to="/adventure" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
          {n.adv}
        </PrefetchLink>
        <PrefetchLink to="/blog" style={({ isActive }) => (isActive ? activeStyle : linkStyle)}>
          Blog
        </PrefetchLink>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button
          onClick={() => setLang('es')}
          aria-label="Cambiar idioma a ES"
          style={{
            fontWeight: lang === 'es' ? 'bold' : 'normal',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          ES
        </button>
        <button
          onClick={() => setLang('pt')}
          aria-label="Cambiar idioma a PT"
          style={{
            fontWeight: lang === 'pt' ? 'bold' : 'normal',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          PT
        </button>
        <button
          onClick={() => setLang('en')}
          aria-label="Cambiar idioma a EN"
          style={{
            fontWeight: lang === 'en' ? 'bold' : 'normal',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          EN
        </button>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          style={{
            background: '#f0f0f0',
            border: '1px solid #ddd',
            padding: '0.25rem',
            borderRadius: '4px',
            fontSize: '0.8rem',
            cursor: 'pointer',
          }}
        >
          <option value="USD">USD</option>
          <option value="BRL">BRL</option>
          <option value="VES">VES</option>
        </select>
        <a
          href="https://wa.me/584123573230?text=Hola%20ALMA,%20necesito%20ayuda%20con%20mi%20viaje"
          target="_blank"
          rel="noopener"
          style={{
            background: '#FF7F50',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          💬 {n.chat}
        </a>
      </div>
    </nav>
  )
}
