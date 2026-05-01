import vehicles from '../../data/vehicles.json'
import OptimizedImage from '../../components/ui/OptimizedImage'
import FadeIn from '../../components/ui/FadeIn'
import { getWhatsAppLink } from '../../utils/whatsapp'
import { useCurrency } from '../../context/CurrencyContext'
import VerifiedBadge from '../../components/ui/VerifiedBadge'
export default function Ride() {
  const { convertPrice, currency } = useCurrency()
  return (
    <section style={{padding:'2rem 1rem', maxWidth:'1000px', margin:'0 auto'}}>
      <FadeIn>
        <h2 style={{marginBottom:'1.5rem', color:'var(--primary)', fontSize:'1.8rem', fontWeight:'700', textAlign:'center'}}>🚗 GO RIDE</h2>
      </FadeIn>
      <div className="grid-cards">
        {vehicles.map((v, index) => (
          <FadeIn key={v.id} delay={index * 0.1}>
            <div className="card-hover">
              <OptimizedImage 
                src={`/images/products/veh-${v.id}-768.webp`}
                alt={v.name} 
                aspectRatio="4/3"
              />
              <div style={{padding:'1.5rem'}}>
                <h3 style={{margin:'0 0 0.5rem', fontSize:'1.15rem', color:'var(--text-primary)', fontWeight:'600', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'0.5rem'}}>
                  <span>{v.name}</span>
                  <VerifiedBadge />
                </h3>
                <p style={{color:'var(--text-secondary)', marginBottom:'0.75rem', fontSize:'0.875rem', lineHeight:'1.5'}}>{v.desc}</p>
                <p style={{fontSize:'0.75rem', color:'var(--text-muted)', marginBottom:'1rem', fontWeight:'500'}}>  {v.zone}</p>
                
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:'1rem', borderTop:'1px solid #f0f0f0'}}>
                  <span style={{fontWeight:'700', color:'var(--primary)', fontSize:'1.1rem'}}>
                     {convertPrice(v.price, currency)}
                   </span>
                  <a 
                    href={getWhatsAppLink(v.name, v.price, 'Vehículo')} 
                    target="_blank" 
                    rel="noopener" 
                    className="btn-primary"
                    style={{background:'#25D366', color:'#fff', padding:'0.5rem 1rem', borderRadius:'8px', textDecoration:'none', fontSize:'0.85rem', fontWeight:'500'}}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
