"use client";

import { useSelector } from "react-redux";
import { Card, CardContent } from "@heroui/react/card";
import { AppLayout } from "@/components/AppLayout";
import { ROLES } from "@/store/authSlice";
import { DoctorHome } from "./_components/DoctorHome";
import { PatientHome } from "./_components/PatientHome";
import { AdminHome } from "./_components/AdminHome";

const ROLE_SUBTITLE = {
    [ROLES.DOCTOR]: "Aqui tenes el resumen de tu actividad medica de hoy.",
    [ROLES.PATIENT]: "Aqui tenes el resumen de tu actividad como paciente de hoy.",
    [ROLES.ADMIN]: "Desde aqui podés gestionar médicos y pacientes del sistema.",
};

export default function Home() {
    const activeRole = useSelector((state) => state.auth.activeRole);
    const rolesResolved = useSelector((state) => state.auth.rolesResolved);

    return (
        <AppLayout title="Inicio">
            <div className="space-y-8">
                <header className="flex flex-col gap-1">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                        Bienvenido de nuevo
                    </h1>
                    <p className="text-slate-500 text-sm sm:text-base font-medium">
                        {activeRole
                            ? ROLE_SUBTITLE[activeRole]
                            : "Estamos validando que perfil tenes asociado para mostrarte la experiencia correcta."}
                    </p>
                </header>

                {!rolesResolved && (
                    <Card className="border border-slate-100 shadow-sm bg-white">
                        <CardContent className="py-12 text-center text-slate-500 text-sm">
                            Cargando permisos del usuario...
                        </CardContent>
                    </Card>
                )}

                {rolesResolved && !activeRole && (
                    <Card className="border border-amber-100 bg-amber-50/40 shadow-sm">
                        <CardContent className="py-12 text-center">
                            <h2 className="font-bold text-amber-800 mb-2">Perfil no asociado</h2>
                            <p className="text-sm text-amber-700">
                                Tu usuario no tiene un perfil de paciente o medico asociado. Contacta al equipo para completar el alta.
                            </p>
                        </CardContent>
                    </Card>
                )}

                {activeRole === ROLES.DOCTOR && <DoctorHome />}
                {activeRole === ROLES.PATIENT && <PatientHome />}
                {activeRole === ROLES.ADMIN && <AdminHome />}
            </div>
        </AppLayout>
    );
}
