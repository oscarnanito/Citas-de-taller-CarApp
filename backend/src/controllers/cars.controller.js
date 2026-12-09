
const db = require("../../database/database");

const appointmentColumns = `
  id, cliente, telefono, marca, modelo,
  "año", servicio, fecha, hora, estado
`;

// Obtener todas las citas activas
const getAllAppointments = (req, res) => {
  const appointments = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE deleted_at IS NULL
    ORDER BY id
  `).all();

  res.json(appointments);
};

// Obtener una cita por ID
const getAppointmentById = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  const appointment = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE id = ? AND deleted_at IS NULL
  `).get(id);

  if (!appointment) {
    return res.status(404).json({
      message: "Cita no encontrada",
    });
  }

  res.json(appointment);
};

// Crear una nueva cita
const createAppointment = (req, res) => {
  const {
    cliente,
    telefono,
    marca,
    modelo,
    año,
    servicio,
    fecha,
    hora,
    estado,
  } = req.body;

  const result = db.prepare(`
    INSERT INTO appointments (
      cliente, telefono, marca, modelo,
      "año", servicio, fecha, hora, estado
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    cliente ?? "",
    telefono ?? null,
    marca ?? null,
    modelo ?? null,
    año ?? null,
    servicio ?? null,
    fecha ?? null,
    hora ?? null,
    estado || "Pendiente"
  );

  const newAppointment = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE id = ?
  `).get(Number(result.lastInsertRowid));

  res.status(201).json(newAppointment);
};

// Actualizar una cita
const updateAppointment = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  const currentAppointment = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE id = ? AND deleted_at IS NULL
  `).get(id);

  if (!currentAppointment) {
    return res.status(404).json({
      message: "Cita no encontrada",
    });
  }

  const updated = {
    ...currentAppointment,
    ...req.body,
  };

  db.prepare(`
    UPDATE appointments
    SET cliente = ?,
        telefono = ?,
        marca = ?,
        modelo = ?,
        "año" = ?,
        servicio = ?,
        fecha = ?,
        hora = ?,
        estado = ?
    WHERE id = ? AND deleted_at IS NULL
  `).run(
    updated.cliente ?? "",
    updated.telefono ?? null,
    updated.marca ?? null,
    updated.modelo ?? null,
    updated.año ?? null,
    updated.servicio ?? null,
    updated.fecha ?? null,
    updated.hora ?? null,
    updated.estado || "Pendiente",
    id
  );

  const updatedAppointment = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE id = ?
  `).get(id);

  res.json(updatedAppointment);
};

// Cancelar una cita
const cancelAppointment = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  const result = db.prepare(`
    UPDATE appointments
    SET estado = 'Cancelada'
    WHERE id = ? AND deleted_at IS NULL
  `).run(id);

  if (result.changes === 0) {
    return res.status(404).json({
      message: "Cita no encontrada",
    });
  }

  const appointment = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE id = ?
  `).get(id);

  res.json({
    message: "Cita cancelada",
    appointment,
  });
};

// Eliminar una cita conservando su información
const deleteAppointment = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  const appointment = db.prepare(`
    SELECT ${appointmentColumns}
    FROM appointments
    WHERE id = ? AND deleted_at IS NULL
  `).get(id);

  if (!appointment) {
    return res.status(404).json({
      message: "Cita no encontrada",
    });
  }

  const deletedAt = new Date().toISOString();

  db.prepare(`
    UPDATE appointments
    SET deleted_at = ?
    WHERE id = ? AND deleted_at IS NULL
  `).run(deletedAt, id);

  const deletedAppointment = db.prepare(`
    SELECT ${appointmentColumns}, deleted_at
    FROM appointments
    WHERE id = ?
  `).get(id);

  res.json({
    message: "Cita eliminada y conservada en el historial",
    appointment: deletedAppointment,
  });
};

// Consultar historial de citas eliminadas
const getDeletedAppointments = (req, res) => {
  const deletedAppointments = db.prepare(`
    SELECT ${appointmentColumns}, deleted_at
    FROM appointments
    WHERE deleted_at IS NOT NULL
    ORDER BY deleted_at DESC
  `).all();

  res.json(deletedAppointments);
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  cancelAppointment,
  deleteAppointment,
  getDeletedAppointments,
};
