export default function VerifiedBadge() {
  return (
    <span
      title="Proveedor verificado por Margarita GO 360"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        background: '#e6fffa',
        color: '#047857',
        fontSize: '0.7rem',
        fontWeight: '600',
        padding: '2px 8px',
        borderRadius: '999px',
        border: '1px solid #a7f3d0',
        cursor: 'default',
      }}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      GO Certified
    </span>
  )
}

