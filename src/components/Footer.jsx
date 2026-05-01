export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{background:'#1E3A5F', color:'#fff', padding:'3rem 1rem 1.5rem', marginTop:'auto'}}>
      <div style={{maxWidth:'1000px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'2rem', marginBottom:'2rem'}}>
        <div>
          <h4 style={{marginBottom:'0.5rem', color:'#40E0D0'}}>Margarita GO 360</h4>
          <p style={{fontSize:'0.9rem', color:'#cbd5e1', lineHeight:'1.5'}}>Tu marketplace turístico integral en Isla de Margarita.</p>
        </div>
        <div>
          <h4 style={{marginBottom:'0.5rem'}}>Navegación</h4>
          <ul style={{listStyle:'none', padding:0, margin:0, fontSize:'0.9rem', color:'#cbd5e1'}}>
            <li style={{marginBottom:'0.25rem'}}><a href="/" style={{color:'inherit', textDecoration:'none'}}>Inicio</a></li>
            <li style={{marginBottom:'0.25rem'}}><a href="/ride" style={{color:'inherit', textDecoration:'none'}}>GO RIDE</a></li>
            <li style={{marginBottom:'0.25rem'}}><a href="/stay" style={{color:'inherit', textDecoration:'none'}}>GO STAY</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{marginBottom:'0.5rem'}}>Legal</h4>
          <ul style={{listStyle:'none', padding:0, margin:0, fontSize:'0.9rem', color:'#cbd5e1'}}>
            <li style={{marginBottom:'0.25rem'}}><a href="/terminos" style={{color:'inherit', textDecoration:'none'}}>Términos</a></li>
            <li style={{marginBottom:'0.25rem'}}><a href="/privacidad" style={{color:'inherit', textDecoration:'none'}}>Privacidad</a></li>
            <li style={{marginBottom:'0.25rem'}}><a href="/cancelaciones" style={{color:'inherit', textDecoration:'none'}}>Cancelaciones</a></li>
          </ul>
        </div>
        <div>
          <h4 style={{marginBottom:'0.5rem'}}>Síguenos</h4>
          <div style={{display:'flex', gap:'1rem', alignItems:'center'}}>
            <a href="#" aria-label="Instagram" style={{color:'#cbd5e1', fontSize:'1.5rem', textDecoration:'none'}}>📷</a>
            <a href="#" aria-label="YouTube" style={{color:'#cbd5e1', fontSize:'1.5rem', textDecoration:'none'}}>▶️</a>
            <a href="#" aria-label="X/Twitter" style={{color:'#cbd5e1', fontSize:'1.5rem', textDecoration:'none'}}>𝕏</a>
          </div>
          <p style={{fontSize:'0.8rem', color:'#94a3b8', marginTop:'0.5rem'}}>(Links en actualización)</p>
        </div>
      </div>
      <div style={{borderTop:'1px solid #334155', paddingTop:'1.5rem', textAlign:'center', fontSize:'0.85rem', color:'#94a3b8'}}>
        © {year} Margarita GO 360. Todos los derechos reservados.
      </div>
    </footer>
  )
}
