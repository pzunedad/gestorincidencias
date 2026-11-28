"use client";

import "./incidents.css";
import { Incident } from "@/app/types/types";
import { useRouter } from "next/navigation";
import {calcularPrioridad,getEstadoDeadline} from "../lib/api/prioridadIncidencia";
import NuevaIncidencia from "./newIncident";

type Props = {
  incidencia: Incident[];
};

const Incidencias = ({ incidencia}: Props) => {
  const router = useRouter();

  const handleClick = (id: number) => {
    router.push(`/incidente/${id}`);
  };

  const handleNuevaIncidencia = () => {
    router.push("/incidente/nuevo");
  };

  return (
    <div className="incident-table-container">

      <button
        type="button"
        className="btn-nueva-incidencia"
        onClick={handleNuevaIncidencia}
      >
        + Nueva incidencia
      </button>

      <table className="incident-table">
        <thead>
          <tr>
            <th>Number</th>
            <th>Opened</th>
            <th>Short description</th>
            <th>Priority</th>
            <th>Resolution status</th>
          </tr>
        </thead>

        <tbody>
          {incidencia.map((item) => {
            const priority = calcularPrioridad(
              item.impact,
              item.urgency
            );

            const deadlineStatus = getEstadoDeadline(item);

            return (
              <tr
                key={item.sys_id}
                onClick={() => handleClick(item.sys_id)}
              >
                <td className="incident-number">
                  {item.number}
                </td>

                <td className="incident-opened">
                  {item.opened_at
                    ? new Date(item.opened_at)
                        .toLocaleDateString("es-ES")
                    : ""}
                </td>

                <td className="incident-description">
                  {item.short_description}
                </td>

                <td>
                  {priority !== null
                    ? `P${priority}`
                    : "Sin prioridad"}
                </td>

                <td>
                  {deadlineStatus}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

    </div>
  );
};

export default Incidencias;
