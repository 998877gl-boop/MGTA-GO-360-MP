import { Link } from 'react-router-dom'
import posts from '../../data/blog-posts.json'
import OptimizedImage from '../../components/ui/OptimizedImage'
export default function Blog() {
  return (
    <section style={{padding:'2rem 1rem', maxWidth:'1000px', margin:'0 auto'}}>
      <h2 style={{marginBottom:'1.5rem', color:'var(--text-primary)', fontSize:'1.8rem', fontWeight:'700'}}>📖 Guías & Consejos de Margarita</h2>
      <div className="grid-cards">
        {posts.map(post => (
          <article key={post.id} style={{background:'#fff', padding:'1.5rem', borderRadius:'12px', boxShadow:'0 4px 12px rgba(0,0,0,0.05)', display:'flex', flexDirection:'column'}}>
            <div style={{marginBottom:'1rem'}}>
              <OptimizedImage 
                src={`/images/blog/${post.slug}.webp`}
                alt={post.title}
                aspectRatio="16/9"
                priority={false}
              />
            </div>
            <div style={{fontSize:'0.8rem', color:'var(--text-muted)', marginBottom:'0.5rem'}}>{post.date}</div>
            <h3 style={{margin:'0 0 0.5rem', fontSize:'1.1rem', color:'var(--text-primary)'}}>{post.title}</h3>
            <p style={{color:'var(--text-secondary)', marginBottom:'1rem', fontSize:'0.9rem', flex:'1'}}>{post.excerpt}</p>
            <Link to={`/blog/${post.slug}`} style={{color:'var(--primary)', textDecoration:'none', fontWeight:'bold', fontSize:'0.9rem'}}>Leer más →</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
