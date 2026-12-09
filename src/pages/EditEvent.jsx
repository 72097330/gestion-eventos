
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  obtenerEvento,
  actualizarEvento
} from "../services/api";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [evento, setEvento] = useState({
    titulo: "",
    tipo: "Conferencia",
    descripcion: "",
    fecha: "",
    lugar: ""
  });

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarEvento = async () => {
      try {
        const respuesta = await obtenerEvento(id);
        const datos = respuesta.data;

        // Convertir fechas DD/MM/YYYY a YYYY-MM-DD
        let fecha = datos.fecha || "";

        if (fecha.includes("/")) {
          const [dia, mes, anio] = fecha.split("/");
          fecha = `${anio}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;
        }

        setEvento({
          titulo: datos.titulo || "",
          tipo: datos.tipo || "Conferencia",
          descripcion: datos.descripcion || "",
          fecha,
          lugar: datos.lugar || ""
        });

      } catch (err) {
        console.error("Error al cargar evento:", err);
        setError("No se pudo cargar el evento seleccionado.");
      } finally {
        setCargando(false);
      }
    };

    cargarEvento();
  }, [id]);

  const manejarCambio = (e) => {
    setEvento({
      ...evento,
      [e.target.name]: e.target.value
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    try {
      setGuardando(true);
      setError("");

      const respuesta = await actualizarEvento(id, evento);

      const eventosGuardados = JSON.parse(
        localStorage.getItem("eventos") || "[]"
      );

      const eventosActualizados = eventosGuardados.map((item) =>
        String(item.id) === String(id)
          ? respuesta.data
          : item
      );

      localStorage.setItem(
        "eventos",
        JSON.stringify(eventosActualizados)
      );

      alert("¡Evento actualizado correctamente!");

      navigate("/eventos");

    } catch (err) {
      console.error("Error al actualizar evento:", err);
      setError("No se pudo actualizar el evento. Verifica que el servidor esté funcionando.");
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) {
    return (
      <div className="container py-5 text-center">
        <p>Cargando información del evento...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">

          <div className="card shadow-sm border-0">
            <div className="card-body p-4">

              <h2 className="fw-bold mb-2">
                Editar evento
              </h2>

              <p className="text-muted mb-4">
                Modifica los datos de la actividad académica.
              </p>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {!error && (
                <form onSubmit={manejarEnvio}>

                  <div className="mb-3">
                    <label className="form-label">
                      Nombre del evento
                    </label>

                    <input
                      type="text"
                      name="titulo"
                      className="form-control"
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
                      value={evento.lugar}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary flex-grow-1"
                      disabled={guardando}
                    >
                      {guardando ? "Guardando..." : "Guardar cambios"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => navigate("/eventos")}
                      disabled={guardando}
                    >
                      Cancelar
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditEvent;
