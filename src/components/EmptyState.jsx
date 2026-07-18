export default function EmptyState({ icon = '📭', title = 'Sin resultados', subtitle = '' }) {
  return (
    <div className="text-center py-5">
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{icon}</div>
      <h5 className="fw-semibold text-muted">{title}</h5>
      {subtitle && <p className="text-muted small">{subtitle}</p>}
    </div>
  );
}
