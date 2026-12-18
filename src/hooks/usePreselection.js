"use client";

import { useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { addAppointment, deleteAppointment, setDrawerOpen } from "@/store/preselectionSlice";
import { addToast } from "@/store/toastSlice";
import { formatSlotDateParts } from "@/utils/dateFormatter";
import { reservePatientAppointment } from "@/services/appointmentService";
import { useCurrentPatient } from "@/hooks/useCurrentActor";

function buildReservation(slot) {
    const serviceId = slot.service?.id ?? slot.procedureId ?? slot.procedure?.id;
    // El turno puede reservarse por specialty o por procedure: el backend guarda
    // un snapshot polimorfico (service) y espera el id bajo el campo que corresponda
    // al tipo, no siempre procedureId.
    const isSpecialty = slot.service?.type === "specialty";

    return {
        doctorId: slot.doctorId ?? slot.doctor?.id,
        procedureId: isSpecialty ? undefined : serviceId,
        specialtyId: isSpecialty ? serviceId : undefined,
        availabilityId: slot.availabilityId ?? slot.availability?.id,
        locationId: slot.locationId ?? slot.location?.id,
        startsAt: slot.startsAt,
        costs: slot.coverage?.patientCost ?? 0,
    };
}

function isReservable(reservation) {
    return Boolean(
        reservation.doctorId &&
        (reservation.procedureId || reservation.specialtyId) &&
        reservation.availabilityId &&
        reservation.locationId &&
        reservation.startsAt
    );
}

function getSlotPreselectionId(slot) {
    const doctorId = slot.doctorId || slot.doctor?.id || slot.doctor?.tuition;
    const availabilityId = slot.availabilityId || slot.locationId || slot.location?.id || "sin-disponibilidad";
    return `${doctorId}-${availabilityId}-${slot.startsAt}`;
}

export function usePreselection() {
    const dispatch = useDispatch();
    const queryClient = useQueryClient();
    const currentPatientQuery = useCurrentPatient();
    const patientId = currentPatientQuery.data?.patientId;

    const preselectedAppointments = useSelector((state) => state.preselection.preselectedAppointments);
    const isDrawerOpen = useSelector((state) => state.preselection.isDrawerOpen);

    const triggerToast = useCallback((type, message) => {
        dispatch(addToast({
            id: Date.now(),
            type,
            message
        }));
    }, [dispatch]);

    const handlePreselect = useCallback((slot) => {
        const slotId = getSlotPreselectionId(slot);

        // validacion de duplicados
        if (preselectedAppointments.some(t => t.id === slotId)) {
            triggerToast("warning", "Este turno ya lo tenes preseleccionado.");
            return;
        }

        const dateInfo = formatSlotDateParts(slot.startsAt);
        const reservation = buildReservation(slot);

        const formattedAppointment = {
            id: slotId,
            professional: slot.doctor?.name || "Profesional",
            specialty: slot.service?.name || "General",
            date: dateInfo.dateLabel,
            time: dateInfo.timeLabel,
            location: slot.location?.name || "Sede no especificada",
            cost: slot.coverage?.patientCost ?? 0,
            reservation,
        };

        dispatch(addAppointment(formattedAppointment));
        triggerToast("success", "Turno agregado a tus preselecciones.");
    }, [dispatch, preselectedAppointments, triggerToast]);

    const isSlotPreselected = useCallback((slot) => {
        const slotId = getSlotPreselectionId(slot);
        return preselectedAppointments.some((appointment) => appointment.id === slotId);
    }, [preselectedAppointments]);

    const handleRemove = useCallback((id) => {
        dispatch(deleteAppointment(id));
        triggerToast("success", "Turno removido de tus preselecciones.");
    }, [dispatch, triggerToast]);

    const openDrawer = useCallback(() => dispatch(setDrawerOpen(true)), [dispatch]);
    const closeDrawer = useCallback(() => dispatch(setDrawerOpen(false)), [dispatch]);

    const reserveMutation = useMutation({
        // allSettled: una reserva puede fallar sin afectar a las demas, asi que no
        // podemos cortar todo al primer rechazo (Promise.all) ni tratarlo todo o nada.
        mutationFn: (appointments) => Promise.allSettled(
            appointments.map((appointment) => reservePatientAppointment({
                patientId,
                reservation: appointment.reservation,
            }))
        ).then((results) => appointments.map((appointment, index) => ({ appointment, result: results[index] }))),
        onSuccess: (settled) => {
            const succeeded = settled.filter(({ result }) => result.status === "fulfilled");
            const failed = settled.filter(({ result }) => result.status === "rejected");

            succeeded.forEach(({ appointment }) => dispatch(deleteAppointment(appointment.id)));

            if (succeeded.length > 0) {
                queryClient.invalidateQueries({ queryKey: ["patient-appointments", patientId] });
            }

            if (failed.length === 0) {
                dispatch(setDrawerOpen(false));
                triggerToast("success", "Turnos reservados correctamente.");
            } else if (succeeded.length === 0) {
                triggerToast("error", "No se pudieron reservar los turnos preseleccionados.");
            } else {
                triggerToast("warning", `Se reservaron ${succeeded.length} turno(s). ${failed.length} no se pudieron reservar y quedaron en tu carrito.`);
            }
        },
        onError: (error) => {
            triggerToast("error", error.response?.data?.error || error.response?.data?.message || "No se pudieron reservar los turnos preseleccionados.");
        },
    });

    const handleConfirm = useCallback(() => {
        if (preselectedAppointments.length === 0) {
            triggerToast("warning", "No tenes turnos preseleccionados para confirmar.");
            return;
        }

        if (currentPatientQuery.isLoading) {
            triggerToast("warning", "Todavia estamos validando tu perfil de paciente.");
            return;
        }

        if (!patientId) {
            triggerToast("error", "Necesitas un usuario paciente asociado para reservar turnos.");
            return;
        }

        const nonReservable = preselectedAppointments.find((appointment) => !isReservable(appointment.reservation ?? {}));
        if (nonReservable) {
            triggerToast("error", "Ese turno no tiene todos los datos requeridos por el backend para reservarse.");
            return;
        }

        reserveMutation.mutate(preselectedAppointments);
    }, [currentPatientQuery.isLoading, patientId, preselectedAppointments, reserveMutation, triggerToast]);

    return {
        preselectedAppointments,
        isDrawerOpen,
        handlePreselect,
        isSlotPreselected,
        handleRemove,
        openDrawer,
        closeDrawer,
        handleConfirm,
        isConfirming: reserveMutation.isPending,
    };
}
