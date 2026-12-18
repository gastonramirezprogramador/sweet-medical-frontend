import { ROLES } from "@/store/authSlice";

const ROUTE_ROLES = [
    { prefix: "/patients", roles: [ROLES.DOCTOR, ROLES.ADMIN] },
    { prefix: "/schedule", roles: [ROLES.DOCTOR] },
    { prefix: "/services", roles: [ROLES.DOCTOR] },
    { prefix: "/availability", roles: [ROLES.DOCTOR] },
    { prefix: "/appointments", roles: [ROLES.PATIENT] },
    { prefix: "/doctors", roles: [ROLES.ADMIN] }
];

/**
 * @returns {string[] | null} roles allowed for this path, or null if the page is shared/unrestricted.
 */
export function getRequiredRoles(pathname) {
    const match = ROUTE_ROLES.find((entry) => pathname.startsWith(entry.prefix));
    return match?.roles ?? null;
}
