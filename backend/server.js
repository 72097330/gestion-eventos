
import express from "express";
import cors from "cors";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "db.json");

app.use(cors());
app.use(express.json());

// Leer la base de datos
async function leerDB() {
  try {
    const contenido = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(contenido);
  } catch {
    const datosIniciales = {
      eventos: [],
      participantes: []
    };

    await guardarDB(datosIniciales);
    return datosIniciales;
  }
}

// Guardar la base de datos
async function guardarDB(datos) {
  await fs.writeFile(
    dbPath,
    JSON.stringify(datos, null, 2),
    "utf-8"
  );
}

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "API de UniEventos funcionando correctamente"
  });
});

// Obtener todos los eventos
app.get("/api/eventos", async (req, res) => {
  const db = await leerDB();
  res.json(db.eventos);
});

// Obtener un evento por ID
app.get("/api/eventos/:id", async (req, res) => {
  const db = await leerDB();

  const evento = db.eventos.find(
    (e) => String(e.id) === req.params.id
  );

  if (!evento) {
    return res.status(404).json({
      mensaje: "Evento no encontrado"
    });
  }

  res.json(evento);
});

// Registrar un evento
app.post("/api/eventos", async (req, res) => {
  const db = await leerDB();

  const nuevoEvento = {
    id: Date.now(),
    inscritos: 0,
    ...req.body
  };

  db.eventos.push(nuevoEvento);
  await guardarDB(db);

  res.status(201).json(nuevoEvento);
});

// Actualizar un evento
app.put("/api/eventos/:id", async (req, res) => {
  const db = await leerDB();

  const indice = db.eventos.findIndex(
    (e) => String(e.id) === req.params.id
  );

  if (indice === -1) {
    return res.status(404).json({
      mensaje: "Evento no encontrado"
    });
  }

  db.eventos[indice] = {
    ...db.eventos[indice],
    ...req.body,
    id: db.eventos[indice].id
  };

  await guardarDB(db);
  res.json(db.eventos[indice]);
});

// Eliminar un evento y sus participantes asociados
app.delete("/api/eventos/:id", async (req, res) => {
  const db = await leerDB();

  const indice = db.eventos.findIndex(
    (e) => String(e.id) === req.params.id
  );

  if (indice === -1) {
    return res.status(404).json({
      mensaje: "Evento no encontrado"
    });
  }

  // Eliminar el evento
  db.eventos.splice(indice, 1);

  // Eliminar participantes inscritos en ese evento
  db.participantes = db.participantes.filter(
    (participante) =>
      String(participante.eventoId) !== req.params.id
  );

  await guardarDB(db);

  res.json({
    mensaje: "Evento y sus participantes asociados eliminados correctamente"
  });
});

// Obtener todos los participantes
app.get("/api/participantes", async (req, res) => {
  const db = await leerDB();
  res.json(db.participantes);
});

// Registrar un participante
app.post("/api/participantes", async (req, res) => {
  const db = await leerDB();

  // Verificar que el evento exista
  const evento = db.eventos.find(
    (e) => String(e.id) === String(req.body.eventoId)
  );

  if (!evento) {
    return res.status(404).json({
      mensaje: "No se puede registrar: el evento no existe"
    });
  }

  const nuevoParticipante = {
    id: Date.now(),
    ...req.body
  };

  db.participantes.push(nuevoParticipante);

  // Actualizar contador de inscritos
  evento.inscritos = (evento.inscritos || 0) + 1;

  await guardarDB(db);

  res.status(201).json(nuevoParticipante);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(
    `Servidor UniEventos funcionando en http://localhost:${PORT}`
  );
});
