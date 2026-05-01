export default function PlaceholderImage({ alt, aspectRatio = '16/9', color = '#eee' }) {
  return (
    <div 
      role="img" 
      aria-label={alt}
      style={{
        width: '100%',
        aspectRatio: aspectRatio,
        background: `linear-gradient(135deg, ${color}44, ${color}22)`,
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#666',
        fontSize: '2rem'
      }}
    >
      🖼️
    </div>
  )
}

// Nota: Cuando tengas imágenes reales, usa:
// <img src="/images/xxx.webp" alt={alt} loading="lazy" decoding="async" style={{width:'100%', height:'auto', borderRadius:'8px'}} />
