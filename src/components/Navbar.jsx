
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          UniEventos
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <div className="navbar-nav ms-auto">

            <NavLink className="nav-link" to="/">
              Inicio
            </NavLink>

            <NavLink className="nav-link" to="/eventos">
              Eventos
            </NavLink>

            <NavLink className="nav-link" to="/participantes">
              Participantes
            </NavLink>

          </div>

          <Link to="/crear-evento" className="btn btn-light ms-lg-3 mt-2 mt-lg-0">
            + Crear evento
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
