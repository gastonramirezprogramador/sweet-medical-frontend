"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { FaUserMd, FaUserInjured, FaUsers, FaUserPlus } from "react-icons/fa";
import { StatCard } from "./StatCard";
import { QuickActions } from "./QuickActions";
import { getAllUsers } from "@/services/userService";
import { getAllDoctors } from "@/services/doctorService";
import api from "@/services/api";

export function AdminHome() {
    const router = useRouter();

    const usersQuery = useQuery({
        queryKey: ["admin-users"],
        queryFn: getAllUsers,
    });

    const doctorsQuery = useQuery({
        queryKey: ["admin-doctors"],
        queryFn: getAllDoctors,
    });

    const patientsQuery = useQuery({
        queryKey: ["pacientes"],
        queryFn: () => api.get("/patients").then(({ data }) => data),
    });

    const userCount = usersQuery.data?.length ?? "—";
    const doctorCount = doctorsQuery.data?.length ?? "—";
    const patientCount = patientsQuery.data?.length ?? "—";

    return (
        <>
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StatCard
                    label="Médicos"
                    value={doctorCount}
                    icon={<FaUserMd size={16} aria-hidden="true" />}
                    iconWrapperClassName="bg-blue-50 text-blue-600"
                    hint="habilitados"
                    hintClassName="text-slate-400"
                />
                <StatCard
                    label="Pacientes"
                    value={patientCount}
                    icon={<FaUserInjured size={16} aria-hidden="true" />}
                    iconWrapperClassName="bg-emerald-50 text-emerald-600"
                    hint="registrados"
                    hintClassName="text-slate-400"
                />
            </section>

            <QuickActions
                actions={[
                    { label: "Ver médicos", icon: FaUserMd, onClick: () => router.push("/doctors") },
                    { label: "Ver pacientes", icon: FaUserInjured, onClick: () => router.push("/patients") },
                ]}
            />
        </>
    );
}
