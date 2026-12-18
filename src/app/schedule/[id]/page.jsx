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
import { CompleteSection } from "./_components/CompleteSection";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import {
    cancelDoctorAppointment,
    completeDoctorAppointment,
    getAppointmentById,
    rescheduleDoctorAppointment,
} from "@/services/appointmentService";
import { normalizeDoctorAppointment } from "@/utils/apiNormalizers";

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

export default function ScheduleDetailPage() {
    const router = useRouter();
    const params = useParams();
    const appointmentId = params?.id;
    const toast = useToast();
    const queryClient = useQueryClient();
    const [cancelReason, setCancelReason] = useState("");
    const [newDate, setNewDate] = useState("");
    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;

    const appointmentQuery = useQuery({
        queryKey: ["appointment", appointmentId],
        queryFn: () => getAppointmentById(appointmentId),
        enabled: Boolean(appointmentId),
        retry: false,
        select: normalizeDoctorAppointment,
    });

    const appointment = appointmentQuery.data;

    const invalidateAppointments = () => {
        queryClient.invalidateQueries({ queryKey: ["appointment", appointmentId] });
        queryClient.invalidateQueries({ queryKey: ["doctor-appointments", doctorId] });
    };

    const cancelMutation = useMutation({
        mutationFn: () => cancelDoctorAppointment({ doctorId, appointmentId, reason: cancelReason }),
        onSuccess: () => {
            invalidateAppointments();
            setCancelReason("");
            toast.success("Turno cancelado correctamente.");
            router.back();
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo cancelar el turno."),
    });

    const rescheduleMutation = useMutation({
        mutationFn: () => rescheduleDoctorAppointment({
            doctorId,
            appointmentId,
            newDate,
            newAvailabilityId: appointment?.availabilityId,
            reason: "Propuesta de nuevo horario del médico",
        }),
        onSuccess: () => {
            invalidateAppointments();
            setNewDate("");
            toast.success("Propuesta de nuevo horario enviada al paciente.");
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo proponer el nuevo horario."),
    });

    const completeMutation = useMutation({
        mutationFn: () => completeDoctorAppointment({ doctorId, appointmentId }),
        onSuccess: () => {
            invalidateAppointments();
            toast.success("Turno marcado como realizado.");
            router.back();
        },
        onError: (error) => toast.error(error.response?.data?.error || "No se pudo completar el turno."),
    });

    const { full, time } = appointment?.date
        ? formatFullDateDeterministic(appointment.date)
        : { full: "", time: "" };

    const statusConfig = STATUS_CONFIG[appointment?.status] ?? { color: "default", label: appointment?.status || "Sin estado" };

    const handleCancel = () => {
        if (!doctorId) {
            toast.error("No se encontró un médico asociado al usuario actual.");
            return;
        }
        if (!cancelReason.trim()) {
            toast.error("Ingresá un motivo de cancelación.");
            return;
        }
        cancelMutation.mutate();
    };

    const handleReschedule = () => {
        if (!doctorId) {
            toast.error("No se encontró un médico asociado al usuario actual.");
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

    const handleComplete = () => {
        if (!doctorId) {
            toast.error("No se encontró un médico asociado al usuario actual.");
            return;
        }
        completeMutation.mutate();
    };

    const isLoading = currentDoctorQuery.isLoading || appointmentQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || appointmentQuery.error?.message;
    const isFinished = ["cancelled", "completed", "CANCELADO", "REALIZADO"].includes(appointment?.status);

    return (
        <AppLayout title="Detalle del Turno">
            <div className="space-y-6">
                <Button variant="light" onClick={() => router.back()} className="mb-2">
                    <FaArrowLeft aria-hidden="true" />
                    Volver a la agenda
                </Button>

                {isLoading && <p className="text-slate-500 text-sm">Cargando turno...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudo cargar el turno: {errorMessage}</p>}

                {!isLoading && !errorMessage && appointment && (
                    <>
                        <SummaryCard appointment={appointment} full={full} time={time} statusConfig={statusConfig} />

                        {!isFinished && (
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

                                <CompleteSection onComplete={handleComplete} isCompleting={completeMutation.isPending} />
                            </>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
