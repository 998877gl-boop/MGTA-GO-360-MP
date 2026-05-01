export default function SkeletonCard() {
  return (
    <div
      style={{
        background: '#fff',
        padding: '1.5rem',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '120px',
          background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite',
          borderRadius: '8px',
          marginBottom: '1rem',
        }}
      ></div>
      <div style={{ height: '20px', background: '#e5e7eb', borderRadius: '4px', width: '75%', marginBottom: '0.5rem' }}></div>
      <div style={{ height: '16px', background: '#e5e7eb', borderRadius: '4px', width: '60%' }}></div>
    </div>
  )
}
