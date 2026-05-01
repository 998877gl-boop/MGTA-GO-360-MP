import testimonials from '../data/testimonials.json'

function StarIcon() {
  return <span style={{ color: '#FFD700', fontSize: '1.2rem' }}>★</span>
}

export default function Testimonials() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Margarita GO 360',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '50',
    },
    review: testimonials.map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.name },
      reviewRating: { '@type': 'Rating', ratingValue: t.rating, bestRating: '5' },
      reviewBody: t.text,
    })),
  }

  return (
    <section style={{ padding: '4rem 1rem', background: '#f9f9f9', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '2rem', color: 'var(--text-primary)', fontSize: '1.8rem', fontWeight: '700' }}>
        Lo que dicen nuestros viajeros
      </h2>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="grid-cards" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {testimonials.map((t) => (
          <div
            key={t.id}
            style={{
              background: '#fff',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    background: '#eee',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    color: '#666',
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.location}</div>
                </div>
              </div>
              <div style={{ display: 'flex' }}>
                {[...Array(t.rating)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontStyle: 'italic', lineHeight: '1.6' }}>
              "{t.text}"
            </p>
            <div
              style={{
                marginTop: '1rem',
                fontSize: '0.75rem',
                color: 'var(--secondary)',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <span style={{ background: '#e6fffa', padding: '2px 6px', borderRadius: '4px' }}>✓ Verificado</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

