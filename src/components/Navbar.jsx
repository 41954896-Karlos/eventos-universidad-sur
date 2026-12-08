import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-unsur py-3">
      <div className="container">
        <div className="d-flex align-items-center gap-3">
          <span className="brand-badge">UNSUR</span>
          <div>
            <div className="fw-bold text-white fs-5 lh-1">Universidad Del Sur</div>
            <small className="text-light opacity-75">Gestión de Eventos Académicos</small>
          </div>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navUnSur"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end mt-3 mt-lg-0" id="navUnSur">
          <div className="d-flex flex-column flex-lg-row gap-2">
            <NavLink to="/" className={({ isActive }) => `nav-pill-unsur ${isActive ? 'active' : ''}`}>
              <i className="bi bi-calendar-event me-2"></i>Eventos
            </NavLink>
            <NavLink to="/participantes" className={({ isActive }) => `nav-pill-unsur ${isActive ? 'active' : ''}`}>
              <i className="bi bi-people me-2"></i>Participantes
            </NavLink>
            <NavLink to="/inscritos" className={({ isActive }) => `nav-pill-unsur ${isActive ? 'active' : ''}`}>
              <i className="bi bi-person-check me-2"></i>Inscritos
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}