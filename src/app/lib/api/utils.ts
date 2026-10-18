import { Incident } from "@/app/types/types";
import api from "./axios";

export const getAllIncidents = async () => {
    const response = await api.get<Incident[]>("")
    return response.data
}

export const getIncidentByID = async (id: number) => {
    const response  = await api.get<Incident[]>(`/${id}`)
    return response.data
}
