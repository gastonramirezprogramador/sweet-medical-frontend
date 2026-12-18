import api from "@/services/api";

export function createPatient(patientData) {
    return api.post("/patients", patientData).then(({ data }) => data);
}
