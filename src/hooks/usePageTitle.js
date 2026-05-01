import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import blogPosts from '../data/blog-posts.json'

const routeMeta = {
  '/': { title: 'Margarita GO 360 | Vive la isla en un solo lugar', desc: 'Marketplace turístico de Isla de Margarita.' },
  '/ride': { title: 'GO RIDE | Alquiler de vehículos', desc: 'SUV, sedanes y motos con GPS.' },
  '/stay': { title: 'GO STAY | Hoteles y posadas', desc: 'Alojamiento certificado.' },
  '/experience': { title: 'GO EXPERIENCE | Tours y cultura', desc: 'Rutas gastronómicas y historia.' },
  '/adventure': { title: 'GO ADVENTURE | Deportes y naturaleza', desc: 'Kitesurf, buceo y expediciones.' },
  '/blog': { title: 'Blog Margarita GO 360 | Guías de viaje', desc: 'Presupuestos, playas secretas y tips.' },
}

export default function usePageTitle() {
  const { pathname } = useLocation()
  
  useEffect(() => {
    const updateMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', name)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }

    const updateOG = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('property', property)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }

    let meta = routeMeta[pathname]
    let ogImage = '/images/og/og-image.svg'

    if (pathname.startsWith('/blog/')) {
      const slug = pathname.split('/').filter(Boolean).pop()
      const post = blogPosts.find((p) => p.slug === slug)
      if (post) {
        meta = { title: `${post.title} | Blog Margarita GO 360`, desc: post.excerpt }
        if (post.image) ogImage = post.image
      }
    }

    if (!meta) meta = routeMeta['/']

    document.title = meta.title
    updateMeta('description', meta.desc)

    const origin = window.location.origin
    updateOG('og:title', meta.title)
    updateOG('og:description', meta.desc)
    updateOG('og:image', origin + ogImage)
    updateOG('og:url', origin + pathname)
    updateOG('og:type', pathname === '/' ? 'website' : 'article')

    updateOG('twitter:card', 'summary_large_image')
    updateOG('twitter:title', meta.title)
    updateOG('twitter:description', meta.desc)
    updateOG('twitter:image', origin + ogImage)

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
    const addHreflang = (hreflang) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = hreflang
      link.href = origin + pathname
      document.head.appendChild(link)
    }
    addHreflang('es')
    addHreflang('pt-BR')
    addHreflang('en')
    addHreflang('x-default')
  }, [pathname])
}
