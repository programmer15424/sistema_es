export default function Loading({ text = 'Cargando...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <div
        className="spinner-border mb-3"
        role="status"
        style={{ width: '3rem', height: '3rem', color: '#e94560' }}
      >
        <span className="visually-hidden">Cargando...</span>
      </div>
      <p className="text-muted fw-medium">{text}</p>
    </div>
  );
}
