import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getEventoById } from '../api/eventoService';
import Loading from '../components/Loading';
import StatusBadge from '../components/StatusBadge';
import Alert from '../components/Alert';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [evento, setEvento] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEventoById(id)
      .then(({ data }) => setEvento(data))
      .catch(() => setError('No se pudo cargar el evento.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading text="Cargando evento..." />;

  return (
    <div className="container py-4" style={{ maxWidth: '750px' }}>
      <button className="btn btn-link text-muted ps-0 mb-3" onClick={() => navigate('/events')}>
        ← Volver a eventos
      </button>

      {error && <Alert type="danger" message={error} />}

      {evento && (
        <div className="card" style={{ background: 'linear-gradient(145deg,#1e2a3a,#16213e)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', color: '#e0e0e0' }}>
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <h2 className="fw-bold text-white mb-0">{evento.nombre}</h2>
              <StatusBadge status={evento.estado} />
            </div>
            <p className="mb-4" style={{ color: '#c5d9ec' }}>{evento.descripcion}</p>

            <div className="row g-3 mb-4">
              {[
                { icon: '📅', label: 'Fecha', value: evento.fecha },
                { icon: '🕐', label: 'Hora', value: evento.hora },
                { icon: '📍', label: 'Lugar', value: evento.lugar },
                { icon: '🏷️', label: 'Categoría', value: evento.categoria },
                { icon: '👤', label: 'Capacidad máxima', value: evento.capacidadMaxima },
                { icon: '🆔', label: 'ID', value: evento.id },
              ].map(({ icon, label, value }) => (
                <div key={label} className="col-md-6">
                  <div className="p-3" style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="small mb-1" style={{ color: '#9ab8d4' }}>{icon} {label}</div>
                    <div className="fw-semibold" style={{ color: '#ffffff' }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex gap-2">
              <Link
                to={`/events/${evento.id}/edit`}
                className="btn"
                style={{ background: '#e94560', color: '#fff', borderRadius: '10px' }}
              >
                ✏️ Editar
              </Link>
              <Link
                to={`/events/${evento.id}/registrations`}
                className="btn btn-outline-info"
                style={{ borderRadius: '10px' }}
              >
                👥 Ver inscritos
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
