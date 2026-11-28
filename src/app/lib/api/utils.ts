import { Incident , NewIncident} from "@/app/types/types";
import api from "./axios";

export const getAllIncidents = async () => {
    const response = await api.get<Incident[]>("")
    return response.data
}

export const getIncidentByID = async (id: number) => {
    const response  = await api.get<Incident>(`/${id}`)
    return response.data
}

export const crearIncidencia = async (incidencia: NewIncident): Promise<Incident> => {

  const response = await api.post<Incident>(
    "",
    incidencia
  );

  return response.data;
};

export const getSiguienteNumero = (incidencias: Incident[]): string => {
  const numeros = incidencias
    .map((incidencia) => incidencia.number)
    .filter((numero) => /^INC\d{7}$/.test(numero))
    .map((numero) => Number(numero.substring(3)));

  const ultimoNumero = numeros.length > 0 ? Math.max(...numeros) : 0;

  return `INC${String(ultimoNumero + 1).padStart(7, "0")}`;
};