import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventoById } from '../api/eventoService';
import { getParticipantes } from '../api/participanteService';
import { getInscripcionesByEvento, createInscripcion, deleteInscripcion } from '../api/inscripcionService';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import Alert from '../components/Alert';
import StatusBadge from '../components/StatusBadge';

export default function EventRegistrations() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [evento, setEvento] = useState(null);
  const [inscripciones, setInscripciones] = useState([]);
  const [allParticipants, setAllParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [selectedParticipant, setSelectedParticipant] = useState('');
  const [inscribiendo, setInscribiendo] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [evRes, insRes, parRes] = await Promise.all([
        getEventoById(id),
        getInscripcionesByEvento(id),
        getParticipantes(),
      ]);
      setEvento(evRes.data);
      setInscripciones(insRes.data);
      setAllParticipants(parRes.data);
    } catch {
      setAlert({ type: 'danger', message: 'Error al cargar los datos.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [id]);

  const inscritosIds = inscripciones.map((i) => i.participanteId);
  const inscritosData = allParticipants.filter((p) => inscritosIds.includes(p.id));
  const disponibles = allParticipants.filter((p) => !inscritosIds.includes(p.id));

  const handleInscribir = async (e) => {
    e.preventDefault();
    if (!selectedParticipant) return;
    if (inscritosData.length >= (evento?.capacidadMaxima || 0)) {
      setAlert({ type: 'warning', message: 'El evento ha alcanzado su capacidad máxima.' });
      return;
    }
    setInscribiendo(true);
    try {
      await createInscripcion({ eventoId: Number(id), participanteId: Number(selectedParticipant) });
      setAlert({ type: 'success', message: 'Participante inscrito correctamente.' });
      setSelectedParticipant('');
      await fetchData();
    } catch {
      setAlert({ type: 'danger', message: 'Error al inscribir participante.' });
    } finally {
      setInscribiendo(false);
    }
  };

  const handleDesinscribir = async (inscripcionId) => {
    try {
      await deleteInscripcion(inscripcionId);
      setAlert({ type: 'success', message: 'Participante desinscrito.' });
      await fetchData();
    } catch {
      setAlert({ type: 'danger', message: 'Error al desinscribir.' });
    }
  };

  if (loading) return <Loading text="Cargando inscripciones..." />;

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <button className="btn btn-link text-muted ps-0 mb-3" onClick={() => navigate(`/events/${id}`)}>
        ← Volver al evento
      </button>

      {evento && (
        <div className="d-flex align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold text-white mb-1">👥 Inscritos: {evento.nombre}</h2>
            <div className="d-flex align-items-center gap-2">
              <StatusBadge status={evento.estado} />
              <span className="text-muted small">
                {inscritosData.length} / {evento.capacidadMaxima} participantes
              </span>
            </div>
          </div>
        </div>
      )}

      {alert.message && <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />}

      <div className="card mb-4" style={{ background: 'linear-gradient(145deg,#1e2a3a,#16213e)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
        <div className="card-body p-4">
          <h5 className="text-white fw-semibold mb-3">➕ Inscribir participante</h5>
          {disponibles.length === 0 ? (
            <p className="text-muted small mb-0">Todos los participantes registrados ya están inscritos en este evento.</p>
          ) : (
            <form onSubmit={handleInscribir} className="d-flex gap-3">
              <select
                id="select-participante"
                className="form-select"
                value={selectedParticipant}
                onChange={(e) => setSelectedParticipant(e.target.value)}
                style={{ background: '#0f1f30', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '10px' }}
              >
                <option value="">Seleccionar participante...</option>
                {disponibles.map((p) => (
                  <option key={p.id} value={p.id}>{p.nombreCompleto} — {p.codigoUniversitario}</option>
                ))}
              </select>
              <button
                id="btn-inscribir"
                type="submit"
                className="btn px-4 fw-semibold"
                style={{ background: '#e94560', color: '#fff', borderRadius: '10px', whiteSpace: 'nowrap' }}
                disabled={inscribiendo || !selectedParticipant}
              >
                {inscribiendo ? <span className="spinner-border spinner-border-sm" /> : 'Inscribir'}
              </button>
            </form>
          )}
        </div>
      </div>

      {inscritosData.length === 0 ? (
        <EmptyState icon="👤" title="Sin inscritos" subtitle="Inscribe participantes usando el formulario de arriba." />
      ) : (
        <div className="card" style={{ background: 'linear-gradient(145deg,#1e2a3a,#16213e)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
          <div className="table-responsive">
            <table className="table table-hover mb-0" style={{ color: '#e0e0e0' }}>
              <thead style={{ background: 'rgba(233,69,96,0.1)' }}>
                <tr>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Nombre</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Correo</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Carrera</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Código</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {inscritosData.map((p) => {
                  const insc = inscripciones.find((i) => i.participanteId === p.id);
                  return (
                    <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td className="px-4 py-3 fw-semibold" style={{ color: '#f0f4f8' }}>{p.nombreCompleto}</td>
                      <td className="px-4 py-3 small" style={{ color: '#c5d9ec' }}>{p.correoElectronico}</td>
                      <td className="px-4 py-3 small" style={{ color: '#d8eaf7' }}>{p.carreraEspecialidad}</td>
                      <td className="px-4 py-3 small">
                        <span className="badge" style={{ background: 'rgba(23,162,184,0.2)', color: '#17a2b8', borderRadius: '8px' }}>
                          {p.codigoUniversitario}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ borderRadius: '8px' }}
                          onClick={() => handleDesinscribir(insc?.id)}
                        >
                          Desinscribir
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
