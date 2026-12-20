import { NewIncident } from "@/app/types/types";

export const getEstadosDisponibles = (
    estadoActual: string
): string[] => {

    switch (estadoActual) {

        case "New":
            return ["New", "In Progress", "Canceled"];

        default:
            return [];
    }
};

export const puedeEditarIncidencia = (
    estadoActual: string
): boolean => {

    switch (estadoActual) {

        case "New":
            return true;

        default:
            return false;
    }
};

export const validarActualizacion = (
    estadoActual: string,
    incidencia: NewIncident,
    comentario: string
): string | null => {

    const estadosDisponibles = 
        getEstadosDisponibles(estadoActual);

    if (!estadosDisponibles.includes(incidencia.state)) {
        return "El cambio de estado no está permitido";
    }

    switch (estadoActual) {

        case "New":

            if (
                !incidencia.short_description.trim() ||
                !incidencia.description.trim() ||
                !incidencia.category.trim() ||
                !incidencia.subcategory.trim() ||
                !incidencia.caller_id.trim() ||
                !incidencia.assignment_group.trim() ||
                !incidencia.assigned_to.trim()
            ) {
                return "Debes rellenar todos los campos obligatorios";
            }

            if (
                ![1, 2, 3].includes(Number(incidencia.impact)) ||
                ![1, 2, 3].includes(Number(incidencia.urgency))
            ) {
                return "Impacto o urgencia no válidos";
            }

            if (
                incidencia.state === "Canceled" &&
                !comentario.trim()
            ) {
                return "Debes indicar el motivo de cancelación";
            }

            return null;

        default:
            return "Este estado todavía no permite modificaciones";
    }
};