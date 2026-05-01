import { Link } from 'react-router-dom'
import OptimizedImage from '../../components/ui/OptimizedImage'
import { getWhatsAppLink } from '../../utils/whatsapp'
import Testimonials from '../../components/Testimonials'
import FAQ from '../../components/FAQ'

export default function Home() {
  return (
    <>
      <section style={{position:'relative', minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', textAlign:'center', color:'#fff'}}>
        <div style={{position:'absolute', top:0, left:0, width:'100%', height:'100%', zIndex:0}}>
          <OptimizedImage 
            src="/images/hero/hero-bg.svg"
            alt="Isla de Margarita"
            aspectRatio="16/9"
            priority={true}
          />
          <div style={{position:'absolute', top:0, left:0, width:'100%', height:'100%', background:'linear-gradient(to bottom, rgba(30,58,95,0.3), rgba(30,58,95,0.8))'}}></div>
        </div>

        <div style={{position:'relative', zIndex:1, padding:'4rem 1rem', maxWidth:'800px', margin:'0 auto'}}>
          <h1 style={{fontSize:'2.5rem', fontWeight:'800', marginBottom:'1rem', textShadow:'0 2px 4px rgba(0,0,0,0.5)'}}>Vive Margarita en un solo lugar</h1>
          <p style={{fontSize:'1.2rem', marginBottom:'2rem', opacity:0.9}}>Vehículos, hoteles, tours y aventuras — todo conectado por ALMA</p>
          <a 
            href={getWhatsAppLink("General", "", "Home")} 
            className="btn-primary"
            style={{display:'inline-block', background:'#FF7F50', color:'#fff', padding:'1rem 2rem', borderRadius:'50px', textDecoration:'none', fontWeight:'bold', fontSize:'1.1rem', boxShadow:'0 4px 15px rgba(255,127,80,0.4)'}}
          >
            Explorar Categorías 🌴
          </a>
        </div>
      </section>

      <section style={{padding:'4rem 1rem', maxWidth:'1000px', margin:'-4rem auto 0', position:'relative', zIndex:2}}>
        <h2 style={{ margin: '0 0 1rem', fontSize: '1.25rem', color: 'var(--text-primary)' }}>Explorar</h2>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-around',
            padding: '1rem',
            background: '#f8f9fa',
            borderRadius: '12px',
            marginBottom: '2rem',
          }}
        >
          <span>✅ GO Certified</span>
          <span>🔒 Pagos seguros</span>
          <span>📞 Soporte 24/7</span>
          <span>🌴 +500 experiencias</span>
        </div>
        <div className="grid-cards">
          <Link to="/ride" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
              style={{
                background: '#fff',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                textAlign: 'center',
              }}
            >
              🚗<h3>GO RIDE</h3>
              <p>Alquiler y traslados</p>
            </div>
          </Link>
          <Link to="/stay" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
              style={{
                background: '#fff',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                textAlign: 'center',
              }}
            >
              🏨<h3>GO STAY</h3>
              <p>Alojamiento certificado</p>
            </div>
          </Link>
          <Link to="/experience" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
              style={{
                background: '#fff',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                textAlign: 'center',
              }}
            >
              🎭<h3>GO EXPERIENCE</h3>
              <p>Tours y cultura</p>
            </div>
          </Link>
          <Link to="/adventure" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
              style={{
                background: '#fff',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                textAlign: 'center',
              }}
            >
              🌊<h3>GO ADVENTURE</h3>
              <p>Deportes y naturaleza</p>
            </div>
          </Link>
        </div>
      </section>

      <Testimonials />
      <FAQ />
    </>
  )
}
