import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParticipantes } from '../context/ParticipantContext';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import Alert from '../components/Alert';

export default function ParticipantList() {
  const { participantes, loading, error, fetchParticipantes, removeParticipante } = useParticipantes();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    fetchParticipantes();
  }, [fetchParticipantes]);

  const handleDelete = async (id) => {
    try {
      await removeParticipante(id);
      setSuccessMsg('Participante eliminado correctamente.');
      setConfirmDelete(null);
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch {
      alert('Error al eliminar.');
    }
  };

  const filtered = participantes.filter((p) =>
    p.nombreCompleto?.toLowerCase().includes(search.toLowerCase()) ||
    p.correoElectronico?.toLowerCase().includes(search.toLowerCase()) ||
    p.codigoUniversitario?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0 text-white">👥 Participantes</h2>
          <p className="small mb-0" style={{ color: '#b0c4d8' }}>{participantes.length} participantes registrados</p>
        </div>
        <button
          id="btn-nuevo-participante"
          className="btn"
          style={{ background: '#e94560', color: '#fff', borderRadius: '10px', fontWeight: 600 }}
          onClick={() => navigate('/participants/new')}
        >
          + Nuevo Participante
        </button>
      </div>

      {successMsg && <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />}
      {error && <Alert type="danger" message={error} />}

      <div className="mb-4">
        <input
          id="search-participantes"
          className="form-control"
          placeholder="🔍 Buscar por nombre, correo o código..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ background: '#1e2a3a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '10px', maxWidth: '400px' }}
        />
      </div>

      {loading ? (
        <Loading text="Cargando participantes..." />
      ) : filtered.length === 0 ? (
        <EmptyState icon="👤" title="No hay participantes" subtitle="Registra el primer participante del sistema." />
      ) : (
        <div className="card" style={{ background: 'linear-gradient(145deg,#1e2a3a,#16213e)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}>
          <div className="table-responsive">
            <table className="table table-hover mb-0" style={{ color: '#e0e0e0' }}>
              <thead style={{ background: 'rgba(233,69,96,0.15)' }}>
                <tr>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>ID</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Nombre</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Correo</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Carrera</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Código</th>
                  <th className="px-4 py-3 small fw-semibold" style={{ color: '#9ab8d4' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.15s' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="px-4 py-3 small" style={{ color: '#9ab8d4' }}>#{p.id}</td>
                    <td className="px-4 py-3 fw-semibold" style={{ color: '#f0f4f8' }}>{p.nombreCompleto}</td>
                    <td className="px-4 py-3 small" style={{ color: '#c5d9ec' }}>{p.correoElectronico}</td>
                    <td className="px-4 py-3 small" style={{ color: '#d8eaf7' }}>{p.carreraEspecialidad}</td>
                    <td className="px-4 py-3 small">
                      <span className="badge" style={{ background: 'rgba(23,162,184,0.2)', color: '#17a2b8', borderRadius: '8px' }}>
                        {p.codigoUniversitario}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-light"
                          style={{ borderRadius: '8px' }}
                          onClick={() => navigate(`/participants/${p.id}/edit`)}
                        >
                          ✏️
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ borderRadius: '8px' }}
                          onClick={() => setConfirmDelete(p.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="modal d-block" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ background: '#1e2a3a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
              <div className="modal-header border-0">
                <h5 className="modal-title text-white">Confirmar eliminación</h5>
              </div>
              <div className="modal-body text-muted">
                ¿Deseas eliminar este participante? Esta acción no se puede deshacer.
              </div>
              <div className="modal-footer border-0">
                <button className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>Cancelar</button>
                <button className="btn btn-danger" onClick={() => handleDelete(confirmDelete)}>Eliminar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
