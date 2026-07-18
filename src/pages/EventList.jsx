import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventos } from '../context/EventContext';
import EventCard from '../components/EventCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import Alert from '../components/Alert';

const CATEGORIAS = ['Conferencia', 'Taller', 'Seminario', 'Charla'];
const ESTADOS = ['Programado', 'En curso', 'Finalizado'];

export default function EventList() {
  const { eventos, loading, error, fetchEventos, removeEvento } = useEventos();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterCategoria, setFilterCategoria] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [filterFecha, setFilterFecha] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    fetchEventos();
  }, [fetchEventos]);

  const handleDelete = async (id) => {
    try {
      await removeEvento(id);
      setSuccessMsg('Evento eliminado correctamente.');
      setConfirmDelete(null);
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch {
      alert('Error al eliminar el evento.');
    }
  };

  const filtered = eventos.filter((e) => {
    const matchSearch =
      e.nombre?.toLowerCase().includes(search.toLowerCase()) ||
      e.categoria?.toLowerCase().includes(search.toLowerCase());
    const matchCategoria = filterCategoria ? e.categoria === filterCategoria : true;
    const matchEstado = filterEstado ? e.estado === filterEstado : true;
    const matchFecha = filterFecha ? e.fecha === filterFecha : true;
    return matchSearch && matchCategoria && matchEstado && matchFecha;
  });

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: '#fff' }}>📅 Eventos</h2>
          <p className="small mb-0" style={{ color: '#b0c4d8' }}>{eventos.length} eventos registrados</p>
        </div>
        <button
          className="btn"
          style={{ background: '#e94560', color: '#fff', borderRadius: '10px', fontWeight: 600 }}
          onClick={() => navigate('/events/new')}
        >
          + Nuevo Evento
        </button>
      </div>

      {successMsg && <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />}
      {error && <Alert type="danger" message={error} />}

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            id="search-eventos"
            className="form-control"
            placeholder="🔍 Buscar por nombre o categoría..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ background: '#1e2a3a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '10px' }}
          />
        </div>
        <div className="col-md-3">
          <select
            id="filter-categoria"
            className="form-select"
            value={filterCategoria}
            onChange={(e) => setFilterCategoria(e.target.value)}
            style={{ background: '#1e2a3a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '10px' }}
          >
            <option value="">Todas las categorías</option>
            {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select
            id="filter-estado"
            className="form-select"
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            style={{ background: '#1e2a3a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '10px' }}
          >
            <option value="">Todos los estados</option>
            {ESTADOS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <input
            id="filter-fecha"
            type="date"
            className="form-control"
            value={filterFecha}
            onChange={(e) => setFilterFecha(e.target.value)}
            style={{ background: '#1e2a3a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', borderRadius: '10px' }}
          />
        </div>
      </div>

      {loading ? (
        <Loading text="Cargando eventos..." />
      ) : filtered.length === 0 ? (
        <EmptyState icon="📭" title="No se encontraron eventos" subtitle="Intenta cambiar los filtros o registra un nuevo evento." />
      ) : (
        <div className="row g-4">
          {filtered.map((evento) => (
            <div key={evento.id} className="col-md-6 col-lg-4">
              <EventCard
                evento={evento}
                onDelete={(id) => setConfirmDelete(id)}
              />
            </div>
          ))}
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
                ¿Estás seguro de que deseas eliminar este evento? Esta acción no se puede deshacer.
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
