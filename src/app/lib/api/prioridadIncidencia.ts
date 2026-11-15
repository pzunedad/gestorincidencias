import { Incident } from "@/app/types/types";

export type Prioridad = 1 | 2 | 3 | 4 | 5;

export type estadoDeadline = 
  | "En plazo"
  | "Fuera de plazo"
  | "Cerrada en plazo"
  | "Cerrada fuera de plazo"
  | "Sin datos";

const PrioridadMatriz: Prioridad[][] = [
  [1, 2, 3],
  [2, 3, 4],
  [3, 4, 5]
];

const resolutorHoras: Record<Prioridad, number> = {
  1: 4,
  2: 8,
  3: 24,
  4: 72,
  5: 120
};

// Calcular prioridad según impacto y urgencia
export const calcularPrioridad = (impacto: number | string, urgencia: number | string): Prioridad | null => {

  const impactNumber = Number(impacto);
  const urgencyNumber = Number(urgencia);

  if (
    !Number.isInteger(impactNumber) ||
    !Number.isInteger(urgencyNumber) ||
    impactNumber < 1 ||
    impactNumber > 3 ||
    urgencyNumber < 1 ||
    urgencyNumber > 3
  ) {
    return null;
  }

  return PrioridadMatriz[impactNumber - 1][urgencyNumber - 1];
};

// Obtener horas objetivo según prioridad
export const getResolutorHoras = (
  Prioridad: Prioridad
): number => {
  return resolutorHoras[Prioridad];
};

// Calcular fecha límite de resolución
export const getDeadline = (
  openedAt: string | Date,
  Prioridad: Prioridad
): Date | null => {

  if (!openedAt) {
    return null;
  }

  const opened = new Date(openedAt);

  if (isNaN(opened.getTime())) {
    return null;
  }

  const horas = getResolutorHoras(Prioridad);

  return new Date(
    opened.getTime() + horas * 60 * 60 * 1000
  );
};

// Comprobar si la incidencia está fuera de plazo
export const getEstadoDeadline = (
  incident: Incident,
  now: Date = new Date()
): estadoDeadline => {

  const Prioridad = calcularPrioridad(
    incident.impact,
    incident.urgency
  );

  if (Prioridad === null || !incident.opened_at) {
    return "Sin datos";
  }

  const deadline = getDeadline(
    incident.opened_at,
    Prioridad
  );

  if (!deadline) {
    return "Sin datos";
  }

  const estado = String(incident.state ?? "")
    .trim()
    .toLowerCase();

  const isClosed =
    estado === "closed" ||
    estado === "cerrada" ||
    estado === "cerrado";

  // Solo comprobar fecha de cierre si está cerrada
  if (isClosed) {

    if (!incident.closed_at) {
      return "Sin datos";
    }

    const closed = new Date(incident.closed_at);

    if (isNaN(closed.getTime())) {
      return "Sin datos";
    }

    if (closed.getTime() > deadline.getTime()) {
      return "Cerrada fuera de plazo";
    }

    return "Cerrada en plazo";
  }

  // Incidencias que todavía no están cerradas
  if (now.getTime() > deadline.getTime()) {
    return "Fuera de plazo";
  }

  return "En plazo";
};
