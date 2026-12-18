import api from "@/services/api";
import { toIsoDateTime } from "@/utils/apiNormalizers";

const unwrapData = ({ data }) => data?.data ?? data;

export function getPatientAppointments(patientId) {
    return api.get(`/patients/${patientId}/appointments`).then(({ data }) => data);
}

export function getAppointments(params = {}) {
    return api.get("/appointments", { params }).then(({ data }) => data);
}

export function getAppointmentById(appointmentId) {
    return api.get(`/appointments/${appointmentId}`).then(({ data }) => data);
}

export function reservePatientAppointment({ patientId, reservation }) {
    const payload = {
        doctorId: reservation.doctorId,
        patientId,
        availabilityId: reservation.availabilityId,
        locationId: reservation.locationId,
        startsAt: toIsoDateTime(reservation.startsAt),
    };

    // El turno se reserva por specialty o por procedure: solo uno de los dos ids va en el payload.
    if (reservation.specialtyId) {
        payload.specialtyId = reservation.specialtyId;
    } else {
        payload.procedureId = reservation.procedureId;
    }

    if (reservation.costs > 0) {
        payload.costs = reservation.costs;
    }

    return api
        .post(`/patients/${patientId}/appointments`, payload)
        .then(unwrapData);
}

export function cancelPatientAppointment({ patientId, appointmentId, reason }) {
    return api
        .patch(`/patients/${patientId}/appointments/${appointmentId}/cancel`, { reason })
        .then(unwrapData);
}

export function reschedulePatientAppointment({ patientId, appointmentId, newDate, newAvailabilityId, reason }) {
    return api
        .patch(`/patients/${patientId}/appointments/${appointmentId}/reschedule`, {
            newDate: toIsoDateTime(newDate),
            newAvailabilityId,
            reason,
        })
        .then(unwrapData);
}

export function cancelDoctorAppointment({ doctorId, appointmentId, reason }) {
    return api
        .patch(`/doctors/${doctorId}/appointments/${appointmentId}/cancel`, { reason })
        .then(unwrapData);
}

export function rescheduleDoctorAppointment({ doctorId, appointmentId, newDate, newAvailabilityId, reason }) {
    return api
        .post(`/doctors/${doctorId}/appointments/${appointmentId}/reschedule`, {
            newDate: toIsoDateTime(newDate),
            newAvailabilityId,
            reason,
        })
        .then(unwrapData);
}

export function completeDoctorAppointment({ doctorId, appointmentId }) {
    return api
        .patch(`/doctors/${doctorId}/appointments/${appointmentId}/complete`)
        .then(unwrapData);
}
