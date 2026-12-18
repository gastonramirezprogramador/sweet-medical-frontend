import authReducer, { setToken, logout, setActiveRole, setRoles, ROLES } from "@/store/authSlice";

describe("authSlice", () => {
    const initialState = {
        token: null,
        isAuthenticated: false,
        activeRole: null,
        roles: [],
        rolesResolved: false,
    };

    it("estado inicial no inventa roles de paciente o medico", () => {
        expect(authReducer(undefined, { type: "" })).toEqual(initialState);
    });

    it("setToken guarda el token y deja los roles pendientes de resolver", () => {
        const state = authReducer(undefined, setToken("abc123"));
        expect(state.token).toBe("abc123");
        expect(state.isAuthenticated).toBe(true);
        expect(state.rolesResolved).toBe(false);
    });

    it("setRoles guarda roles reales y selecciona el primero si no hay preferencia valida", () => {
        const state = authReducer(undefined, setRoles({ roles: [ROLES.PATIENT] }));
        expect(state.roles).toEqual([ROLES.PATIENT]);
        expect(state.activeRole).toBe(ROLES.PATIENT);
        expect(state.rolesResolved).toBe(true);
    });

    it("setRoles respeta la preferencia cuando el usuario tiene ambos perfiles", () => {
        const state = authReducer(undefined, setRoles({
            roles: [ROLES.PATIENT, ROLES.DOCTOR],
            activeRole: ROLES.DOCTOR,
        }));
        expect(state.activeRole).toBe(ROLES.DOCTOR);
    });

    it("setActiveRole ignora roles que el usuario no tiene", () => {
        const patient = authReducer(undefined, setRoles({ roles: [ROLES.PATIENT] }));
        const state = authReducer(patient, setActiveRole(ROLES.DOCTOR));
        expect(state.activeRole).toBe(ROLES.PATIENT);
    });

    it("logout limpia token y roles", () => {
        const loggedIn = authReducer(undefined, setToken("abc123"));
        const withRoles = authReducer(loggedIn, setRoles({ roles: [ROLES.DOCTOR] }));
        const state = authReducer(withRoles, logout());
        expect(state).toEqual(initialState);
    });
});
