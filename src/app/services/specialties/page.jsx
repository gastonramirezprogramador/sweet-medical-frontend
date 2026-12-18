"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { AssociatedList } from "./_components/AssociatedList";
import { AvailableList } from "./_components/AvailableList";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import { getSpecialties } from "@/services/catalogService";
import { addDoctorSpecialty, getDoctorServices, removeDoctorSpecialty } from "@/services/doctorService";
import { getEntityId, normalizeSpecialty } from "@/utils/apiNormalizers";
import { useToast } from "@/hooks/useToast";

export default function SpecialtiesPage() {
    const [searchValue, setSearchValue] = useState("");
    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;
    const queryClient = useQueryClient();
    const toast = useToast();

    const catalogQuery = useQuery({ queryKey: ["specialties"], queryFn: getSpecialties, retry: false });
    const servicesQuery = useQuery({
        queryKey: ["doctor-services", doctorId],
        queryFn: () => getDoctorServices(doctorId),
        enabled: Boolean(doctorId),
        retry: false,
    });

    const invalidateDoctorServices = () => queryClient.invalidateQueries({ queryKey: ["doctor-services", doctorId] });

    const associateMutation = useMutation({
        mutationFn: (specialty) => addDoctorSpecialty({ doctorId, specialtyId: specialty.id }),
        onSuccess: () => {
            invalidateDoctorServices();
            toast.success("Especialidad asociada correctamente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo asociar la especialidad."),
    });

    const dissociateMutation = useMutation({
        mutationFn: (specialty) => removeDoctorSpecialty({ doctorId, specialtyId: specialty.id }),
        onSuccess: () => {
            invalidateDoctorServices();
            toast.success("Especialidad desasociada correctamente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo desasociar la especialidad."),
    });

    const associated = useMemo(() => (servicesQuery.data?.specialties ?? []).map(normalizeSpecialty), [servicesQuery.data]);
    const available = useMemo(() => {
        const associatedIds = new Set(associated.map((specialty) => specialty.id));
        return (catalogQuery.data ?? [])
            .filter((specialty) => !associatedIds.has(getEntityId(specialty)))
            .map(normalizeSpecialty);
    }, [associated, catalogQuery.data]);

    const filteredAvailable = available.filter((spec) => spec.name.toLowerCase().includes(searchValue.toLowerCase()));

    const isLoading = currentDoctorQuery.isLoading || catalogQuery.isLoading || servicesQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || catalogQuery.error?.message || servicesQuery.error?.message;

    return (
        <AppLayout title="Especialidades">
            <div className="space-y-6">
                <header>
                    <h1 className="text-2xl font-bold text-slate-800">Especialidades que ofrezco</h1>
                    <p className="text-slate-500 text-sm">Administrá las especialidades médicas en las que atendés</p>
                </header>

                {isLoading && <p className="text-slate-500 text-sm">Cargando especialidades...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudieron cargar las especialidades: {errorMessage}</p>}
                {!isLoading && !errorMessage && !doctorId && (
                    <p className="text-slate-500 text-sm">No se encontró un médico asociado al usuario actual.</p>
                )}

                {!isLoading && !errorMessage && doctorId && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <AssociatedList specialties={associated} onDissociate={(specialty) => dissociateMutation.mutate(specialty)} />
                        <AvailableList
                            specialties={filteredAvailable}
                            searchValue={searchValue}
                            onSearchChange={setSearchValue}
                            onAssociate={(specialty) => associateMutation.mutate(specialty)}
                        />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
