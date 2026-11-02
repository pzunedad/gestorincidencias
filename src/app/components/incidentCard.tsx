"use client"

import { useRouter } from "next/navigation"
import { Incident } from "../types/types"
import "./incidentCard.css"

type Props = {
    incidencia: Incident 
}

const IncidentCard = ({ incidencia }: Props) => {
    const router = useRouter()

    const handleGoBack = () => {
        router.back()
    }

    return (
        <div className="incident-card">
            {/* Cabecera principal */}
            <header className="card-header-wrapper">
                <div>
                    <small>{incidencia.category} / {incidencia.subcategory}</small>
                    <h2>{incidencia.number}</h2>
                    <p>
                        <strong>Estado:</strong> {incidencia.state} | <strong>Prioridad:</strong> P{incidencia.priority}
                    </p>
                </div>
                <button type="button" onClick={handleGoBack} className="back-btn">
                    ← Volver
                </button>
            </header>

            <hr />

            {/* Descripción */}
            <section>
                <h3>{incidencia.short_description}</h3>
                <p>{incidencia.description}</p>
            </section>

            <hr />

            {/* Asignación y Personas */}
            <section>
                <h4>Información de asignación</h4>
                <dl>
                    <dt><strong>Solicitante (Caller):</strong></dt>
                    <dd>{incidencia.caller_id || "N/A"}</dd>

                    <dt><strong>Grupo de asignación:</strong></dt>
                    <dd>{incidencia.assignment_group || "N/A"}</dd>

                    <dt><strong>Asignado a:</strong></dt>
                    <dd>{incidencia.assigned_to || "N/A"}</dd>
                </dl>
            </section>

            <hr />

            {/* Detalles técnicos y Fechas */}
            <section>
                <h4>Detalles y Fechas</h4>
                <ul>
                    <li><strong>Impacto:</strong> {incidencia.impact}</li>
                    <li><strong>Urgencia:</strong> {incidencia.urgency}</li>
                    <li><strong>Fecha de apertura:</strong> {incidencia.opened_at ? new Date(incidencia.opened_at).toLocaleDateString() : ""}</li>
                    <li><strong>Fecha de cierre:</strong> {incidencia.closed_at ? new Date(incidencia.closed_at).toLocaleDateString(): "N/A"}</li>
                </ul>
            </section>

            {/* Comentarios o Notas de cierre si existen */}
            {(incidencia.comments || incidencia.close_notes) && (
                <>
                    <hr />
                    <section>
                        <h4>Seguimiento y Cierre</h4>
                        {incidencia.comments && (
                            <div>
                                <strong>Comentarios:</strong>
                                <p>{incidencia.comments}</p>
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
    )
}

export default IncidentCard;