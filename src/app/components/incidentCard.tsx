"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Incident } from "../types/types";
import { borrarIncidencia } from "../lib/api/utils";
import {
  calcularPrioridad,
  getResolutorHoras,
  getDeadline,
  getEstadoDeadline
} from "../lib/api/prioridadIncidencia";
import { puedeEditarIncidencia } from "../lib/api/estadosIncidencias";
import UpdateIncident from "./updateIncident";
import "./incidentCard.css";

type Props = {
  incidencia: Incident;
  onUpdated: (incidencia: Incident) => void;
};

const IncidentCard = ({ incidencia, onUpdated }: Props) => {
  const router = useRouter();

  const [confirmarBorrado, setConfirmarBorrado] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [errorBorrado, setErrorBorrado] = useState("");
  const [editando, setEditando] = useState(false);

  const priority = calcularPrioridad(
    incidencia.impact,
    incidencia.urgency
  );

  const deadline = priority !== null
    ? getDeadline(incidencia.opened_at, priority)
    : null;

  const deadlineStatus = getEstadoDeadline(incidencia);

  const handleGoBack = () => {
    router.back();
  };

  const handleEliminarIncidencia = async () => {
    setEliminando(true);
    setErrorBorrado("");

    try {
      await borrarIncidencia(incidencia.sys_id);
      router.replace("/");
    } catch {
      setErrorBorrado("No se pudo eliminar la incidencia");
      setEliminando(false);
    }
  };

  const formatDate = (date: string | Date | null) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleString("es-ES");
  };

  if (editando) {
    return (
      <UpdateIncident
        incidencia={incidencia}
        onUpdated={(incidenciaActualizada) => {
          onUpdated(incidenciaActualizada);
          setEditando(false);
        }}
        onCancel={() => setEditando(false)}
      />
    );
  }

  return (
    <div className="incident-card">

      <header className="card-header-wrapper">

        <div>
          <small>
            {incidencia.category} / {incidencia.subcategory}
          </small>

          <h2>{incidencia.number}</h2>

          <p>
            <strong>Estado:</strong> {incidencia.state}
            {" | "}
            <strong>Prioridad:</strong>{" "}
            {priority !== null
              ? `P${priority}`
              : "Sin prioridad"}
          </p>
        </div>

        <div className="card-actions">

          <button
            type="button"
            onClick={handleGoBack}
            className="back-btn"
            disabled={eliminando}
          >
            ← Volver
          </button>

          {puedeEditarIncidencia(incidencia.state) && (
            <button
              type="button"
              className="back-btn"
              onClick={() => setEditando(true)}
              disabled={eliminando || confirmarBorrado}
            >
              Actualizar incidencia
            </button>
          )}

          <button
            type="button"
            className="delete-btn"
            onClick={() => setConfirmarBorrado(true)}
            disabled={confirmarBorrado || eliminando}
          >
            Eliminar incidencia
          </button>

        </div>

      </header>

      {confirmarBorrado && (
        <div className="delete-confirmation">

          <p>
            ¿Estás seguro de que quieres eliminar
            la incidencia {incidencia.number}?
          </p>

          <button
            type="button"
            className="confirm-btn"
            onClick={handleEliminarIncidencia}
            disabled={eliminando}
          >
            {eliminando ? "Eliminando..." : "Sí"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setConfirmarBorrado(false);
              setErrorBorrado("");
            }}
            disabled={eliminando}
          >
            No
          </button>

        </div>
      )}

      {errorBorrado && (
        <p role="alert">{errorBorrado}</p>
      )}

      <hr />

      <section>
        <h3>{incidencia.short_description}</h3>
        <p>{incidencia.description}</p>
      </section>

      <hr />

      <section>

        <h4>Información de asignación</h4>

        <dl>
          <dt><strong>Solicitante:</strong></dt>
          <dd>{incidencia.caller_id || "N/A"}</dd>

          <dt><strong>Grupo de asignación:</strong></dt>
          <dd>{incidencia.assignment_group || "N/A"}</dd>

          <dt><strong>Asignado a:</strong></dt>
          <dd>{incidencia.assigned_to || "N/A"}</dd>
        </dl>

      </section>

      <hr />

      <section>

        <h4>Detalles y fechas</h4>

        <ul>
          <li>
            <strong>Impacto:</strong> {incidencia.impact}
          </li>

          <li>
            <strong>Urgencia:</strong> {incidencia.urgency}
          </li>

          <li>
            <strong>Fecha de apertura:</strong>{" "}
            {formatDate(incidencia.opened_at)}
          </li>

          <li>
            <strong>Fecha de cierre:</strong>{" "}
            {formatDate(incidencia.closed_at)}
          </li>
        </ul>

      </section>

      <hr />

      <section>

        <h4>Control de resolución</h4>

        <p>
          <strong>Prioridad calculada:</strong>{" "}
          {priority !== null
            ? `P${priority}`
            : "Sin datos"}
        </p>

        <p>
          <strong>Tiempo objetivo:</strong>{" "}
          {priority !== null
            ? `${getResolutorHoras(priority)} horas`
            : "Sin datos"}
        </p>

        <p>
          <strong>Fecha límite:</strong>{" "}
          {formatDate(deadline)}
        </p>

        <p>
          <strong>Cumplimiento del plazo:</strong>{" "}
          {deadlineStatus}
        </p>

        {deadlineStatus === "Fuera de plazo" && (
          <p role="alert">
            ⚠ Esta incidencia ha superado su
            tiempo objetivo de resolución.
          </p>
        )}

      </section>

      {(incidencia.comments || incidencia.close_notes) && (
        <>
          <hr />

          <section>

            <h4>Seguimiento y cierre</h4>

            {incidencia.comments && (
              <div>
                <strong>Comentarios:</strong>

                <p style={{ whiteSpace: "pre-wrap" }}>
                  {incidencia.comments}
                </p>
              </div>
            )}

            {incidencia.close_notes && (
              <div>
                <strong>Notas de cierre:</strong>
                <p>{incidencia.close_notes}</p>
              </div>
            )}

          </section>
        </>
      )}

    </div>
  );
};

export default IncidentCard;