"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import { useToast } from "@/hooks/useToast";
import { getSpecialties, getProcedures } from "@/services/catalogService";
import {
    getDoctorServices,
    addDoctorSpecialty,
    removeDoctorSpecialty,
    addDoctorProcedure,
    removeDoctorProcedure,
} from "@/services/doctorService";
import { getEntityId, normalizeSpecialty, normalizeProcedure } from "@/utils/apiNormalizers";
import { AssociatedList as SpecialtiesAssociated } from "./specialties/_components/AssociatedList";
import { AvailableList as SpecialtiesAvailable } from "./specialties/_components/AvailableList";
import { AssociatedList as ProceduresAssociated } from "./procedures/_components/AssociatedList";
import { AvailableList as ProceduresAvailable } from "./procedures/_components/AvailableList";

export default function ServicesPage() {
    const [activeTab, setActiveTab] = useState("specialties");
    const [specialtySearch, setSpecialtySearch] = useState("");
    const [procedureSearch, setProcedureSearch] = useState("");

    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;
    const queryClient = useQueryClient();
    const toast = useToast();

    const specialtiesCatalogQuery = useQuery({ queryKey: ["specialties"], queryFn: getSpecialties, retry: false });
    const proceduresCatalogQuery = useQuery({ queryKey: ["procedures"], queryFn: getProcedures, retry: false });
    const servicesQuery = useQuery({
        queryKey: ["doctor-services", doctorId],
        queryFn: () => getDoctorServices(doctorId),
        enabled: Boolean(doctorId),
        retry: false,
    });

    const invalidate = () => queryClient.invalidateQueries({ queryKey: ["doctor-services", doctorId] });

    const addSpecialtyMutation = useMutation({
        mutationFn: (specialty) => addDoctorSpecialty({ doctorId, specialtyId: specialty.id }),
        onSuccess: () => { invalidate(); toast.success("Especialidad agregada."); },
        onError: (err) => toast.error(err.response?.data?.error || "No se pudo agregar la especialidad."),
    });

    const removeSpecialtyMutation = useMutation({
        mutationFn: (specialty) => removeDoctorSpecialty({ doctorId, specialtyId: specialty.id }),
        onSuccess: () => { invalidate(); toast.success("Especialidad eliminada."); },
        onError: (err) => toast.error(err.response?.data?.error || "No se pudo eliminar la especialidad."),
    });

    const addProcedureMutation = useMutation({
        mutationFn: (procedure) => addDoctorProcedure({ doctorId, procedureId: procedure.id }),
        onSuccess: () => { invalidate(); toast.success("Práctica agregada."); },
        onError: (err) => toast.error(err.response?.data?.error || "No se pudo agregar la práctica."),
    });

    const removeProcedureMutation = useMutation({
        mutationFn: (procedure) => removeDoctorProcedure({ doctorId, procedureId: procedure.id }),
        onSuccess: () => { invalidate(); toast.success("Práctica eliminada."); },
        onError: (err) => toast.error(err.response?.data?.error || "No se pudo eliminar la práctica."),
    });

    const associatedSpecialties = useMemo(
        () => (servicesQuery.data?.specialties ?? []).map(normalizeSpecialty),
        [servicesQuery.data],
    );
    const associatedProcedures = useMemo(
        () => (servicesQuery.data?.procedures ?? []).map(normalizeProcedure),
        [servicesQuery.data],
    );

    const availableSpecialties = useMemo(() => {
        const ids = new Set(associatedSpecialties.map((s) => s.id));
        return (specialtiesCatalogQuery.data ?? [])
            .filter((s) => !ids.has(getEntityId(s)))
            .map(normalizeSpecialty)
            .filter((s) => s.name.toLowerCase().includes(specialtySearch.toLowerCase()));
    }, [associatedSpecialties, specialtiesCatalogQuery.data, specialtySearch]);

    const availableProcedures = useMemo(() => {
        const ids = new Set(associatedProcedures.map((p) => p.id));
        return (proceduresCatalogQuery.data ?? [])
            .filter((p) => !ids.has(getEntityId(p)))
            .map(normalizeProcedure)
            .filter((p) => p.name.toLowerCase().includes(procedureSearch.toLowerCase()));
    }, [associatedProcedures, proceduresCatalogQuery.data, procedureSearch]);

    const isLoading = currentDoctorQuery.isLoading || servicesQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || servicesQuery.error?.message;

    return (
        <AppLayout title="Gestión de Servicios">
            <div className="space-y-6">
                <header>
                    <h1 className="text-2xl font-bold text-slate-800">Gestión de Servicios</h1>
                    <p className="text-slate-500 text-sm">Administrá las especialidades y prácticas que ofrecés</p>
                </header>

                {isLoading && <p className="text-slate-500 text-sm">Cargando servicios...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudieron cargar los servicios: {errorMessage}</p>}
                {!isLoading && !errorMessage && !doctorId && (
                    <p className="text-slate-500 text-sm">No se encontró un médico asociado al usuario actual.</p>
                )}

                {!isLoading && !errorMessage && doctorId && (
                    <div>
                        <div className="flex gap-1 border-b border-slate-200 mb-6">
                            {[
                                { key: "specialties", label: "Especialidades" },
                                { key: "procedures", label: "Prácticas" },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                                        activeTab === tab.key
                                            ? "border-blue-600 text-blue-600"
                                            : "border-transparent text-slate-600 hover:text-blue-600"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {activeTab === "specialties" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <SpecialtiesAssociated
                                    specialties={associatedSpecialties}
                                    onDissociate={(s) => removeSpecialtyMutation.mutate(s)}
                                />
                                <SpecialtiesAvailable
                                    specialties={availableSpecialties}
                                    searchValue={specialtySearch}
                                    onSearchChange={setSpecialtySearch}
                                    onAssociate={(s) => addSpecialtyMutation.mutate(s)}
                                />
                            </div>
                        )}

                        {activeTab === "procedures" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ProceduresAssociated
                                    procedures={associatedProcedures}
                                    onDissociate={(p) => removeProcedureMutation.mutate(p)}
                                />
                                <ProceduresAvailable
                                    procedures={availableProcedures}
                                    searchValue={procedureSearch}
                                    onSearchChange={setProcedureSearch}
                                    onAssociate={(p) => addProcedureMutation.mutate(p)}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
