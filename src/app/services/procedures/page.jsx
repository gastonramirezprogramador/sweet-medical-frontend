"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { AssociatedList } from "./_components/AssociatedList";
import { AvailableList } from "./_components/AvailableList";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import { getProcedures } from "@/services/catalogService";
import { addDoctorProcedure, getDoctorServices, removeDoctorProcedure } from "@/services/doctorService";
import { getEntityId, normalizeProcedure } from "@/utils/apiNormalizers";
import { useToast } from "@/hooks/useToast";

export default function ProceduresPage() {
    const [searchValue, setSearchValue] = useState("");
    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;
    const queryClient = useQueryClient();
    const toast = useToast();

    const catalogQuery = useQuery({ queryKey: ["procedures"], queryFn: getProcedures, retry: false });
    const servicesQuery = useQuery({
        queryKey: ["doctor-services", doctorId],
        queryFn: () => getDoctorServices(doctorId),
        enabled: Boolean(doctorId),
        retry: false,
    });

    const invalidateDoctorServices = () => queryClient.invalidateQueries({ queryKey: ["doctor-services", doctorId] });

    const associateMutation = useMutation({
        mutationFn: (procedure) => addDoctorProcedure({ doctorId, procedureId: procedure.id }),
        onSuccess: () => {
            invalidateDoctorServices();
            toast.success("Práctica asociada correctamente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo asociar la práctica."),
    });

    const dissociateMutation = useMutation({
        mutationFn: (procedure) => removeDoctorProcedure({ doctorId, procedureId: procedure.id }),
        onSuccess: () => {
            invalidateDoctorServices();
            toast.success("Práctica desasociada correctamente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo desasociar la práctica."),
    });

    const associated = useMemo(() => (servicesQuery.data?.procedures ?? []).map(normalizeProcedure), [servicesQuery.data]);
    const available = useMemo(() => {
        const associatedIds = new Set(associated.map((procedure) => procedure.id));
        return (catalogQuery.data ?? [])
            .filter((procedure) => !associatedIds.has(getEntityId(procedure)))
            .map(normalizeProcedure);
    }, [associated, catalogQuery.data]);

    const filteredAvailable = available.filter((proc) => proc.name.toLowerCase().includes(searchValue.toLowerCase()));

    const isLoading = currentDoctorQuery.isLoading || catalogQuery.isLoading || servicesQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || catalogQuery.error?.message || servicesQuery.error?.message;

    return (
        <AppLayout title="Prácticas médicas">
            <div className="space-y-6">
                <header>
                    <h1 className="text-2xl font-bold text-slate-800">Prácticas médicas que realizo</h1>
                    <p className="text-slate-500 text-sm">Administrá las prácticas y estudios médicos que realizás</p>
                </header>

                {isLoading && <p className="text-slate-500 text-sm">Cargando prácticas...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudieron cargar las prácticas: {errorMessage}</p>}
                {!isLoading && !errorMessage && !doctorId && (
                    <p className="text-slate-500 text-sm">No se encontró un médico asociado al usuario actual.</p>
                )}

                {!isLoading && !errorMessage && doctorId && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AssociatedList procedures={associated} onDissociate={(procedure) => dissociateMutation.mutate(procedure)} />
                        <AvailableList
                            procedures={filteredAvailable}
                            searchValue={searchValue}
                            onSearchChange={setSearchValue}
                            onAssociate={(procedure) => associateMutation.mutate(procedure)}
                        />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
