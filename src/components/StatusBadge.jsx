const STATUS_MAP = {
  Programado: { bg: '#17a2b8', icon: '🕐' },
  'En curso': { bg: '#28a745', icon: '▶️' },
  Finalizado: { bg: '#6c757d', icon: '✅' },
};

export default function StatusBadge({ status }) {
  const config = STATUS_MAP[status] || { bg: '#6c757d', icon: '❓' };
  return (
    <span
      className="badge d-inline-flex align-items-center gap-1 px-2 py-1"
      style={{ background: config.bg, borderRadius: '12px', fontSize: '0.78rem' }}
    >
      <span>{config.icon}</span>
      {status}
    </span>
  );
}
