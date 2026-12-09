
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Servicios de eventos
export const obtenerEventos = () => api.get("/eventos");

export const obtenerEvento = (id) => api.get(`/eventos/${id}`);

export const crearEvento = (evento) => api.post("/eventos", evento);

export const actualizarEvento = (id, evento) =>
  api.put(`/eventos/${id}`, evento);

export const eliminarEvento = (id) => api.delete(`/eventos/${id}`);

// Servicios de participantes
export const obtenerParticipantes = () => api.get("/participantes");

export const crearParticipante = (participante) =>
  api.post("/participantes", participante);

export default api;
