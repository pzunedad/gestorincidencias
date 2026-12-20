"use client";

import IncidentCard from "@/app/components/incidentCard";
import { getIncidentByID } from "@/app/lib/api/utils";
import { Incident } from "@/app/types/types";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const incidentPage = () => {

    const { id } = useParams();

    const [incidencia, setIncidencia] = useState<Incident | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadIncident = async () => {

        setLoading(true);

        await getIncidentByID(Number(id))
            .then((incident) => {
                setIncidencia(incident);
                setError(null);
            })
            .catch(() => {
                setError("No se pudo cargar la incidencia");
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        loadIncident();
    }, [id]);

    return (
        <div>

            {loading && (
                <p>Cargando incidencia por favor espere...</p>
            )}

            {error && <p>{error}</p>}

            {!loading && !error && incidencia && (
                <IncidentCard
                    incidencia={incidencia}
                    onUpdated={setIncidencia}
                />
            )}

        </div>
    );
};

export default incidentPage;