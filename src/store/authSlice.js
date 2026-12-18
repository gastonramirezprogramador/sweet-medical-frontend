import { createSlice } from '@reduxjs/toolkit';

export const ROLES = Object.freeze({
    DOCTOR: 'DOCTOR',
    PATIENT: 'PATIENT',
    ADMIN: 'ADMIN',
});

const authSlice = createSlice({
    name: 'auth',
    initialState: { token: null, isAuthenticated: false, activeRole: null, roles: [], rolesResolved: false },
    reducers: {
        setToken: (state, action) => {
            state.token = action.payload;
            state.isAuthenticated = true;
            state.activeRole = null;
            state.roles = [];
            state.rolesResolved = false;
        },
        logout: (state) => {
            state.token = null;
            state.isAuthenticated = false;
            state.activeRole = null;
            state.roles = [];
            state.rolesResolved = false;
        },
        setRoles: (state, action) => {
            const payload = Array.isArray(action.payload)
                ? { roles: action.payload }
                : action.payload;
            const roles = payload.roles ?? [];
            const preferredRole = payload.activeRole;

            state.roles = roles;
            state.rolesResolved = true;

            if (preferredRole && roles.includes(preferredRole)) {
                state.activeRole = preferredRole;
                return;
            }

            if (!roles.includes(state.activeRole)) {
                state.activeRole = roles[0] ?? null;
            }
        },
        setActiveRole: (state, action) => {
            if (action.payload === null || state.roles.includes(action.payload)) {
                state.activeRole = action.payload;
            }
        }
    }
});

export const { setToken, logout, setRoles, setActiveRole } = authSlice.actions;
export default authSlice.reducer;
