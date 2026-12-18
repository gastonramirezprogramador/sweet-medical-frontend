"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/useToast";
import { Toolbar } from "./_components/Toolbar";
import { AppointmentsList } from "./_components/AppointmentsList";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import { getAppointments } from "@/services/appointmentService";
import { normalizeDoctorAppointment } from "@/utils/apiNormalizers";

function getStatusConfig(status) {
    const config = {
        CONFIRMADO: { color: "success", label: "Confirmado" },
    REALIZADO: { color: "default", label: "Realizado" },
    RESERVADO: { color: "primary", label: "Reservado" },
    DISPONIBLE: { color: "primary", label: "Disponible" },
    CANCELADO: { color: "danger", label: "Cancelado" },
    CONFIRMACION_PENDIENTE: { color: "warning", label: "Reprogramación pendiente" },
    REPROGRAMADO: { color: "warning", label: "Reprogramado" },
    confirmed: { color: "success", label: "Confirmado" },
    completed: { color: "default", label: "Realizado" },
    pending: { color: "warning", label: "Pendiente" },
    pending_confirmation: { color: "warning", label: "Reprogramación pendiente" },
    scheduled: { color: "primary", label: "Programado" },
    available: { color: "primary", label: "Disponible" },
    cancelled: { color: "danger", label: "Cancelado" },
    };
    return config[status] || { color: "default", label: status || "Sin estado" };
}

export default function SchedulePage() {
    const [filterValue, setFilterValue] = useState("");
    const router = useRouter();
    const toast = useToast();
    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;

    const appointmentsQuery = useQuery({
        queryKey: ["doctor-appointments", doctorId],
        queryFn: () => getAppointments({ doctorId }),
        enabled: Boolean(doctorId),
        retry: false,
        select: (appointments) => appointments.map(normalizeDoctorAppointment),
    });

    const handleRefresh = () => {
        if (!doctorId) {
            toast.error("No se encontró un médico asociado al usuario actual.");
            return;
        }

        appointmentsQuery.refetch().then(() => toast.success("Agenda actualizada."));
    };

    const filteredAppointments = useMemo(() => {
        const search = filterValue.toLowerCase();
        return (appointmentsQuery.data ?? []).filter((apt) => (
            apt.patientName?.toLowerCase().includes(search) ||
            apt.patientDni?.includes(search) ||
            apt.service?.toLowerCase().includes(search)
        ));
    }, [appointmentsQuery.data, filterValue]);

    const isLoading = currentDoctorQuery.isLoading || appointmentsQuery.isLoading;
    const errorMessage = currentDoctorQuery.error?.message || appointmentsQuery.error?.message;

    return (
        <AppLayout title="Agenda">
            <div className="space-y-6">
                <Toolbar filterValue={filterValue} onFilterChange={setFilterValue} onRefresh={handleRefresh} />

                {isLoading && <p className="text-slate-500 text-sm">Cargando agenda...</p>}
                {errorMessage && <p className="text-danger text-sm">No se pudo cargar la agenda: {errorMessage}</p>}
                {!isLoading && !errorMessage && !doctorId && (
                    <p className="text-slate-500 text-sm">No se encontró un médico asociado al usuario actual.</p>
                )}

                <div className="grid grid-cols-1 gap-4">
                    {!isLoading && !errorMessage && (
                        <AppointmentsList
                            appointments={filteredAppointments}
                            getStatusConfig={getStatusConfig}
                            onViewDetails={(id) => router.push(`/schedule/${id}`)}
                        />
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
