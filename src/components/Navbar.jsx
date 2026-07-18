import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', boxShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span style={{ fontSize: '1.4rem' }}>🎓</span>
          <span style={{ fontWeight: 700, letterSpacing: '0.5px' }}>UniEventos</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav ms-auto gap-1">
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link px-3 py-2 rounded ${isActive ? 'active fw-semibold' : ''}`} to="/">
                🏠 Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link px-3 py-2 rounded ${isActive ? 'active fw-semibold' : ''}`} to="/events">
                📅 Eventos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => `nav-link px-3 py-2 rounded ${isActive ? 'active fw-semibold' : ''}`} to="/participants">
                👥 Participantes
              </NavLink>
            </li>
          </ul>
          <button
            className="btn btn-outline-light ms-3 btn-sm"
            onClick={() => navigate('/events/new')}
            style={{ borderRadius: '20px' }}
          >
            + Nuevo Evento
          </button>
        </div>
      </div>
    </nav>
  );
}
