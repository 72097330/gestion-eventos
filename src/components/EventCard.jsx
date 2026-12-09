
import { Link } from "react-router-dom";

function EventCard({ evento, onEliminar }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="card-body">

        <span className="badge bg-primary mb-2">
          {evento.tipo}
        </span>

        <h5 className="card-title fw-bold">
          {evento.titulo}
        </h5>

        <p className="card-text text-muted">
          {evento.descripcion}
        </p>

        <p className="mb-1">
          <strong>Fecha:</strong> {evento.fecha}
        </p>

        <p className="mb-1">
          <strong>Lugar:</strong> {evento.lugar}
        </p>

        <p className="mb-3">
          <strong>Participantes:</strong> {evento.inscritos || 0}
        </p>

        <div className="d-flex gap-2">
          <Link
            to={`/editar-evento/${evento.id}`}
            className="btn btn-outline-primary btn-sm"
          >
            Editar
          </Link>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => onEliminar(evento.id)}
          >
            Eliminar evento
          </button>
        </div>

      </div>
    </div>
  );
}

export default EventCard;
