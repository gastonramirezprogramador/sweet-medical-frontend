"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FaSearch, FaBell } from "react-icons/fa";
import { PatientStatsGrid } from "./PatientStatsGrid";
import { NextAppointmentCard } from "./NextAppointmentCard";
import { DashboardListSection } from "./DashboardListSection";
import { PatientAppointmentRow } from "./PatientAppointmentRow";
import { QuickActions } from "./QuickActions";
import { useCurrentPatient } from "@/hooks/useCurrentActor";
import { getPatientAppointments } from "@/services/appointmentService";
import { normalizePatientAppointment } from "@/utils/apiNormalizers";

const FINISHED_STATUSES = new Set(["cancelled", "completed", "CANCELADO", "REALIZADO"]);

function isUpcoming(apt) {
    return new Date(apt.date) > new Date() && !FINISHED_STATUSES.has(apt.status);
}

export function PatientHome() {
    const router = useRouter();
    const goToSearchTurnos = () => router.push("/appointments");
    const goToHistory = () => router.push("/appointments/history");

    const currentPatientQuery = useCurrentPatient();
    const patientId = currentPatientQuery.data?.patientId;

    const appointmentsQuery = useQuery({
        queryKey: ["patient-appointments", patientId],
        queryFn: () => getPatientAppointments(patientId),
        enabled: Boolean(patientId),
        retry: false,
        select: (res) => (Array.isArray(res) ? res : res?.data ?? []).map(normalizePatientAppointment),
    });

    const appointments = useMemo(() => appointmentsQuery.data ?? [], [appointmentsQuery.data]);

    const upcoming = useMemo(
        () => appointments.filter(isUpcoming).sort((a, b) => new Date(a.date) - new Date(b.date)),
        [appointments],
    );

    return (
        <>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <NextAppointmentCard
                    appointment={upcoming[0] ?? null}
                    className="lg:col-span-2"
                    onSearchTurnos={goToSearchTurnos}
                    onViewDetails={goToHistory}
                />

                <PatientStatsGrid className="grid-cols-2 lg:grid-cols-1" />
            </section>

            <DashboardListSection
                title="Próximos turnos"
                items={upcoming.slice(0, 5)}
                renderItem={(appointment) => <PatientAppointmentRow appointment={appointment} />}
                onViewAll={goToHistory}
                emptyTitle="No tenés turnos reservados"
                emptyDescription="Buscá un turno disponible y reservalo en pocos pasos."
            />

            <QuickActions
                actions={[
                    { label: "Buscar un turno", icon: FaSearch, onClick: goToSearchTurnos },
                    { label: "Ver notificaciones", icon: FaBell, onClick: () => router.push("/notifications") },
                ]}
            />
        </>
    );
}
