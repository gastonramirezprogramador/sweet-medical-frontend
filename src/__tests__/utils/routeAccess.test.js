import { getRequiredRoles } from "@/config/routeAccess";
import { ROLES } from "@/store/authSlice";

describe("getRequiredRoles", () => {
    it("restringe /patients a médicos y admins", () => {
        expect(getRequiredRoles("/patients")).toEqual([ROLES.DOCTOR, ROLES.ADMIN]);
    });

    it("restringe /schedule y sus subrutas a médicos", () => {
        expect(getRequiredRoles("/schedule")).toEqual([ROLES.DOCTOR]);
        expect(getRequiredRoles("/schedule/1")).toEqual([ROLES.DOCTOR]);
    });

    it("restringe /appointments y sus subrutas a pacientes", () => {
        expect(getRequiredRoles("/appointments")).toEqual([ROLES.PATIENT]);
        expect(getRequiredRoles("/appointments/history")).toEqual([ROLES.PATIENT]);
        expect(getRequiredRoles("/appointments/1")).toEqual([ROLES.PATIENT]);
    });

    it("restringe /doctors a admins", () => {
        expect(getRequiredRoles("/doctors")).toEqual([ROLES.ADMIN]);
    });

    it("no restringe páginas compartidas", () => {
        expect(getRequiredRoles("/home")).toBeNull();
        expect(getRequiredRoles("/notifications")).toBeNull();
    });
});
