import api from "@/services/api";
import { ROLES } from "@/store/authSlice";

export function getCurrentUser() {
    return api.get("/users/me").then(({ data }) => data);
}

export function getPatientById(patientId) {
    return api.get(`/patients/${patientId}`).then(({ data }) => data);
}

export function getDoctorById(doctorId) {
    return api.get(`/doctors/${doctorId}`).then(({ data }) => data);
}

export function resolveCurrentProfile() {
    return getCurrentUser().then((user) =>
        Promise.all([
            user.patientId ? getPatientById(user.patientId) : null,
            user.doctorId ? getDoctorById(user.doctorId) : null,
        ]).then(([patient, doctor]) => ({ user, patient, doctor }))
    );
}

export function getProfileRoles(user = {}) {
    return (user.roles ?? [])
        .map((role) => {
            const name = typeof role === "string" ? role : role?.name ?? "";
            return name ? ROLES[name.toUpperCase()] : undefined;
        })
        .filter(Boolean);
}
