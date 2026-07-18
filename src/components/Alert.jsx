export default function Alert({ type = 'danger', message, onClose }) {
  if (!message) return null;
  const colors = {
    danger: '#e94560',
    success: '#28a745',
    warning: '#ffc107',
    info: '#17a2b8',
  };
  return (
    <div
      className="alert d-flex align-items-center justify-content-between"
      style={{
        background: `${colors[type]}18`,
        border: `1px solid ${colors[type]}40`,
        borderLeft: `4px solid ${colors[type]}`,
        borderRadius: '8px',
        color: colors[type],
        fontWeight: 500,
      }}
      role="alert"
    >
      <span>{message}</span>
      {onClose && (
        <button type="button" className="btn-close btn-close-sm" onClick={onClose} aria-label="Cerrar" />
      )}
    </div>
  );
}
