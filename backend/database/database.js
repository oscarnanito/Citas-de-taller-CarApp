
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const initialAppointments = require("../src/data/cars.data");

// Ubicación del archivo de base de datos
const databasePath = path.join(__dirname, "carapp.db");

// Crear o abrir la base de datos
const db = new DatabaseSync(databasePath);

// Crear la tabla de citas
db.exec(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY,
    cliente TEXT NOT NULL,
    telefono TEXT,
    marca TEXT,
    modelo TEXT,
    "año" INTEGER,
    servicio TEXT,
    fecha TEXT,
    hora TEXT,
    estado TEXT NOT NULL DEFAULT 'Pendiente',
    deleted_at TEXT DEFAULT NULL
  )
`);

// Cargar los registros iniciales solamente si la tabla está vacía
const result = db.prepare(
  "SELECT COUNT(*) AS total FROM appointments"
).get();

if (result.total === 0) {
  const insertAppointment = db.prepare(`
    INSERT INTO appointments (
      id, cliente, telefono, marca, modelo,
      "año", servicio, fecha, hora, estado, deleted_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)
  `);

  db.exec("BEGIN");

  try {
    for (const appointment of initialAppointments) {
      insertAppointment.run(
        appointment.id,
        appointment.cliente,
        appointment.telefono,
        appointment.marca,
        appointment.modelo,
        appointment.año,
        appointment.servicio,
        appointment.fecha,
        appointment.hora,
        appointment.estado
      );
    }

    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

module.exports = db;
