"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { AssociatedList } from "./_components/AssociatedList";
import { AvailableList } from "./_components/AvailableList";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import { getLocations } from "@/services/catalogService";
import { addDoctorLocation, getDoctorServices, removeDoctorLocation } from "@/services/doctorService";
import { getEntityId, normalizeLocation } from "@/utils/apiNormalizers";
import { useToast } from "@/hooks/useToast";

export default function LocationsPage() {
    const [searchValue, setSearchValue] = useState("");
    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;
    const queryClient = useQueryClient();
    const toast = useToast();

    const catalogQuery = useQuery({ queryKey: ["locations"], queryFn: getLocations, retry: false });
    const servicesQuery = useQuery({
        queryKey: ["doctor-services", doctorId],
        queryFn: () => getDoctorServices(doctorId),
        enabled: Boolean(doctorId),
        retry: false,
    });

    const invalidateDoctorServices = () => queryClient.invalidateQueries({ queryKey: ["doctor-services", doctorId] });

    const associateMutation = useMutation({
        mutationFn: (location) => addDoctorLocation({ doctorId, locationId: location.id }),
        onSuccess: () => {
            invalidateDoctorServices();
            toast.success("Sede asociada correctamente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo asociar la sede."),
    });

    const dissociateMutation = useMutation({
        mutationFn: (location) => removeDoctorLocation({ doctorId, locationId: location.id }),
        onSuccess: () => {
            invalidateDoctorServices();
            toast.success("Sede desasociada correctamente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo desasociar la sede."),
    });

    const associated = useMemo(() => (servicesQuery.data?.locations ?? []).map(normalizeLocation), [servicesQuery.data]);
    const available = useMemo(() => {
        const associatedIds = new Set(associated.map((location) => location.id));
        return (catalogQuery.data ?? [])
            .filter((location) => !associatedIds.has(getEntityId(location)))
            .map(normalizeLocation);
    }, [associated, catalogQuery.data]);

    const filteredAvailable = available.filter(
        (loc) => loc.name.toLowerCase().includes(searchValue.toLowerCase()) || loc.address.toLowerCase().includes(searchValue.toLowerCase()),
    );

    const isLoading = currentDoctorQuery.isLoading || catalogQuery.isLoading || servicesQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || catalogQuery.error?.message || servicesQuery.error?.message;

    return (
        <AppLayout title="Sedes">
            <div className="space-y-6">
                <header>
                    <h1 className="text-2xl font-bold text-slate-800">Sedes donde atiendo</h1>
                    <p className="text-slate-500 text-sm">Administrá las clínicas y consultorios donde atendés a tus pacientes</p>
                </header>

                {isLoading && <p className="text-slate-500 text-sm">Cargando sedes...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudieron cargar las sedes: {errorMessage}</p>}
                {!isLoading && !errorMessage && !doctorId && (
                    <p className="text-slate-500 text-sm">No se encontró un médico asociado al usuario actual.</p>
                )}

                {!isLoading && !errorMessage && doctorId && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AssociatedList locations={associated} onDissociate={(location) => dissociateMutation.mutate(location)} />
                        <AvailableList
                            locations={filteredAvailable}
                            searchValue={searchValue}
                            onSearchChange={setSearchValue}
                            onAssociate={(location) => associateMutation.mutate(location)}
                        />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
