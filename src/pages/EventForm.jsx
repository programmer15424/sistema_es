import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEventos } from '../context/EventContext';
import { getEventoById } from '../api/eventoService';
import Alert from '../components/Alert';
import Loading from '../components/Loading';

const CATEGORIAS = ['Conferencia', 'Taller', 'Seminario', 'Charla'];
const ESTADOS = ['Programado', 'En curso', 'Finalizado'];

const EMPTY_FORM = {
  nombre: '',
  descripcion: '',
  fecha: '',
  hora: '',
  lugar: '',
  categoria: 'Conferencia',
  capacidadMaxima: '',
  estado: 'Programado',
};

export default function EventForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { addEvento, editEvento } = useEventos();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      getEventoById(id)
        .then(({ data }) => setForm(data))
        .catch(() => setAlert({ type: 'danger', message: 'No se pudo cargar el evento.' }))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = 'El nombre es requerido.';
    if (!form.descripcion.trim()) e.descripcion = 'La descripción es requerida.';
    if (!form.fecha) e.fecha = 'La fecha es requerida.';
    if (!form.hora) e.hora = 'La hora es requerida.';
    if (!form.lugar.trim()) e.lugar = 'El lugar es requerido.';
    if (!form.capacidadMaxima || Number(form.capacidadMaxima) <= 0)
      e.capacidadMaxima = 'La capacidad debe ser mayor a 0.';
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      const payload = { ...form, capacidadMaxima: Number(form.capacidadMaxima) };
      if (isEdit) {
        await editEvento(Number(id), payload);
        setAlert({ type: 'success', message: 'Evento actualizado correctamente.' });
      } else {
        await addEvento(payload);
        setAlert({ type: 'success', message: 'Evento creado correctamente.' });
        setForm(EMPTY_FORM);
      }
      setTimeout(() => navigate('/events'), 1200);
    } catch {
      setAlert({ type: 'danger', message: 'Error al guardar el evento.' });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: '#1e2a3a',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#fff',
    borderRadius: '10px',
  };

  if (loading && isEdit) return <Loading text="Cargando evento..." />;

  return (
    <div className="container py-4" style={{ maxWidth: '700px' }}>
      <div className="mb-4">
        <button className="btn btn-link text-muted ps-0" onClick={() => navigate('/events')}>
          ← Volver a eventos
        </button>
        <h2 className="fw-bold text-white">{isEdit ? '✏️ Editar Evento' : '➕ Nuevo Evento'}</h2>
      </div>

      {alert.message && <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />}

      <div className="card" style={{ background: 'linear-gradient(145deg,#1e2a3a,#16213e)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label small fw-semibold" style={{ color: '#9ab8d4' }}>Nombre del evento *</label>
                <input
                  id="input-nombre"
                  className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Ej: Conferencia de Inteligencia Artificial"
                  style={inputStyle}
                />
                {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold" style={{ color: '#9ab8d4' }}>Descripción *</label>
                <textarea
                  id="input-descripcion"
                  className={`form-control ${errors.descripcion ? 'is-invalid' : ''}`}
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describe el evento..."
                  style={inputStyle}
                />
                {errors.descripcion && <div className="invalid-feedback">{errors.descripcion}</div>}
              </div>

              <div className="col-md-6">
                <label className="form-label text-muted small fw-semibold">Fecha *</label>
                <input
                  id="input-fecha"
                  type="date"
                  className={`form-control ${errors.fecha ? 'is-invalid' : ''}`}
                  name="fecha"
                  value={form.fecha}
                  onChange={handleChange}
                  style={inputStyle}
                />
                {errors.fecha && <div className="invalid-feedback">{errors.fecha}</div>}
              </div>

              <div className="col-md-6">
                <label className="form-label text-muted small fw-semibold">Hora *</label>
                <input
                  id="input-hora"
                  type="time"
                  className={`form-control ${errors.hora ? 'is-invalid' : ''}`}
                  name="hora"
                  value={form.hora}
                  onChange={handleChange}
                  style={inputStyle}
                />
                {errors.hora && <div className="invalid-feedback">{errors.hora}</div>}
              </div>

              <div className="col-12">
                <label className="form-label text-muted small fw-semibold">Lugar *</label>
                <input
                  id="input-lugar"
                  className={`form-control ${errors.lugar ? 'is-invalid' : ''}`}
                  name="lugar"
                  value={form.lugar}
                  onChange={handleChange}
                  placeholder="Ej: Auditorio Principal"
                  style={inputStyle}
                />
                {errors.lugar && <div className="invalid-feedback">{errors.lugar}</div>}
              </div>

              <div className="col-md-4">
                <label className="form-label text-muted small fw-semibold">Categoría</label>
                <select
                  id="input-categoria"
                  className="form-select"
                  name="categoria"
                  value={form.categoria}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label text-muted small fw-semibold">Estado</label>
                <select
                  id="input-estado"
                  className="form-select"
                  name="estado"
                  value={form.estado}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  {ESTADOS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label text-muted small fw-semibold">Capacidad máxima *</label>
                <input
                  id="input-capacidad"
                  type="number"
                  min="1"
                  className={`form-control ${errors.capacidadMaxima ? 'is-invalid' : ''}`}
                  name="capacidadMaxima"
                  value={form.capacidadMaxima}
                  onChange={handleChange}
                  placeholder="100"
                  style={inputStyle}
                />
                {errors.capacidadMaxima && <div className="invalid-feedback">{errors.capacidadMaxima}</div>}
              </div>

              <div className="col-12 d-flex gap-3 pt-2">
                <button
                  id="btn-submit-event"
                  type="submit"
                  className="btn flex-fill fw-semibold"
                  style={{ background: '#e94560', color: '#fff', borderRadius: '10px' }}
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2" />
                  ) : null}
                  {isEdit ? 'Actualizar Evento' : 'Crear Evento'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  style={{ borderRadius: '10px' }}
                  onClick={() => navigate('/events')}
                >
                  Cancelar
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
