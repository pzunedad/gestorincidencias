"use client";

import NuevaIncidencia from "@/app/components/newIncident";
import { getAllIncidents } from "@/app/lib/api/utils";
import { Incident } from "@/app/types/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const NuevaIncidenciaPage = () => {
  const router = useRouter();

  const [incidencias, setIncidencias] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllIncidents()
      .then((datos) => {
        setIncidencias(datos);
      })
      .catch(() => {
        setError("Error al cargar las incidencias");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleCreated = (incidencia: Incident) => {
    router.push("/");
  };

  const handleCancel = () => {
    router.push("/");
  };

  return (
    <div>
      {loading && <p>Cargando...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <NuevaIncidencia
          incidencias={incidencias}
          onCreated={handleCreated}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default NuevaIncidenciaPage;
