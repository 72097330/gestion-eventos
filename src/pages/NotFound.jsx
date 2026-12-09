
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container text-center py-5">

      <h1 className="display-1 fw-bold text-primary">
        404
      </h1>

      <h2 className="fw-bold">
        Página no encontrada
      </h2>

      <p className="text-muted">
        Lo sentimos, la página que buscas no existe.
      </p>

      <Link to="/" className="btn btn-primary mt-3">
        Volver al inicio
      </Link>

    </div>
  );
}

export default NotFound;
