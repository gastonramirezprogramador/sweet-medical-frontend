"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FaClipboardList, FaCalendarCheck } from "react-icons/fa";
import { DoctorStatsGrid } from "./DoctorStatsGrid";
import { NextConsultationCard } from "./NextConsultationCard";
import { DashboardListSection } from "./DashboardListSection";
import { DoctorConsultationRow } from "./DoctorConsultationRow";
import { QuickActions } from "./QuickActions";
import { useCurrentDoctor } from "@/hooks/useCurrentActor";
import { getAppointments } from "@/services/appointmentService";
import { normalizeDoctorAppointment } from "@/utils/apiNormalizers";

const FINISHED_STATUSES = new Set(["cancelled", "completed", "CANCELADO", "REALIZADO"]);

function isUpcoming(apt) {
    return new Date(apt.date) > new Date() && !FINISHED_STATUSES.has(apt.status);
}

export function DoctorHome() {
    const router = useRouter();
    const goToAgenda = () => router.push("/schedule");

    const currentDoctorQuery = useCurrentDoctor();
    const doctorId = currentDoctorQuery.data?.doctorId;

    const appointmentsQuery = useQuery({
        queryKey: ["doctor-appointments", doctorId],
        queryFn: () => getAppointments({ doctorId }),
        enabled: Boolean(doctorId),
        retry: false,
        select: (res) => (Array.isArray(res) ? res : res?.data ?? []).map(normalizeDoctorAppointment),
    });

    const appointments = useMemo(() => appointmentsQuery.data ?? [], [appointmentsQuery.data]);

    const upcoming = useMemo(
        () => appointments.filter(isUpcoming).sort((a, b) => new Date(a.date) - new Date(b.date)),
        [appointments],
    );

    return (
        <>
            <NextConsultationCard
                consultation={upcoming[0] ?? null}
                onViewAgenda={goToAgenda}
                onViewDetails={goToAgenda}
            />

            <DoctorStatsGrid appointments={appointments} />

            <DashboardListSection
                title="Próximas consultas"
                items={upcoming.slice(0, 5)}
                renderItem={(consultation) => <DoctorConsultationRow consultation={consultation} />}
                onViewAll={goToAgenda}
                emptyTitle="No hay consultas programadas"
                emptyDescription="Actualmente no tenés ningún turno reservado para las próximas horas."
            />

            <QuickActions
                actions={[
                    { label: "Ver mi agenda", icon: FaClipboardList, onClick: goToAgenda },
                    { label: "Disponibilidad", icon: FaCalendarCheck, onClick: () => router.push("/availability") },
                ]}
            />
        </>
    );
}
