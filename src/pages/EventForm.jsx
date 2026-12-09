
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearEvento } from "../services/api";

function EventForm() {
  const navigate = useNavigate();

  const [evento, setEvento] = useState({
    titulo: "",
    tipo: "Conferencia",
    descripcion: "",
    fecha: "",
    lugar: ""
  });

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const manejarCambio = (e) => {
    setEvento({
      ...evento,
      [e.target.name]: e.target.value
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    try {
      setCargando(true);
      setError("");

      const respuesta = await crearEvento({
        ...evento,
        inscritos: 0
      });

      const eventosGuardados = JSON.parse(
        localStorage.getItem("eventos") || "[]"
      );

      localStorage.setItem(
        "eventos",
        JSON.stringify([
          ...eventosGuardados,
          respuesta.data
        ])
      );

      alert("¡Evento registrado correctamente!");

      navigate("/eventos");
    } catch (err) {
      console.error("Error al registrar evento:", err);
      setError(
        "No se pudo registrar el evento. Verifica que el servidor esté funcionando."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">

          <div className="card shadow-sm border-0">
            <div className="card-body p-4">

              <h2 className="fw-bold mb-2">
                Registrar nuevo evento
              </h2>

              <p className="text-muted mb-4">
                Completa los datos de la actividad académica.
              </p>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={manejarEnvio}>

                <div className="mb-3">
                  <label className="form-label">
                    Nombre del evento
                  </label>

                  <input
                    type="text"
                    name="titulo"
                    className="form-control"
                    placeholder="Ej. Congreso de Tecnología"
                    value={evento.titulo}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Tipo de evento
                  </label>

                  <select
                    name="tipo"
                    className="form-select"
                    value={evento.tipo}
                    onChange={manejarCambio}
                  >
                    <option>Conferencia</option>
                    <option>Taller</option>
                    <option>Seminario</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Descripción
                  </label>

                  <textarea
                    name="descripcion"
                    className="form-control"
                    rows="3"
                    placeholder="Describe el evento..."
                    value={evento.descripcion}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Fecha
                  </label>

                  <input
                    type="date"
                    name="fecha"
                    className="form-control"
                    value={evento.fecha}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    Lugar
                  </label>

                  <input
                    type="text"
                    name="lugar"
                    className="form-control"
                    placeholder="Ej. Auditorio Principal"
                    value={evento.lugar}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary flex-grow-1"
                    disabled={cargando}
                  >
                    {cargando ? "Registrando..." : "Registrar evento"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/eventos")}
                    disabled={cargando}
                  >
                    Cancelar
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EventForm;
