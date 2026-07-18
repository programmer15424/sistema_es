import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEventos } from '../api/eventoService';
import { getParticipantes } from '../api/participanteService';

const STAT_CARD = ({ icon, label, value, color, to }) => (
  <Link
    to={to}
    className="text-decoration-none"
    style={{ display: 'block' }}
  >
    <div
      className="card h-100"
      style={{
        background: 'linear-gradient(145deg,#1e2a3a,#16213e)',
        border: `1px solid ${color}30`,
        borderRadius: '16px',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.boxShadow = `0 8px 25px ${color}25`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div className="card-body p-4">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <p className="small mb-1 fw-semibold" style={{ color: '#9ab8d4' }}>{label}</p>
            <h2 className="fw-bold mb-0" style={{ color }}>{value}</h2>
          </div>
          <div style={{ fontSize: '2.5rem', opacity: 0.8 }}>{icon}</div>
        </div>
      </div>
    </div>
  </Link>
);

export default function Home() {
  const [stats, setStats] = useState({ total: 0, programado: 0, enCurso: 0, finalizado: 0, participantes: 0 });

  useEffect(() => {
    Promise.all([getEventos(), getParticipantes()])
      .then(([ev, par]) => {
        const eventos = ev.data;
        setStats({
          total: eventos.length,
          programado: eventos.filter((e) => e.estado === 'Programado').length,
          enCurso: eventos.filter((e) => e.estado === 'En curso').length,
          finalizado: eventos.filter((e) => e.estado === 'Finalizado').length,
          participantes: par.data.length,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎓</div>
        <h1 className="fw-bold text-white mb-2" style={{ fontSize: '2.5rem' }}>
          Sistema de Eventos Universitarios
        </h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto', color: '#b0c4d8' }}>
          Gestiona conferencias, talleres, seminarios y charlas especializadas desde un solo lugar.
        </p>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <STAT_CARD icon="📅" label="Total Eventos" value={stats.total} color="#e94560" to="/events" />
        </div>
        <div className="col-md-4">
          <STAT_CARD icon="🕐" label="Programados" value={stats.programado} color="#17a2b8" to="/events" />
        </div>
        <div className="col-md-4">
          <STAT_CARD icon="▶️" label="En curso" value={stats.enCurso} color="#28a745" to="/events" />
        </div>
        <div className="col-md-4">
          <STAT_CARD icon="✅" label="Finalizados" value={stats.finalizado} color="#6c757d" to="/events" />
        </div>
        <div className="col-md-4">
          <STAT_CARD icon="👥" label="Participantes" value={stats.participantes} color="#ffc107" to="/participants" />
        </div>
      </div>

      <div className="row g-4 justify-content-center">
        {[
          { to: '/events', icon: '📅', title: 'Gestionar Eventos', desc: 'Crea, edita y administra todos los eventos académicos.' },
          { to: '/participants', icon: '👥', title: 'Gestionar Participantes', desc: 'Registra y administra los participantes del sistema.' },
          { to: '/events/new', icon: '➕', title: 'Nuevo Evento', desc: 'Registra un nuevo evento académico de forma rápida.' },
        ].map(({ to, icon, title, desc }) => (
          <div key={to} className="col-md-4">
            <Link to={to} className="text-decoration-none">
              <div
                className="card text-center p-4 h-100"
                style={{
                  background: 'linear-gradient(145deg,#1e2a3a,#16213e)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(145deg,#e94560,#c73652)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(145deg,#1e2a3a,#16213e)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>
                <h5 className="text-white fw-bold mb-2">{title}</h5>
                <p className="small mb-0" style={{ color: '#c5d9ec' }}>{desc}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
