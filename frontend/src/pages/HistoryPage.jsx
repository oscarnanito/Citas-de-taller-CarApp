
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarContext";

const HistoryPage = () => {
  const { state, fetchDeletedAppointments } = useCars();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDeletedAppointments();
  }, []);

  const formatDeletedDate = (date) => {
    if (!date) return "No disponible";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "No disponible";
    }

    return parsedDate.toLocaleString("es-CO");
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>📋 Historial de citas</h1>

        <p style={styles.subtitle}>
          Registro de citas eliminadas del taller mecánico
        </p>

        <div style={styles.summary}>
          <div style={styles.summaryCard}>
            <span style={styles.number}>
              {state.deletedAppointments.length}
            </span>
            <span style={styles.label}>Citas eliminadas</span>
          </div>
        </div>

        <button
          style={styles.backButton}
          onClick={() => navigate("/")}
        >
          ← Volver a las citas
        </button>
      </header>

      {state.deletedAppointments.length === 0 ? (
        <div style={styles.empty}>
          <span style={styles.emptyIcon}>📂</span>
          <h2 style={styles.emptyTitle}>
            No hay citas eliminadas
          </h2>
          <p style={styles.emptyText}>
            Cuando se eliminen citas de la agenda,
            aparecerán aquí para su consulta.
          </p>
        </div>
      ) : (
        <div style={styles.grid}>
          {state.deletedAppointments.map((appointment) => (
            <article key={appointment.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <h3 style={styles.client}>
                    {appointment.cliente}
                  </h3>
                  <p style={styles.phone}>
                    📞 {appointment.telefono}
                  </p>
                </div>

                <span style={styles.badge}>
                  Eliminada
                </span>
              </div>

              <div style={styles.section}>
                <p style={styles.info}>
                  🚗 <strong>Vehículo:</strong>{" "}
                  {appointment.marca} {appointment.modelo}
                </p>

                <p style={styles.info}>
                  <strong>Año:</strong> {appointment.año}
                </p>
              </div>

              <div style={styles.section}>
                <p style={styles.info}>
                  🔧 <strong>Servicio:</strong>{" "}
                  {appointment.servicio}
                </p>

                <p style={styles.info}>
                  📅 <strong>Fecha de cita:</strong>{" "}
                  {appointment.fecha}
                </p>

                <p style={styles.info}>
                  🕐 <strong>Hora:</strong>{" "}
                  {appointment.hora}
                </p>

                <p style={styles.info}>
                  <strong>Estado anterior:</strong>{" "}
                  {appointment.estado}
                </p>
              </div>

              <div style={styles.deletedSection}>
                <p style={styles.deletedLabel}>
                  Fecha de eliminación
                </p>

                <p style={styles.deletedDate}>
                  {formatDeletedDate(appointment.deleted_at)}
                </p>
              </div>
            </article>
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
    boxSizing: "border-box",
  },
  header: {
    textAlign: "center",
    marginBottom: "35px",
  },
  title: {
    color: "#e8e8e8",
    fontSize: "38px",
    margin: 0,
    fontWeight: "900",
  },
  subtitle: {
    color: "#b0b0b0",
    fontSize: "14px",
    marginTop: "12px",
    letterSpacing: "1px",
  },
  summary: {
    display: "flex",
    justifyContent: "center",
    margin: "25px 0",
  },
  summaryCard: {
    background: "linear-gradient(135deg, #313244, #1e1e2e)",
    border: "1px solid #45475a",
    borderRadius: "12px",
    padding: "16px 35px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: "150px",
  },
  number: {
    color: "#89b4fa",
    fontSize: "30px",
    fontWeight: "bold",
  },
  label: {
    color: "#aaa",
    fontSize: "12px",
    marginTop: "5px",
  },
  backButton: {
    padding: "11px 22px",
    background: "#45475a",
    color: "#cdd6f4",
    border: "1px solid #585b70",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  },
  empty: {
    textAlign: "center",
    margin: "70px auto",
    maxWidth: "450px",
    background: "rgba(30,30,46,0.8)",
    border: "1px solid #444",
    borderRadius: "14px",
    padding: "40px 25px",
  },
  emptyIcon: {
    fontSize: "45px",
  },
  emptyTitle: {
    color: "#e8e8e8",
    fontSize: "20px",
  },
  emptyText: {
    color: "#aaa",
    fontSize: "14px",
    lineHeight: "1.6",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "18px",
  },
  card: {
    background: "linear-gradient(135deg, #232332, #171721)",
    borderRadius: "14px",
    padding: "20px",
    width: "320px",
    maxWidth: "100%",
    boxSizing: "border-box",
    border: "1px solid #444",
    boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "10px",
  },
  client: {
    color: "#e8e8e8",
    fontSize: "18px",
    margin: 0,
  },
  phone: {
    color: "#888",
    fontSize: "13px",
  },
  badge: {
    background: "#f38ba8",
    color: "#1e1e2e",
    borderRadius: "20px",
    padding: "5px 9px",
    fontSize: "10px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  },
  section: {
    borderTop: "1px solid #383849",
    marginTop: "12px",
    paddingTop: "10px",
  },
  info: {
    color: "#aaa",
    fontSize: "13px",
    margin: "8px 0",
    lineHeight: "1.5",
    overflowWrap: "anywhere",
  },
  deletedSection: {
    background: "rgba(243,139,168,0.08)",
    border: "1px solid rgba(243,139,168,0.25)",
    borderRadius: "9px",
    marginTop: "15px",
    padding: "10px",
  },
  deletedLabel: {
    color: "#f38ba8",
    fontSize: "11px",
    fontWeight: "bold",
    margin: "0 0 5px",
  },
  deletedDate: {
    color: "#cdd6f4",
    fontSize: "12px",
    margin: 0,
  },
};

export default HistoryPage;
