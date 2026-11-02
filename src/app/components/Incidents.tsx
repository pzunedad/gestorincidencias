"use client";

import { Incident } from "@/app/types/types";
import { useRouter } from "next/navigation";
import "./incidents.css"

type Props = {
  incidencia: Incident[]
}

const Incidencias = ({incidencia}: Props) => {

  const router = useRouter()

  const handleClick = (id: number) => {
    router.push(`/incidente/${id}`)
  }

  return (
    <div className="incident-table-container">
      <table className="incident-table">
        <thead>
          <tr>
            <th>Number</th>
            <th>Opened</th>
            <th>Short description</th>
          </tr>
        </thead>
        <tbody>
          {incidencia.map((item) => (
            <tr key={item.sys_id} onClick={() => handleClick(item.sys_id)}>
              <td className="incident-number">{item.number}</td>
              <td className="incident-opened">{item.opened_at ? new Date(item.opened_at).toLocaleDateString() : ""}</td>
              <td className="incident-description">{item.short_description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
};

export default Incidencias;
