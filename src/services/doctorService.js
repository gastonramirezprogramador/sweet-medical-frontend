import api from "@/services/api";

export function getAllDoctors() {
    return api.get("/doctors").then(({ data }) => data);
}

export function createDoctor(doctorData) {
    return api.post("/doctors", doctorData).then(({ data }) => data);
}

export function getDoctorServices(doctorId) {
    return api.get(`/doctors/${doctorId}/services`).then(({ data }) => data);
}

export function addDoctorSpecialty({ doctorId, specialtyId }) {
    return api.post(`/doctors/${doctorId}/specialties`, { specialtyId }).then(({ data }) => data);
}

export function removeDoctorSpecialty({ doctorId, specialtyId }) {
    return api.delete(`/doctors/${doctorId}/specialties/${specialtyId}`).then(({ data }) => data);
}

export function addDoctorProcedure({ doctorId, procedureId }) {
    return api.post(`/doctors/${doctorId}/procedures`, { procedureId }).then(({ data }) => data);
}

export function removeDoctorProcedure({ doctorId, procedureId }) {
    return api.delete(`/doctors/${doctorId}/procedures/${procedureId}`).then(({ data }) => data);
}

export function addDoctorLocation({ doctorId, locationId }) {
    return api.post(`/doctors/${doctorId}/locations`, { locationId }).then(({ data }) => data);
}

export function removeDoctorLocation({ doctorId, locationId }) {
    return api.delete(`/doctors/${doctorId}/locations/${locationId}`).then(({ data }) => data);
}

