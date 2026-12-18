"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@heroui/react/button";
import { useParams, useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { useToast } from "@/hooks/useToast";
import { formatFullDateDeterministic } from "@/utils/dateFormatter";
import { SummaryCard } from "./_components/SummaryCard";
import { CancelSection } from "./_components/CancelSection";
import { RescheduleSection } from "./_components/RescheduleSection";
import { useCurrentPatient } from "@/hooks/useCurrentActor";
import {
    cancelPatientAppointment,
    getAppointmentById,
    reschedulePatientAppointment,
} from "@/services/appointmentService";
import { normalizePatientAppointment } from "@/utils/apiNormalizers";

const STATUS_CONFIG = {
    CONFIRMADO: { color: "success", label: "Confirmado" },
    REALIZADO: { color: "default", label: "Realizado" },
    RESERVADO: { color: "primary", label: "Reservado" },
    DISPONIBLE: { color: "primary", label: "Disponible" },
    CANCELADO: { color: "danger", label: "Cancelado" },
    CONFIRMACION_PENDIENTE: { color: "warning", label: "Reprogramación pendiente" },
    REPROGRAMADO: { color: "warning", label: "Reprogramado" },
    confirmed: { color: "success", label: "Confirmado" },
    scheduled: { color: "primary", label: "Programado" },
    available: { color: "primary", label: "Disponible" },
    pending: { color: "warning", label: "Pendiente" },
    pending_confirmation: { color: "warning", label: "Reprogramación pendiente" },
    cancelled: { color: "danger", label: "Cancelado" },
    completed: { color: "default", label: "Realizado" },
};

export default function AppointmentDetailPage() {
    const router = useRouter();
    const params = useParams();
    const appointmentId = params?.id;
    const toast = useToast();
    const queryClient = useQueryClient();
    const [cancelReason, setCancelReason] = useState("");
    const [newDate, setNewDate] = useState("");
    const currentPatientQuery = useCurrentPatient();
    const patientId = currentPatientQuery.data?.patientId;

    const appointmentQuery = useQuery({
        queryKey: ["appointment", appointmentId],
        queryFn: () => getAppointmentById(appointmentId),
        enabled: Boolean(appointmentId),
        retry: false,
        select: normalizePatientAppointment,
    });

    const appointment = appointmentQuery.data;

    const cancelMutation = useMutation({
        mutationFn: () => cancelPatientAppointment({ patientId, appointmentId, reason: cancelReason }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["appointment", appointmentId] });
            queryClient.invalidateQueries({ queryKey: ["patient-appointments", patientId] });
            setCancelReason("");
            toast.success("Turno cancelado correctamente.");
            router.back();
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo cancelar el turno."),
    });

    const rescheduleMutation = useMutation({
        mutationFn: () => reschedulePatientAppointment({
            patientId,
            appointmentId,
            newDate,
            newAvailabilityId: appointment?.availabilityId,
            reason: "Solicitud de cambio de fecha del paciente",
        }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["appointment", appointmentId] });
            queryClient.invalidateQueries({ queryKey: ["patient-appointments", patientId] });
            setNewDate("");
            toast.success("Solicitud de cambio de fecha enviada.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo solicitar el cambio de fecha."),
    });

    const { full, time } = appointment?.date
        ? formatFullDateDeterministic(appointment.date)
        : { full: "", time: "" };

    const statusConfig = STATUS_CONFIG[appointment?.status] ?? { color: "default", label: appointment?.status || "Sin estado" };

    const handleCancel = () => {
        if (!patientId) {
            toast.error("No se encontró un paciente asociado al usuario actual.");
            return;
        }
        if (!cancelReason.trim()) {
            toast.error("Ingresá un motivo de cancelación.");
            return;
        }
        cancelMutation.mutate();
    };

    const handleReschedule = () => {
        if (!patientId) {
            toast.error("No se encontró un paciente asociado al usuario actual.");
            return;
        }
        if (!newDate) {
            toast.error("Seleccioná una nueva fecha.");
            return;
        }
        if (!appointment?.availabilityId) {
            toast.error("El turno no tiene disponibilidad asociada para reprogramar.");
            return;
        }
        rescheduleMutation.mutate();
    };

    const isLoading = currentPatientQuery.isLoading || appointmentQuery.isLoading;
    const errorMessage = currentPatientQuery.error?.message || appointmentQuery.error?.message;

    return (
        <AppLayout title="Detalle del Turno">
            <div className="space-y-6">
                <Button variant="light" onClick={() => router.back()} className="mb-2">
                    <FaArrowLeft aria-hidden="true" />
                    Volver
                </Button>

                {isLoading && <p className="text-slate-500 text-sm">Cargando turno...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudo cargar el turno: {errorMessage}</p>}

                {!isLoading && !errorMessage && appointment && (
                    <>
                        <SummaryCard appointment={appointment} full={full} time={time} statusConfig={statusConfig} />

                        {appointment.status !== "cancelled" && appointment.status !== "CANCELADO" && (
                            <>
                                <CancelSection
                                    cancelReason={cancelReason}
                                    onChangeReason={setCancelReason}
                                    onCancel={handleCancel}
                                    isCancelling={cancelMutation.isPending}
                                />

                                <RescheduleSection
                                    newDate={newDate}
                                    onChangeDate={setNewDate}
                                    onReschedule={handleReschedule}
                                    isRescheduling={rescheduleMutation.isPending}
                                />
                            </>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
