import api from "@/services/api";

export function getLocations() {
    return api.get("/locations").then(({ data }) => data);
}

export function getProcedures() {
    return api.get("/procedures").then(({ data }) => data);
}

export function getSpecialties() {
    return api.get("/specialties").then(({ data }) => data);
}

export function getProviders() {
    return api.get("/providers").then(({ data }) => data);
}

