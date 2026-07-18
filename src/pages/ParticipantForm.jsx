import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useParticipantes } from '../context/ParticipantContext';
import { getParticipanteById } from '../api/participanteService';
import Alert from '../components/Alert';
import Loading from '../components/Loading';

const EMPTY_FORM = {
  nombreCompleto: '',
  correoElectronico: '',
  carreraEspecialidad: '',
  codigoUniversitario: '',
};

export default function ParticipantForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { addParticipante, editParticipante } = useParticipantes();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      getParticipanteById(id)
        .then(({ data }) => setForm(data))
        .catch(() => setAlert({ type: 'danger', message: 'No se pudo cargar el participante.' }))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const validate = () => {
    const e = {};
    if (!form.nombreCompleto.trim()) e.nombreCompleto = 'El nombre es requerido.';
    if (!form.correoElectronico.trim()) e.correoElectronico = 'El correo es requerido.';
    else if (!/\S+@\S+\.\S+/.test(form.correoElectronico)) e.correoElectronico = 'El correo no es válido.';
    if (!form.carreraEspecialidad.trim()) e.carreraEspecialidad = 'La carrera es requerida.';
    if (!form.codigoUniversitario.trim()) e.codigoUniversitario = 'El código es requerido.';
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      if (isEdit) {
        await editParticipante(Number(id), form);
        setAlert({ type: 'success', message: 'Participante actualizado correctamente.' });
      } else {
        await addParticipante(form);
        setAlert({ type: 'success', message: 'Participante registrado correctamente.' });
        setForm(EMPTY_FORM);
      }
      setTimeout(() => navigate('/participants'), 1200);
    } catch {
      setAlert({ type: 'danger', message: 'Error al guardar el participante.' });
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

  if (loading && isEdit) return <Loading text="Cargando participante..." />;

  return (
    <div className="container py-4" style={{ maxWidth: '600px' }}>
      <div className="mb-4">
        <button className="btn btn-link text-muted ps-0" onClick={() => navigate('/participants')}>
          ← Volver a participantes
        </button>
        <h2 className="fw-bold text-white">{isEdit ? '✏️ Editar Participante' : '➕ Nuevo Participante'}</h2>
      </div>

      {alert.message && <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />}

      <div className="card" style={{ background: 'linear-gradient(145deg,#1e2a3a,#16213e)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              {[
                { id: 'input-nombre', name: 'nombreCompleto', label: 'Nombre completo *', placeholder: 'Ej: Ana Lucía Martínez', type: 'text' },
                { id: 'input-correo', name: 'correoElectronico', label: 'Correo electrónico *', placeholder: 'correo@universidad.edu', type: 'email' },
                { id: 'input-carrera', name: 'carreraEspecialidad', label: 'Carrera o especialidad *', placeholder: 'Ej: Ingeniería de Sistemas', type: 'text' },
                { id: 'input-codigo', name: 'codigoUniversitario', label: 'Código universitario *', placeholder: 'Ej: IS-2023-001', type: 'text' },
              ].map(({ id: fid, name, label, placeholder, type }) => (
                <div key={name} className="col-12">
                  <label className="form-label small fw-semibold" style={{ color: '#9ab8d4' }}>{label}</label>
                  <input
                    id={fid}
                    type={type}
                    className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    style={inputStyle}
                  />
                  {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
                </div>
              ))}

              <div className="col-12 d-flex gap-3 pt-2">
                <button
                  id="btn-submit-participant"
                  type="submit"
                  className="btn flex-fill fw-semibold"
                  style={{ background: '#e94560', color: '#fff', borderRadius: '10px' }}
                  disabled={loading}
                >
                  {loading && <span className="spinner-border spinner-border-sm me-2" />}
                  {isEdit ? 'Actualizar' : 'Registrar Participante'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  style={{ borderRadius: '10px' }}
                  onClick={() => navigate('/participants')}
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
