"use client";

import { useMemo } from "react";
import { FaCalendarCheck, FaUserInjured, FaClock } from "react-icons/fa";
import { StatCard } from "./StatCard";
import { formatTimeDeterministic } from "@/utils/dateFormatter";

const PENDING_STATUSES = new Set([
    "pending", "pending_confirmation", "CONFIRMACION_PENDIENTE", "REPROGRAMADO",
]);

export function DoctorStatsGrid({ appointments = [] }) {
    const stats = useMemo(() => {
        const todayStr = new Date().toDateString();
        const now = new Date();

        const todayAppointments = appointments.filter(
            (a) => new Date(a.date).toDateString() === todayStr,
        );

        const nextToday = todayAppointments
            .filter((a) => new Date(a.date) > now)
            .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

        const pendingCount = appointments.filter((a) => PENDING_STATUSES.has(a.status)).length;

        const uniquePatients = new Set(
            appointments.map((a) => a.patientName).filter(Boolean),
        ).size;

        return { todayCount: todayAppointments.length, nextToday, pendingCount, uniquePatients };
    }, [appointments]);

    const todayHint = stats.nextToday
        ? `Próximo a las ${formatTimeDeterministic(stats.nextToday.date)} hs`
        : stats.todayCount > 0
          ? "Sin turnos restantes hoy"
          : "Sin turnos hoy";

    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <StatCard
                label="Pacientes activos"
                value={String(stats.uniquePatients)}
                icon={<FaUserInjured size={18} aria-hidden="true" />}
                iconWrapperClassName="bg-blue-50 text-blue-600"
            />

            <StatCard
                label="Turnos hoy"
                value={String(stats.todayCount)}
                icon={<FaCalendarCheck size={18} aria-hidden="true" />}
                iconWrapperClassName="bg-cyan-50 text-cyan-600"
                hint={todayHint}
                hintClassName="text-slate-400"
            />

            <StatCard
                label="Pendientes"
                value={String(stats.pendingCount)}
                valueClassName={stats.pendingCount > 0 ? "text-amber-600" : undefined}
                icon={<FaClock size={18} aria-hidden="true" />}
                iconWrapperClassName="bg-amber-50 text-amber-600"
                hint={stats.pendingCount > 0 ? "Requieren confirmación" : "Sin pendientes"}
                hintClassName={stats.pendingCount > 0 ? "text-amber-500" : "text-slate-400"}
            />
        </section>
    );
}
