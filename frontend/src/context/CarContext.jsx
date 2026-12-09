
import { createContext, useContext, useReducer, useEffect } from "react";
import {
  getAllAppointments,
  getDeletedAppointments,
  createAppointment,
  updateAppointment,
  cancelAppointment,
  deleteAppointment,
} from "../services/carService";

// 1. Crear el contexto
export const CarContext = createContext();

// 2. El reducer
const appointmentReducer = (state, action) => {
  switch (action.type) {
    case "SET_APPOINTMENTS":
      return { ...state, appointments: action.payload };

    case "SET_DELETED_APPOINTMENTS":
      return { ...state, deletedAppointments: action.payload };

    case "ADD_DELETED_APPOINTMENT":
      return {
        ...state,
        deletedAppointments: [
          action.payload,
          ...state.deletedAppointments.filter(
            (a) => a.id !== action.payload.id
          ),
        ],
      };

    case "ADD_APPOINTMENT":
      return {
        ...state,
        appointments: [...state.appointments, action.payload],
      };

    case "UPDATE_APPOINTMENT":
      return {
        ...state,
        appointments: state.appointments.map((a) =>
          a.id === action.payload.id ? action.payload : a
        ),
      };

    case "CANCEL_APPOINTMENT":
      return {
        ...state,
        appointments: state.appointments.map((a) =>
          a.id === action.payload.id ? action.payload : a
        ),
      };

    case "DELETE_APPOINTMENT":
      return {
        ...state,
        appointments: state.appointments.filter(
          (a) => a.id !== action.payload
        ),
      };

    case "SET_LOADING":
      return { ...state, loading: action.payload };

    default:
      return state;
  }
};

// 3. Estado inicial
const initialState = {
  appointments: [],
  deletedAppointments: [],
  loading: false,
};

// 4. El proveedor
export const CarProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appointmentReducer, initialState);

  // Consultar citas activas
  const fetchAppointments = async () => {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const data = await getAllAppointments();
      dispatch({ type: "SET_APPOINTMENTS", payload: data });
    } catch (error) {
      console.error("Error al cargar las citas:", error);
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // Consultar historial de citas eliminadas
  const fetchDeletedAppointments = async () => {
    try {
      const data = await getDeletedAppointments();

      dispatch({
        type: "SET_DELETED_APPOINTMENTS",
        payload: data,
      });
    } catch (error) {
      console.error("Error al cargar el historial:", error);
    }
  };

  // Cargar información al iniciar la aplicación
  useEffect(() => {
    fetchAppointments();
    fetchDeletedAppointments();
  }, []);

  // Crear una nueva cita
  const addAppointment = async (appointment) => {
    const newAppointment = await createAppointment(appointment);

    dispatch({
      type: "ADD_APPOINTMENT",
      payload: newAppointment,
    });
  };

  // Actualizar una cita
  const editAppointment = async (id, appointment) => {
    const updated = await updateAppointment(id, appointment);

    dispatch({
      type: "UPDATE_APPOINTMENT",
      payload: updated,
    });
  };

  // Cancelar una cita
  const cancelAppointmentById = async (id) => {
    const cancelled = await cancelAppointment(id);

    dispatch({
      type: "CANCEL_APPOINTMENT",
      payload: cancelled.appointment,
    });
  };

  // Eliminar una cita y conservarla en el historial
  const removeAppointment = async (id) => {
    const response = await deleteAppointment(id);

    dispatch({
      type: "DELETE_APPOINTMENT",
      payload: id,
    });

    dispatch({
      type: "ADD_DELETED_APPOINTMENT",
      payload: response.appointment,
    });
  };

  return (
    <CarContext.Provider
      value={{
        state,
        addAppointment,
        editAppointment,
        cancelAppointmentById,
        removeAppointment,
        fetchDeletedAppointments,
      }}
    >
      {children}
    </CarContext.Provider>
  );
};

// 5. Hook personalizado
export const useCars = () => useContext(CarContext);
