

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarContext";
import CarCard from "../components/CarCard";
import CarForm from "../components/CarForm";

const CarsPage = () => {
  const navigate = useNavigate();
  const { state } = useCars();
  const [showForm, setShowForm] = useState(false);
  const [appointmentToEdit, setAppointmentToEdit] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [ordenFecha, setOrdenFecha] = useState("asc");
  const [fechaSeleccionada, setFechaSeleccionada] = useState("");

  const handleEdit = (appointment) => {
    setAppointmentToEdit(appointment);
    setShowForm(true);
  };

  const handleCancel = () => {
    setAppointmentToEdit(null);
    setShowForm(false);
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setFiltroEstado("Todos");
    setFechaSeleccionada("");
    setOrdenFecha("asc");
  };

  const citasFiltradas = state.appointments
    .filter((a) => {
      const coincideEstado =
        filtroEstado === "Todos" || a.estado === filtroEstado;

      const coincideNombre = String(a.cliente || "")
        .toLowerCase()
        .includes(busqueda.trim().toLowerCase());

      const coincideFecha =
        !fechaSeleccionada || a.fecha === fechaSeleccionada;

      return coincideEstado && coincideNombre && coincideFecha;
    })
    .sort((a, b) => {
      const fechaA = new Date(
        `${a.fecha}T${a.hora || "00:00"}`
      ).getTime();

      const fechaB = new Date(
        `${b.fecha}T${b.hora || "00:00"}`
      ).getTime();

      return ordenFecha === "asc"
        ? fechaA - fechaB
        : fechaB - fechaA;
    });

  const filtrosActivos = [
    busqueda.trim() ? `la búsqueda "${busqueda.trim()}"` : null,
    fechaSeleccionada ? `la fecha ${fechaSeleccionada}` : null,
    filtroEstado !== "Todos" ? `el estado "${filtroEstado}"` : null,
  ].filter(Boolean);

  const mensajeVacio =
    filtrosActivos.length === 0
      ? "No hay citas registradas."
      : filtrosActivos.length === 1
        ? busqueda.trim()
          ? `No se encontraron citas para "${busqueda}".`
          : fechaSeleccionada
            ? `No se encontraron citas para la fecha ${fechaSeleccionada}.`
            : `No hay citas con estado "${filtroEstado}".`
        : `No se encontraron citas para ${filtrosActivos
          .slice(0, -1)
          .join(", ")} y ${filtrosActivos[filtrosActivos.length - 1]}.`;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🔧 CarApp</h1>
        <p style={styles.subtitle}>Taller Mecánico — Gestión de Citas</p>

        <div style={styles.stats}>
          <div style={styles.stat}>
            <span style={styles.statNum}>{state.appointments.length}</span>
            <span style={styles.statLabel}>Total</span>
          </div>
          <div style={styles.stat}>
            <span style={{ ...styles.statNum, color: "#fab387" }}>
              {state.appointments.filter((a) => a.estado === "Pendiente").length}
            </span>
            <span style={styles.statLabel}>Pendientes</span>
          </div>
          <div style={styles.stat}>
            <span style={{ ...styles.statNum, color: "#89b4fa" }}>
              {state.appointments.filter((a) => a.estado === "En proceso").length}
            </span>
            <span style={styles.statLabel}>En proceso</span>
          </div>
          <div style={styles.stat}>
            <span style={{ ...styles.statNum, color: "#a6e3a1" }}>
              {state.appointments.filter((a) => a.estado === "Completada").length}
            </span>
            <span style={styles.statLabel}>Completadas</span>
          </div>
          <div style={styles.stat}>
            <span style={{ ...styles.statNum, color: "#f38ba8" }}>
              {state.appointments.filter((a) => a.estado === "Cancelada").length}
            </span>
            <span style={styles.statLabel}>Canceladas</span>
          </div>
        </div>

        {/* Buscador de citas por cliente - HU01 */}
        <div style={styles.busquedaContainer}>
          <input
            type="text"
            placeholder="🔍 Buscar cita por nombre del cliente..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={styles.busquedaInput}
            aria-label="Buscar citas por nombre del cliente"
          />

          {busqueda && (
            <button
              style={styles.limpiarBusqueda}
              onClick={() => setBusqueda("")}
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Ordenamiento de citas por fecha - HU02 */}
        <div style={styles.ordenContainer}>
          <label style={styles.ordenLabel} htmlFor="ordenFecha">
            Ordenar citas:
          </label>

          <select
            id="ordenFecha"
            value={ordenFecha}
            onChange={(e) => setOrdenFecha(e.target.value)}
            style={styles.ordenSelect}
          >
            <option value="asc">Más próximas primero</option>
            <option value="desc">Más lejanas primero</option>
          </select>
        </div>

        {/* Filtro de citas por fecha - HU03 */}
        <div style={styles.fechaContainer}>
          <label style={styles.fechaLabel} htmlFor="fechaCita">
            Filtrar por fecha:
          </label>

          <input
            id="fechaCita"
            type="date"
            value={fechaSeleccionada}
            onChange={(e) => setFechaSeleccionada(e.target.value)}
            style={styles.fechaInput}
          />
        </div>

        <div style={styles.filtros}>
          {["Todos", "Pendiente", "En proceso", "Completada", "Cancelada"].map((f) => (
            <button
              key={f}
              style={{
                ...styles.filtroBtn,
                backgroundColor: filtroEstado === f ? "#89b4fa" : "#313244",
                color: filtroEstado === f ? "#1e1e2e" : "#cdd6f4",
              }}
              onClick={() => setFiltroEstado(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Limpiar filtros - HU05 */}
        <button
          type="button"
          style={styles.limpiarFiltrosBtn}
          onClick={limpiarFiltros}
        >
          Limpiar filtros
        </button>

        <br /><br />

        <button
          style={styles.addBtn}
          onClick={() => {
            setAppointmentToEdit(null);
            setShowForm(!showForm);
          }}
        >
          {showForm ? "❌ Cerrar" : "📅 Nueva Cita"}
        </button>

        {/* Acceso al historial de citas eliminadas */}
        <div>
          <button
            type="button"
            style={styles.historyBtn}
            onClick={() => navigate("/historial")}
          >
            📋 Historial de citas eliminadas
          </button>
        </div>
      </div>

      {/* Contador de resultados - HU04 */}
      {!state.loading && (
        <p style={styles.contadorResultados} aria-live="polite">
          Mostrando {citasFiltradas.length} de {state.appointments.length} citas
        </p>
      )}

      {showForm && (
        <CarForm
          appointmentToEdit={appointmentToEdit}
          onCancel={handleCancel}
        />
      )}

      {state.loading ? (
        <p style={styles.loading}>⏳ Cargando citas...</p>
      ) : citasFiltradas.length === 0 ? (
        <p style={styles.loading}>{mensajeVacio}</p>
      ) : (
        <div style={styles.grid}>
          {citasFiltradas.map((appointment) => (
            <CarCard
              key={appointment.id}
              appointment={appointment}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    color: "#e8e8e8",
    fontSize: "48px",
    margin: 0,
    textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
    letterSpacing: "2px",
    fontWeight: "900",
  },
  subtitle: {
    color: "#b0b0b0",
    fontSize: "16px",
    marginBottom: "24px",
    textTransform: "uppercase",
    letterSpacing: "3px",
    textShadow: "1px 1px 4px rgba(0,0,0,0.8)",
  },
  stats: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  stat: {
    background: "linear-gradient(135deg, rgba(40,40,40,0.9), rgba(20,20,20,0.9))",
    borderRadius: "10px",
    padding: "12px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: "90px",
    border: "1px solid #444",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
  },
  statNum: {
    color: "#e8e8e8",
    fontSize: "26px",
    fontWeight: "bold",
  },
  statLabel: {
    color: "#888",
    fontSize: "11px",
    marginTop: "4px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  busquedaContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  busquedaInput: {
    width: "100%",
    maxWidth: "420px",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid #555",
    backgroundColor: "#313244",
    color: "#cdd6f4",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  },
  limpiarBusqueda: {
    padding: "12px 16px",
    border: "1px solid #555",
    borderRadius: "10px",
    backgroundColor: "#45475a",
    color: "#cdd6f4",
    cursor: "pointer",
    fontWeight: "bold",
  },
  ordenContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  ordenLabel: {
    color: "#cdd6f4",
    fontSize: "14px",
    fontWeight: "bold",
  },
  ordenSelect: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid #555",
    backgroundColor: "#313244",
    color: "#cdd6f4",
    fontSize: "14px",
    cursor: "pointer",
    outline: "none",
  },
  fechaContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  fechaLabel: {
    color: "#cdd6f4",
    fontSize: "14px",
    fontWeight: "bold",
  },
  fechaInput: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid #555",
    backgroundColor: "#313244",
    color: "#cdd6f4",
    fontSize: "14px",
    cursor: "pointer",
  },
  filtros: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  filtroBtn: {
    padding: "8px 18px",
    border: "1px solid #555",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "13px",
    backdropFilter: "blur(5px)",
    transition: "all 0.2s",
  },
  limpiarFiltrosBtn: {
    padding: "10px 16px",
    border: "1px solid #555",
    borderRadius: "10px",
    backgroundColor: "#0060ceff",
    color: "#cdd6f4",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "18px",
  },
  addBtn: {
    padding: "14px 28px",
    background: "linear-gradient(135deg, #c0392b, #e74c3c)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    boxShadow: "0 4px 15px rgba(231,76,60,0.4)",
    letterSpacing: "1px",
    textTransform: "uppercase",
  },
  historyBtn: {
    marginTop: "12px",
    padding: "12px 22px",
    background: "linear-gradient(135deg, #34495e, #2c3e50)",
    color: "#fff",
    border: "1px solid #526579",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
  contadorResultados: {
    color: "#b0b0b0",
    textAlign: "center",
    fontSize: "14px",
    marginBottom: "18px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "16px",
  },
  loading: {
    color: "#b0b0b0",
    textAlign: "center",
    fontSize: "18px",
    marginTop: "40px",
  },
};

export default CarsPage;