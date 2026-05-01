import { Link, useLocation } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import posts from '../data/blog-posts.json'

const routeLabels = {
  '/': 'Inicio',
  '/ride': 'GO RIDE',
  '/stay': 'GO STAY',
  '/experience': 'GO EXPERIENCE',
  '/adventure': 'GO ADVENTURE',
  '/blog': 'Blog',
  '/terminos': 'Términos',
  '/privacidad': 'Privacidad',
  '/cancelaciones': 'Cancelaciones',
}

export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const { lang } = useI18n()
  const paths = pathname.split('/').filter(Boolean)

  const homeLabel = lang === 'en' ? 'Home' : lang === 'pt' ? 'Início' : 'Inicio'

  const getLabel = (href, fallback) => {
    if (href.startsWith('/blog/')) {
      const slug = href.split('/').filter(Boolean)[1]
      const post = posts.find((p) => p.slug === slug)
      if (post) return post.title
    }
    return routeLabels[href] || fallback
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeLabel, item: window.location.origin },
      ...paths.map((path, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: getLabel(`/${paths.slice(0, i + 1).join('/')}`, path),
        item: `${window.location.origin}/${paths.slice(0, i + 1).join('/')}`,
      })),
    ],
  }

  if (pathname === '/') return null

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <nav
        aria-label="Breadcrumb"
        style={{
          padding: '0.5rem 1rem',
          background: 'var(--bg-soft)',
          borderBottom: '1px solid #eee',
          fontSize: '0.85rem',
        }}
      >
        <ol
          style={{
            listStyle: 'none',
            padding: 0,
            margin: '0 auto',
            display: 'flex',
            gap: '0.25rem',
            alignItems: 'center',
            maxWidth: '1000px',
          }}
        >
          <li>
            <Link to="/" style={{ color: 'var(--dark)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
              {homeLabel}
            </Link>
          </li>
          {paths.map((path, i) => {
            const href = `/${paths.slice(0, i + 1).join('/')}`
            const label = getLabel(href, path)
            const isLast = i === paths.length - 1
            return (
              <li key={href} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>/</span>
                {isLast ? (
                  <span style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{label}</span>
                ) : (
                  <Link to={href} style={{ color: 'var(--dark)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                    {label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
