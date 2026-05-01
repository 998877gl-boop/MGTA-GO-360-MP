export default function OptimizedImage({ src, srcSet, sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw', alt, aspectRatio = '16/9', priority = false }) {
  return (
    <div style={{
      position: 'relative', width: '100%', aspectRatio,
      background: '#f3f4f6', borderRadius: '12px', overflow: 'hidden'
    }}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          objectFit: 'cover', opacity: 0, transition: 'opacity 0.4s ease',
          transform: 'scale(1.02)', filter: 'blur(8px)'
        }}
        onLoad={(e) => {
          e.currentTarget.style.opacity = '1'
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.filter = 'blur(0)'
        }}
        onError={(e) => { e.currentTarget.style.opacity = '0.3' }}
      />
    </div>
  )
}
