import adventures from '../../data/adventures.json'
import { getWhatsAppLink } from '../../utils/whatsapp'
import OptimizedImage from '../../components/ui/OptimizedImage'
import { useCurrency } from '../../context/CurrencyContext'
import VerifiedBadge from '../../components/ui/VerifiedBadge'
export default function Adventure() {
  const { convertPrice, currency } = useCurrency()
  return (
    <section style={{padding:'2rem 1rem', maxWidth:'1000px', margin:'0 auto'}}>
      <h2 style={{marginBottom:'1.5rem', color:'var(--text-primary)', fontSize:'1.8rem', fontWeight:'700'}}>🌊 GO ADVENTURE</h2>
      <div className="grid-cards">
        {adventures.map(a => (
          <div key={a.id} className="card-hover">
            <OptimizedImage 
              src={`/images/products/adv-${a.id}-768.webp`}
              srcSet={`/images/products/adv-${a.id}-480.webp 480w, /images/products/adv-${a.id}-768.webp 768w, /images/products/adv-${a.id}-1024.webp 1024w`}
              sizes="(max-width: 768px) 100vw, 33vw"
              alt={a.name}
              aspectRatio="4/3"
            />
            <h3 style={{margin:'0 0 0.5rem', fontSize:'1.15rem', color:'var(--text-primary)', fontWeight:'600', lineHeight:'1.2', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'0.5rem'}}>
              <span>{a.name}</span>
              <VerifiedBadge />
            </h3>
            <p style={{color:'var(--text-secondary)', marginBottom:'0.75rem', fontSize:'0.875rem', lineHeight:'1.5'}}>{a.desc}</p>
            <p style={{fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:'1rem', fontWeight:'500'}}>🎯 {a.zone}</p>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'1rem', borderTop:'1px solid #f0f0f0'}}>
              <span style={{fontWeight:'700', color:'var(--text-primary)', fontSize:'1.1rem'}}>{convertPrice(a.price, currency)}</span>
              <a href={getWhatsAppLink(a.name, a.price, 'Aventura')} target="_blank" rel="noopener" style={{background:'#25D366', color:'#fff', padding:'0.5rem 1rem', borderRadius:'8px', textDecoration:'none', fontSize:'0.85rem', fontWeight:'500'}}>WhatsApp</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
