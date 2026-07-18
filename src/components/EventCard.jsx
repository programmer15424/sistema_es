import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const CATEGORY_ICONS = {
  Conferencia: '🎤',
  Taller: '🔧',
  Seminario: '📚',
  Charla: '💬',
};

export default function EventCard({ evento, onDelete }) {
  const icon = CATEGORY_ICONS[evento.categoria] || '📅';
  return (
    <div
      className="card h-100"
      style={{
        background: 'linear-gradient(145deg, #1e2a3a, #16213e)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '16px',
        transition: 'transform 0.2s, box-shadow 0.2s',
        color: '#e0e0e0',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.4)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <span style={{ fontSize: '2rem' }}>{icon}</span>
          <StatusBadge status={evento.estado} />
        </div>
        <h5 className="card-title fw-bold mb-1" style={{ color: '#fff' }}>{evento.nombre}</h5>
        <p className="card-text small text-muted mb-3" style={{ flexGrow: 1 }}>
          {evento.descripcion?.substring(0, 100)}...
        </p>
        <div className="d-flex flex-column gap-1 mb-3" style={{ fontSize: '0.82rem', color: '#c5d9ec' }}>
          <span>📍 {evento.lugar}</span>
          <span>📅 {evento.fecha} — {evento.hora}</span>
          <span>🏷️ {evento.categoria} | 👤 Cap. {evento.capacidadMaxima}</span>
        </div>
        <div className="d-flex gap-2 mt-auto">
          <Link
            to={`/events/${evento.id}`}
            className="btn btn-sm flex-fill"
            style={{ background: '#e94560', color: '#fff', borderRadius: '8px' }}
          >
            Ver detalle
          </Link>
          <Link
            to={`/events/${evento.id}/edit`}
            className="btn btn-sm btn-outline-light"
            style={{ borderRadius: '8px' }}
          >
            ✏️
          </Link>
          <button
            className="btn btn-sm btn-outline-danger"
            style={{ borderRadius: '8px' }}
            onClick={() => onDelete(evento.id)}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
