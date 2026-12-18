import api from "@/services/api";

export function getAvailabilities(params = {}) {
    return api.get("/availabilities", { params }).then(({ data }) => data);
}

export function createAvailability(payload) {
    return api.post("/availabilities", payload).then(({ data }) => data);
}

export function updateAvailability(availabilityId, payload) {
    return api.patch(`/availabilities/${availabilityId}`, payload).then(({ data }) => data);
}

export function deleteAvailability(availabilityId) {
    return api.delete(`/availabilities/${availabilityId}`).then(({ data }) => data);
}
