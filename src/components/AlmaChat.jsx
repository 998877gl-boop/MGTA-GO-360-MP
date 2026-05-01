import { useEffect, useRef, useState } from 'react'
export default function AlmaChat() {
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [reply, setReply] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  function simulateReply(next) {
    if (timerRef.current) clearTimeout(timerRef.current)
    setTyping(true)
    setReply('')
    timerRef.current = setTimeout(() => {
      setTyping(false)
      setReply(next)
    }, 800)
  }

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
      {open && (
        <div
          style={{
            background: '#fff',
            width: '300px',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            padding: '1rem',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: '#40E0D0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '8px',
              }}
            >
              🌴
            </div>
            <div>
              <strong style={{ fontSize: '0.9rem' }}>ALMA</strong>
              <div style={{ fontSize: '0.7rem', color: 'green' }}>● En línea</div>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
            ¡Hola! Soy ALMA, tu asistente local. ¿En qué te ayudo hoy?
          </p>
          {typing && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>Escribiendo...</p>}
          {!typing && reply && (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>{reply}</p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.8rem' }}>
            <button
              onClick={() => simulateReply('Perfecto. Mira opciones en GO RIDE o cotiza por WhatsApp.')}
              aria-label="Ver opción: Ver vehículos"
              style={{
                border: '1px solid #ddd',
                background: '#fff',
                padding: '0.3rem 0.6rem',
                borderRadius: '16px',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              Ver vehículos
            </button>
            <button
              onClick={() => simulateReply('Genial. Te recomiendo GO STAY para alojamientos certificados.')}
              aria-label="Ver opción: 🏨 Hoteles"
              style={{
                border: '1px solid #ddd',
                background: '#fff',
                padding: '0.3rem 0.6rem',
                borderRadius: '16px',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              🏨 Hoteles
            </button>
            <button
              onClick={() => simulateReply('Excelente. Revisa GO EXPERIENCE para tours y cultura.')}
              aria-label="Ver opción: 🎭 Tours"
              style={{
                border: '1px solid #ddd',
                background: '#fff',
                padding: '0.3rem 0.6rem',
                borderRadius: '16px',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              🎭 Tours
            </button>
          </div>
          <a
            href="https://wa.me/584123573230?text=Hola%20ALMA,%20necesito%20ayuda%20con%20mi%20viaje"
            target="_blank"
            rel="noopener"
            style={{
              display: 'block',
              background: '#25D366',
              color: '#fff',
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '0.85rem',
            }}
          >
            💬 Cotizar por WhatsApp
          </a>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Abrir asistente virtual"
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: '#FF7F50',
          color: '#fff',
          border: 'none',
          fontSize: '1.5rem',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        }}
      >
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}
