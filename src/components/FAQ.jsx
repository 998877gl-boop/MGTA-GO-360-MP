import { useState } from 'react'
const faqs = [
  {
    q: '¿Cómo reservo un vehículo o hotel?',
    a: 'Usa nuestro chat con ALMA o el botón WhatsApp para reservar directamente con los proveedores certificados.',
  },
  {
    q: '¿Puedo pagar en dólares o bolívares?',
    a: 'Sí, aceptamos USD, BRL y VES según la preferencia del proveedor.',
  },
  {
    q: '¿Es seguro alquilar en Margarita GO 360?',
    a: 'Todos nuestros proveedores tienen el sello GO Certified y GPS en tiempo real.',
  },
]
export default function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section style={{ padding: '2rem 1rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Preguntas Frecuentes</h2>
      {faqs.map((f, i) => (
        <div key={i} style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: '100%',
              textAlign: 'left',
              background: 'none',
              border: 'none',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            {f.q} {open === i ? '−' : '+'}
          </button>
          {open === i && <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>{f.a}</p>}
        </div>
      ))}
    </section>
  )
}
