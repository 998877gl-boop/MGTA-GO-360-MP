import { useParams, Link } from 'react-router-dom'
import posts from '../../data/blog-posts.json'
import OptimizedImage from '../../components/ui/OptimizedImage'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div style={{textAlign:'center', padding:'4rem 1rem'}}>
        <h2>Post no encontrado</h2>
        <Link to="/blog" style={{color:'var(--primary)'}}>Volver al blog</Link>
      </div>
    )
  }

  return (
    <article style={{maxWidth:'800px', margin:'0 auto', padding:'2rem 1rem'}}>
      <header style={{marginBottom:'2rem'}}>
        <div style={{marginBottom:'1.5rem'}}>
          <OptimizedImage 
            src={`/images/blog/${post.slug}.webp`}
            alt={post.title}
            aspectRatio="16/9"
            priority={true}
          />
        </div>
        <div style={{fontSize:'0.85rem', color:'var(--text-muted)', marginBottom:'0.5rem'}}>
          {post.category.toUpperCase()} • {post.readingTime} min de lectura
        </div>
        <h1 style={{fontSize:'2rem', color:'var(--text-primary)', marginBottom:'1rem', lineHeight:'1.2'}}>{post.title}</h1>
        <div style={{display:'flex', alignItems:'center', gap:'1rem', color:'var(--text-secondary)', fontSize:'0.9rem'}}>
          <span>Por {post.author}</span>
          <span>•</span>
          <time>{new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
        </div>
      </header>

      <div 
        style={{fontSize:'1.1rem', lineHeight:'1.8', color:'var(--text-secondary)'}}
        dangerouslySetInnerHTML={{__html: post.content}}
      />

      <footer style={{marginTop:'3rem', paddingTop:'2rem', borderTop:'1px solid #eee', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <Link to="/blog" style={{color:'var(--primary)', textDecoration:'none', fontWeight:'bold'}}>← Volver al blog</Link>
        <a
          href={`https://wa.me/584123573230?text=${encodeURIComponent(`Hola, leí "${post.title}" y tengo una pregunta`)}`}
          target="_blank"
          rel="noopener"
          style={{background:'#25D366', color:'#fff', padding:'0.5rem 1rem', borderRadius:'8px', textDecoration:'none', fontSize:'0.9rem'}}
        >
          💬 Preguntar por WhatsApp
        </a>
      </footer>
    </article>
  )
}
