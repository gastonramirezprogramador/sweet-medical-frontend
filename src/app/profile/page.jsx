"use client";

import { useSelector } from "react-redux";
import { AppLayout } from "@/components/AppLayout";
import { ROLES } from "@/store/authSlice";
import { ProfileHeader } from "./_components/ProfileHeader";
import { DoctorProfileCard } from "./_components/DoctorProfileCard";
import { PatientProfileCard } from "./_components/PatientProfileCard";
import { useCurrentProfile } from "@/hooks/useCurrentActor";
import { normalizeProfile } from "@/utils/apiNormalizers";

export default function ProfilePage() {
    const activeRole = useSelector((state) => state.auth.activeRole);
    const rolesResolved = useSelector((state) => state.auth.rolesResolved);
    const profileQuery = useCurrentProfile();
    const profile = profileQuery.data ? normalizeProfile(profileQuery.data) : null;

    return (
        <AppLayout title="Mi Perfil">
            <div className="space-y-6">
                {profileQuery.isLoading && <p className="text-slate-500 text-sm">Cargando perfil...</p>}
                {profileQuery.error && <p className="text-danger text-sm">No se pudo cargar el perfil: {profileQuery.error.message}</p>}

                {profile && (
                    <>
                        <ProfileHeader name={profile.name} />

                        {profile.doctor && (
                            <DoctorProfileCard profile={profile.doctor} contact={profile.contact} />
                        )}

                        {profile.patient && (
                            <PatientProfileCard profile={profile.patient} contact={profile.contact} />
                        )}

                        {rolesResolved && !activeRole && (
                            <p className="text-slate-500 text-sm">
                                No se encontro un perfil medico o paciente asociado al usuario actual.
                            </p>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
