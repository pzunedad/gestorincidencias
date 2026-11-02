"use client"

import { useEffect, useState } from "react";
import Incidencias from "./components/Incidents";
import { Incident } from "./types/types";
import { getAllIncidents } from "./lib/api/utils";

const  Home = () => {

  const [incidencias, setIncidencias] = useState<Incident[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadIncidents = async () => {
    setLoading(true);

    await getAllIncidents()
      .then((incident) =>{
        setIncidencias(incident)
        setError(null)
      })
      .catch(() => {
        setError("No se pudo cargar las incidencias")
      })
      .finally(()=> {
        setLoading(false)
      })
  }

  useEffect(() => {
    loadIncidents()
  },[])
  
  return (
    <div>
      <div>
        <h1>Gestor de incidencias</h1>
      </div>

      {loading && <p>Cargando incidencias por favor espere...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (<Incidencias incidencia={incidencias}></Incidencias>)}
    </div>
  );
}

export default Home;
