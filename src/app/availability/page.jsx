"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { useToast } from "@/hooks/useToast";
import { ScheduledList } from "./_components/ScheduledList";
import { AvailabilityForm } from "./_components/AvailabilityForm";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import {
    createAvailability,
    deleteAvailability,
    getAvailabilities,
    updateAvailability,
} from "@/services/availabilityService";
import { normalizeAvailability } from "@/utils/apiNormalizers";

const DAYS = [
    { value: "LUNES", label: "Lunes" },
    { value: "MARTES", label: "Martes" },
    { value: "MIERCOLES", label: "Miercoles" },
    { value: "JUEVES", label: "Jueves" },
    { value: "VIERNES", label: "Viernes" },
    { value: "SABADO", label: "Sabado" },
    { value: "DOMINGO", label: "Domingo" },
];

const EMPTY_FORM = { dayOfWeek: "LUNES", hourFrom: "09:00", hourTo: "17:00" };

export default function AvailabilityPage() {
    const toast = useToast();
    const queryClient = useQueryClient();
    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);

    const availabilitiesQuery = useQuery({
        queryKey: ["doctor-availabilities", doctorId],
        queryFn: () => getAvailabilities({ doctorId }),
        enabled: Boolean(doctorId),
        retry: false,
        select: (availabilities) => availabilities.map(normalizeAvailability),
    });

    const availabilities = useMemo(
        () => [...(availabilitiesQuery.data ?? [])].sort((left, right) => {
            const dayOrder = DAYS.findIndex((day) => day.value === left.dayOfWeek) - DAYS.findIndex((day) => day.value === right.dayOfWeek);
            if (dayOrder !== 0) return dayOrder;
            return left.hourFrom.localeCompare(right.hourFrom);
        }),
        [availabilitiesQuery.data],
    );

    const invalidateAvailabilities = () => queryClient.invalidateQueries({ queryKey: ["doctor-availabilities", doctorId] });

    const createMutation = useMutation({
        mutationFn: (payload) => createAvailability({ doctorId, ...payload }),
        onSuccess: () => {
            invalidateAvailabilities();
            setForm(EMPTY_FORM);
            toast.success("Disponibilidad agregada.");
        },
        onError: (error) => toast.error(error.response?.data?.error || error.response?.data?.message || "No se pudo agregar la disponibilidad."),
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, payload }) => updateAvailability(id, payload),
        onSuccess: () => {
            invalidateAvailabilities();
            setEditingId(null);
            setForm(EMPTY_FORM);
            toast.success("Disponibilidad actualizada.");
        },
        onError: (error) => toast.error(error.response?.data?.error || error.response?.data?.message || "No se pudo actualizar la disponibilidad."),
    });

    const deleteMutation = useMutation({
        mutationFn: deleteAvailability,
        onSuccess: (_data, deletedId) => {
            invalidateAvailabilities();
            if (editingId === deletedId) {
                setEditingId(null);
                setForm(EMPTY_FORM);
            }
            toast.success("Disponibilidad eliminada.");
        },
        onError: (error) => toast.error(error.response?.data?.error || error.response?.data?.message || "No se pudo eliminar la disponibilidad."),
    });

    const getDayLabel = (value) => DAYS.find((day) => day.value === value)?.label ?? value;

    const handleSubmit = () => {
        if (!doctorId) {
            toast.error("No se encontro un medico asociado al usuario actual.");
            return;
        }
        if (!form.hourFrom || !form.hourTo) {
            toast.error("Completa los horarios antes de guardar.");
            return;
        }
        if (form.hourFrom >= form.hourTo) {
            toast.error("La hora de inicio debe ser anterior a la hora de fin.");
            return;
        }

        if (editingId) {
            updateMutation.mutate({ id: editingId, payload: form });
            return;
        }

        createMutation.mutate(form);
    };

    const handleEdit = (avail) => {
        setEditingId(avail.id);
        setForm({
            dayOfWeek: avail.dayOfWeek,
            hourFrom: avail.hourFrom,
            hourTo: avail.hourTo,
        });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
    };

    const handleDelete = (id) => {
        deleteMutation.mutate(id);
    };

    const isLoading = currentDoctorQuery.isLoading || availabilitiesQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || availabilitiesQuery.error?.message;
    const isSaving = createMutation.isPending || updateMutation.isPending;
    const isDeleting = deleteMutation.isPending;

    return (
        <AppLayout title="Disponibilidad">
            <div className="space-y-6">
                <header>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Mi Disponibilidad
                    </h2>
                    <p className="text-slate-500 text-sm">
                        Defini tus dias y horarios de atencion medica
                    </p>
                </header>

                {isLoading && <p className="text-slate-500 text-sm">Cargando disponibilidad...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudo cargar la disponibilidad: {errorMessage}</p>}
                {!isLoading && !errorMessage && !doctorId && (
                    <p className="text-slate-500 text-sm">No se encontro un medico asociado al usuario actual.</p>
                )}

                {!isLoading && !errorMessage && doctorId && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScheduledList
                            availabilities={availabilities}
                            editingId={editingId}
                            getDayLabel={getDayLabel}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            isDeleting={isDeleting}
                        />

                        <AvailabilityForm
                            days={DAYS}
                            form={form}
                            setForm={setForm}
                            editingId={editingId}
                            onSubmit={handleSubmit}
                            onCancelEdit={handleCancelEdit}
                            isSaving={isSaving}
                        />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
