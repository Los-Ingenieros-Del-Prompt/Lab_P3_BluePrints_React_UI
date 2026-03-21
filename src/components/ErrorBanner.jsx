/**
 * ErrorBanner.jsx
 * Muestra un banner de error con botón opcional de reintento.
 */
export default function ErrorBanner({ message, onRetry }) {
  if (!message) return null
  return (
    <div
      role="alert"
      style={{
        background: '#7f1d1d',
        border: '1px solid #991b1b',
        borderRadius: 10,
        padding: '10px 14px',
        color: '#fca5a5',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
      }}
    >
      <span style={{ flex: 1 }}>{message}</span>
      {onRetry && (
        <button
          className="btn"
          style={{ color: '#fca5a5', borderColor: '#991b1b' }}
          onClick={onRetry}
        >
          Reintentar
        </button>
      )}
    </div>
  )
}
