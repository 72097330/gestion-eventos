
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import {
  obtenerEventos,
  crearEvento,
  eliminarEvento as eliminarEventoAPI
} from "../services/api";

const eventosIniciales = [
  {
    id: 1,
    titulo: "Congreso de Tecnología",
    tipo: "Conferencia",
    descripcion: "Innovación y tendencias tecnológicas.",
    fecha: "15/12/2026",
    lugar: "Auditorio Principal",
    inscritos: 45
  },
  {
    id: 2,
    titulo: "Taller de Desarrollo Web",
    tipo: "Taller",
    descripcion: "Aprende sobre React y desarrollo frontend.",
    fecha: "18/12/2026",
    lugar: "Laboratorio de Informática",
    inscritos: 30
  },
  {
    id: 3,
    titulo: "Seminario de Inteligencia Artificial",
    tipo: "Seminario",
    descripcion: "Aplicaciones de la inteligencia artificial.",
    fecha: "20/12/2026",
    lugar: "Sala de Conferencias",
    inscritos: 60
  }
];

function Events() {
  const [eventos, setEventos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarEventos = async () => {
      try {
        setError("");

        const respuesta = await obtenerEventos();
        let datos = respuesta.data;

        const titulosExistentes = new Set(
          datos.map((evento) => evento.titulo)
        );

        const eventosFaltantes = eventosIniciales.filter(
          (evento) => !titulosExistentes.has(evento.titulo)
        );

        // Registrar los eventos uno por uno para evitar
        // que las escrituras simultáneas sobrescriban datos.
        for (const evento of eventosFaltantes) {
          const resultado = await crearEvento(evento);
          datos = [...datos, resultado.data];
        }

        setEventos(datos);
        localStorage.setItem("eventos", JSON.stringify(datos));

      } catch (err) {
        console.error("Error al cargar eventos:", err);
        setError("No se pudieron cargar los eventos desde el servidor.");
      } finally {
        setCargando(false);
      }
    };

    cargarEventos();
  }, []);

  const eliminarEvento = async (id) => {
    try {
      await eliminarEventoAPI(id);

      const actualizados = eventos.filter(
        (evento) => String(evento.id) !== String(id)
      );

      setEventos(actualizados);
      localStorage.setItem("eventos", JSON.stringify(actualizados));

    } catch (err) {
      console.error("Error al eliminar evento:", err);
      setError("No se pudo eliminar el evento.");
    }
  };

  const eventosFiltrados = eventos.filter((evento) =>
    evento.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Eventos Universitarios</h2>
          <p>Explora las actividades académicas disponibles.</p>
        </div>

        <Link to="/crear-evento" className="btn btn-primary">
          + Registrar evento
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <SearchBar
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />

      {cargando ? (
        <p className="text-center mt-4">Cargando eventos...</p>
      ) : (
        <div className="row mt-4">
          {eventosFiltrados.length > 0 ? (
            eventosFiltrados.map((evento) => (
              <div className="col-md-4 mb-4" key={evento.id}>
                <EventCard
                  evento={evento}
                  onEliminar={eliminarEvento}
                />
              </div>
            ))
          ) : (
            <p className="text-center">
              No se encontraron eventos.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Events;
