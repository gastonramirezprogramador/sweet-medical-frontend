"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppLayout } from "@/components/AppLayout";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/useToast";
import { Toolbar } from "./_components/Toolbar";
import { EmptyResults } from "./_components/EmptyResults";
import { AppointmentsList } from "./_components/AppointmentsList";
import { useCurrentPatient } from "@/hooks/useCurrentActor";
import { getPatientAppointments } from "@/services/appointmentService";
import { normalizePatientAppointment } from "@/utils/apiNormalizers";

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

export default function AppointmentsPage() {
  const [filterValue, setFilterValue] = useState("");
  const router = useRouter();
  const toast = useToast();
  const currentPatientQuery = useCurrentPatient();
  const patientId = currentPatientQuery.data?.patientId;

  const appointmentsQuery = useQuery({
    queryKey: ["patient-appointments", patientId],
    queryFn: () => getPatientAppointments(patientId),
    enabled: Boolean(patientId),
    retry: false,
    select: (appointments) => appointments.map(normalizePatientAppointment),
  });

  const handleRefresh = () => {
    if (!patientId) {
      toast.error("No se encontró un paciente asociado al usuario actual.");
      return;
    }

    appointmentsQuery.refetch().then(() => toast.success("Lista de turnos actualizada."));
  };

  const filteredAppointments = useMemo(() => {
    const search = filterValue.toLowerCase();
    return (appointmentsQuery.data ?? []).filter((apt) => (
      apt.doctorName.toLowerCase().includes(search) ||
      apt.service.toLowerCase().includes(search) ||
      apt.location.toLowerCase().includes(search)
    ));
  }, [appointmentsQuery.data, filterValue]);

  const isLoading = currentPatientQuery.isLoading || appointmentsQuery.isLoading;
  const errorMessage = currentPatientQuery.error?.message || appointmentsQuery.error?.message;

  return (
    <AppLayout title="Historial de Turnos">
      <div className="space-y-6">
        <Toolbar filterValue={filterValue} onFilterChange={setFilterValue} onRefresh={handleRefresh} />

        {isLoading && <p className="text-slate-500 text-sm">Cargando turnos...</p>}
        {errorMessage && <p className="text-danger text-sm">No se pudo cargar el historial: {errorMessage}</p>}
        {!isLoading && !errorMessage && !patientId && (
          <p className="text-slate-500 text-sm">No se encontró un paciente asociado al usuario actual.</p>
        )}

        <div className="grid grid-cols-1 gap-4">
          {!isLoading && !errorMessage && filteredAppointments.length === 0 ? (
            <EmptyResults />
          ) : (
            <AppointmentsList
              appointments={filteredAppointments}
              getStatusConfig={getStatusConfig}
              onViewDetails={(id) => router.push(`/appointments/${id}`)}
            />
          )}
        </div>
      </div>
    </AppLayout>
  );
}
