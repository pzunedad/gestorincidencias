"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Incident, NewIncident } from "../types/types";
import { crearIncidencia, getAllIncidents, getSiguienteNumero} from "../lib/api/utils";
import {calcularPrioridad, getResolutorHoras} from "../lib/api/prioridadIncidencia";
import "./newIncident.css";

type Props = {
  incidencias: Incident[];
  onCreated: (incidencia: Incident) => void;
  onCancel: () => void;
};

const NuevaIncidencia = ({
  incidencias,
  onCreated,
  onCancel
}: Props) => {

  const [nueva, setNueva] = useState<NewIncident>({
    number: getSiguienteNumero(incidencias),
    short_description: "",
    description: "",
    state: "New",
    impact: 2,
    urgency: 2,
    priority: 3,
    category: "",
    subcategory: "",
    caller_id: "",
    opened_at: new Date(),
    closed_at: null,
    assignment_group: "",
    assigned_to: "",
    comments: "",
    close_notes: ""
  });

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const prioridad = calcularPrioridad(
    nueva.impact,
    nueva.urgency
  );


  
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (guardando || prioridad === null) {
      return;
    }

    if (
      !nueva.short_description.trim() ||
      !nueva.description.trim() ||
      !nueva.category.trim() ||
      !nueva.subcategory.trim() ||
      !nueva.caller_id.trim() ||
      !nueva.assignment_group.trim() ||
      !nueva.assigned_to.trim()
    ) {
      setError("Debes rellenar todos los campos obligatorios");
      return;
    }

    if (
      ![1, 2, 3].includes(Number(nueva.impact)) ||
      ![1, 2, 3].includes(Number(nueva.urgency))
    ) {
      setError("Impacto o urgencia no válidos");
      return;
    }

    setGuardando(true);
    setError("");

    try {
      const incidenciasActuales = await getAllIncidents();

      const incidencia: NewIncident = {
        ...nueva,
        short_description: nueva.short_description.trim(),
        description: nueva.description.trim(),
        category: nueva.category.trim(),
        subcategory: nueva.subcategory.trim(),
        caller_id: nueva.caller_id.trim(),
        assignment_group: nueva.assignment_group.trim(),
        assigned_to: nueva.assigned_to.trim(),
        number: getSiguienteNumero(incidenciasActuales),
        state: "New",
        priority: prioridad,
        opened_at: new Date(),
        closed_at: null
      };

      const resultado = await crearIncidencia(incidencia);

      onCreated(resultado);

    } catch (error) {
      console.error("Error al crear la incidencia:", error);
      setError("Error al crear la incidencia");
    } finally {
      setGuardando(false);
    }
  };



  return (
    <div className="nueva-incidencia-container">

      <h2 className="nueva-incidencia-titulo">
        Nueva incidencia
      </h2>

      <form
        className="nueva-incidencia-form"
        onSubmit={handleSubmit}
      >

        <div className="campo-numero">
          <label>
            Número de incidencia
          </label>

          <p>{getSiguienteNumero(incidencias)}</p>

          <small>
            Se confirmará al guardar.
          </small>
        </div>

        <div className="campo-descripcion-corta">
          <label>
            Descripción corta

            <input
              type="text"
              value={nueva.short_description}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  short_description: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        <div className="campo-descripcion">
          <label>
            Descripción

            <textarea
              value={nueva.description}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  description: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        <div className="campo-categoria">
          <label>
            Categoría

            <input
              type="text"
              value={nueva.category}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  category: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        <div className="campo-subcategoria">
          <label>
            Subcategoría

            <input
              type="text"
              value={nueva.subcategory}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  subcategory: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        <div className="campo-solicitante">
          <label>
            Solicitante

            <input
              type="text"
              value={nueva.caller_id}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  caller_id: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        <div className="campo-impacto">
          <label>
            Impacto

            <select
              value={nueva.impact}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  impact: Number(e.target.value)
                })
              }
            >
              <option value={1}>1 - Alto</option>
              <option value={2}>2 - Medio</option>
              <option value={3}>3 - Bajo</option>
            </select>
          </label>
        </div>

        <div className="campo-urgencia">
          <label>
            Urgencia

            <select
              value={nueva.urgency}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  urgency: Number(e.target.value)
                })
              }
            >
              <option value={1}>1 - Alta</option>
              <option value={2}>2 - Media</option>
              <option value={3}>3 - Baja</option>
            </select>
          </label>
        </div>

        <div className="campo-prioridad">
          <label>Prioridad calculada</label>

          <p>
            {prioridad !== null
              ? `P${prioridad}`
              : "Sin prioridad"}
          </p>
        </div>

        <div className="campo-tiempo-resolucion">
          <label>Tiempo objetivo de resolución</label>

          <p>
            {prioridad !== null
              ? `${getResolutorHoras(prioridad)} horas`
              : "Sin datos"}
          </p>
        </div>

        <div className="campo-grupo-asignacion">
          <label>
            Grupo de asignación

            <input
              type="text"
              value={nueva.assignment_group}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  assignment_group: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        <div className="campo-asignado">
          <label>
            Asignado a

            <input
              type="text"
              value={nueva.assigned_to}
              onChange={(e) =>
                setNueva({
                  ...nueva,
                  assigned_to: e.target.value
                })
              }
              required
            />
          </label>
        </div>

        {error && (
          <div className="campo-error">
            <p role="alert">{error}</p>
          </div>
        )}

        <div className="nueva-incidencia-botones">

          <button
            className="boton-cancelar"
            type="button"
            onClick={onCancel}
            disabled={guardando}
          >
            Cancelar
          </button>

          <button
            className="boton-crear"
            type="submit"
            disabled={guardando || prioridad === null}
          >
            {guardando
              ? "Guardando..."
              : "Crear incidencia"}
          </button>

        </div>

      </form>
    </div>
  );
};

export default NuevaIncidencia;
