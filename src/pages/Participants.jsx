
import { useEffect, useState } from "react";
import {
  obtenerEventos,
  obtenerParticipantes,
  crearParticipante
} from "../services/api";

function Participants() {
  const [participantes, setParticipantes] = useState([]);
  const [eventos, setEventos] = useState([]);

  const [nuevoParticipante, setNuevoParticipante] = useState({
    nombre: "",
    correo: "",
    eventoId: ""
  });

  const [cargando, setCargando] = useState(true);
  const [registrando, setRegistrando] = useState(false);
  const [error, setError] = useState("");

  // Cargar eventos y participantes desde el backend
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setError("");

        const [respuestaEventos, respuestaParticipantes] =
          await Promise.all([
            obtenerEventos(),
            obtenerParticipantes()
          ]);

        setEventos(respuestaEventos.data);
        setParticipantes(respuestaParticipantes.data);

        localStorage.setItem(
          "eventos",
          JSON.stringify(respuestaEventos.data)
        );

        localStorage.setItem(
          "participantes",
          JSON.stringify(respuestaParticipantes.data)
        );
      } catch (err) {
        console.error("Error al cargar datos:", err);
        setError("No se pudieron cargar los datos del servidor.");
      } finally {
        setCargando(false);
      }
    };

    cargarDatos();
  }, []);

  const manejarCambio = (e) => {
    setNuevoParticipante({
      ...nuevoParticipante,
      [e.target.name]: e.target.value
    });
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();

    const eventoSeleccionado = eventos.find(
      (evento) =>
        String(evento.id) === nuevoParticipante.eventoId
    );

    if (!eventoSeleccionado) {
      alert("Selecciona un evento válido.");
      return;
    }

    try {
      setRegistrando(true);
      setError("");

      const participante = {
        nombre: nuevoParticipante.nombre,
        correo: nuevoParticipante.correo,
        evento: eventoSeleccionado.titulo,
        eventoId: eventoSeleccionado.id
      };

      // Registrar participante en el backend
      await crearParticipante(participante);

      // Actualizar los datos desde el servidor
      const [respuestaEventos, respuestaParticipantes] =
        await Promise.all([
          obtenerEventos(),
          obtenerParticipantes()
        ]);

      setEventos(respuestaEventos.data);
      setParticipantes(respuestaParticipantes.data);

      localStorage.setItem(
        "eventos",
        JSON.stringify(respuestaEventos.data)
      );

      localStorage.setItem(
        "participantes",
        JSON.stringify(respuestaParticipantes.data)
      );

      setNuevoParticipante({
        nombre: "",
        correo: "",
        eventoId: ""
      });

      alert("¡Participante registrado correctamente!");
    } catch (err) {
      console.error("Error al registrar participante:", err);
      setError("No se pudo registrar la inscripción. Inténtalo nuevamente.");
    } finally {
      setRegistrando(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-2">
        Gestión de Participantes
      </h2>

      <p className="text-muted mb-4">
        Registra participantes e inscríbelos en eventos universitarios.
      </p>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {cargando ? (
        <p className="text-center">Cargando información...</p>
      ) : (
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">
                  Registrar participante
                </h5>

                <form onSubmit={manejarRegistro}>
                  <div className="mb-3">
                    <label className="form-label">
                      Nombre completo
                    </label>

                    <input
                      type="text"
                      name="nombre"
                      className="form-control"
                      placeholder="Nombre del participante"
                      value={nuevoParticipante.nombre}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Correo electrónico
                    </label>

                    <input
                      type="email"
                      name="correo"
                      className="form-control"
                      placeholder="correo@universidad.edu"
                      value={nuevoParticipante.correo}
                      onChange={manejarCambio}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Seleccionar evento
                    </label>

                    <select
                      name="eventoId"
                      className="form-select"
                      value={nuevoParticipante.eventoId}
                      onChange={manejarCambio}
                      required
                    >
                      <option value="">
                        Selecciona un evento
                      </option>

                      {eventos.map((evento) => (
                        <option key={evento.id} value={evento.id}>
                          {evento.titulo}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={eventos.length === 0 || registrando}
                  >
                    {registrando
                      ? "Registrando..."
                      : "Registrar inscripción"}
                  </button>

                  {eventos.length === 0 && (
                    <p className="text-danger mt-2 mb-0">
                      Primero debes registrar un evento.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">
                  Participantes inscritos
                </h5>

                {participantes.length === 0 ? (
                  <p className="text-muted">
                    Todavía no hay participantes registrados.
                  </p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead>
                        <tr>
                          <th>Nombre</th>
                          <th>Correo</th>
                          <th>Evento</th>
                        </tr>
                      </thead>

                      <tbody>
                        {participantes.map((persona) => (
                          <tr key={persona.id}>
                            <td>{persona.nombre}</td>
                            <td>{persona.correo}</td>
                            <td>{persona.evento}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Participants;
