import api from "@/services/api";

export function getAllUsers() {
    return api.get("/users").then(({ data }) => data);
}

export function createUser(userData) {
    return api.post("/users", userData).then(({ data }) => data);
}
