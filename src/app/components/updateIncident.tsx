"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Incident, NewIncident } from "../types/types";
import { actualizarIncidencia } from "../lib/api/utils";
import {
    calcularPrioridad,
    getResolutorHoras
} from "../lib/api/prioridadIncidencia";
import {
    getEstadosDisponibles,
    puedeEditarIncidencia,
    validarActualizacion
} from "../lib/api/estadosIncidencias";
import "./newIncident.css";

type Props = {
    incidencia: Incident;
    onUpdated: (incidencia: Incident) => void;
    onCancel: () => void;
};

const UpdateIncident = ({
    incidencia,
    onUpdated,
    onCancel
}: Props) => {

    const [actualizada, setActualizada] = useState<NewIncident>(() => {
        const { sys_id, ...datos } = incidencia;
        return datos;
    });

    const [comentario, setComentario] = useState("");
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    const estadosDisponibles = getEstadosDisponibles(
        incidencia.state
    );

    const prioridad = calcularPrioridad(
        actualizada.impact,
        actualizada.urgency
    );

    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault();

        if (guardando || prioridad === null) {
            return;
        }

        const errorValidacion = validarActualizacion(
            incidencia.state,
            actualizada,
            comentario
        );

        if (errorValidacion) {
            setError(errorValidacion);
            return;
        }

        setGuardando(true);
        setError("");

        try {

            let comentarios = incidencia.comments || "";

            if (comentario.trim()) {

                const fecha = new Date().toLocaleString("es-ES");

                const nuevoComentario =
                    actualizada.state === "Canceled"
                        ? `Motivo de cancelación: ${comentario.trim()}`
                        : comentario.trim();

                comentarios +=
                    `${comentarios ? "\n\n" : ""}[${fecha}] ${nuevoComentario}`;
            }

            const datosActualizados: NewIncident = {
                ...actualizada,
                short_description: actualizada.short_description.trim(),
                description: actualizada.description.trim(),
                category: actualizada.category.trim(),
                subcategory: actualizada.subcategory.trim(),
                caller_id: actualizada.caller_id.trim(),
                assignment_group: actualizada.assignment_group.trim(),
                assigned_to: actualizada.assigned_to.trim(),
                priority: prioridad,
                comments: comentarios
            };

            const resultado = await actualizarIncidencia(
                incidencia.sys_id,
                datosActualizados
            );

            onUpdated(resultado);

        } catch (error) {

            console.error(
                "Error al actualizar la incidencia:",
                error
            );

            setError("No se pudo actualizar la incidencia");

        } finally {
            setGuardando(false);
        }
    };

    if (!puedeEditarIncidencia(incidencia.state)) {
        return (
            <div className="nueva-incidencia-container">
                <p>Esta incidencia no se puede actualizar.</p>

                <button
                    type="button"
                    className="boton-cancelar"
                    onClick={onCancel}
                >
                    Volver
                </button>
            </div>
        );
    }

    return (
        <div className="nueva-incidencia-container">

            <h2 className="nueva-incidencia-titulo">
                Actualizar incidencia
            </h2>

            <form
                className="nueva-incidencia-form"
                onSubmit={handleSubmit}
            >

                <div className="campo-numero">
                    <label>Número de incidencia</label>
                    <p>{incidencia.number}</p>
                </div>

                <div className="campo-estado">
                    <label>
                        Estado

                        <select
                            value={actualizada.state}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
                                    state: e.target.value
                                })
                            }
                        >
                            {estadosDisponibles.map((estado) => (
                                <option
                                    key={estado}
                                    value={estado}
                                >
                                    {estado}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="campo-descripcion-corta">
                    <label>
                        Descripción corta

                        <input
                            type="text"
                            value={actualizada.short_description}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.description}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.category}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.subcategory}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.caller_id}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.impact}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.urgency}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.assignment_group}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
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
                            value={actualizada.assigned_to}
                            onChange={(e) =>
                                setActualizada({
                                    ...actualizada,
                                    assigned_to: e.target.value
                                })
                            }
                            required
                        />
                    </label>
                </div>

                {incidencia.comments && (
                    <div className="campo-comentarios-anteriores">
                        <label>Comentarios anteriores</label>

                        <p style={{ whiteSpace: "pre-wrap" }}>
                            {incidencia.comments}
                        </p>
                    </div>
                )}

                <div className="campo-comentario">
                    <label>
                        {actualizada.state === "Canceled"
                            ? "Motivo de cancelación"
                            : "Nuevo comentario"}

                        <textarea
                            value={comentario}
                            onChange={(e) =>
                                setComentario(e.target.value)
                            }
                            required={
                                actualizada.state === "Canceled"
                            }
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
                        type="button"
                        className="boton-cancelar"
                        onClick={onCancel}
                        disabled={guardando}
                    >
                        Volver sin guardar
                    </button>

                    <button
                        type="submit"
                        className="boton-crear"
                        disabled={guardando || prioridad === null}
                    >
                        {guardando
                            ? "Actualizando..."
                            : "Guardar cambios"}
                    </button>

                </div>

            </form>

        </div>
    );
};

export default UpdateIncident;