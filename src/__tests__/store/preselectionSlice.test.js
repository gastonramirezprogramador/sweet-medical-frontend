import preselectionReducer, {
    hydratePreselection,
    addAppointment,
    deleteAppointment,
    setDrawerOpen,
} from "@/store/preselectionSlice";

const appointment = {
    id: "1",
    professional: "Dr. Smith",
    specialty: "Cardiología",
    date: "01/01/2026",
    time: "10:00 hs",
    location: "Sede Central",
    cost: 1500,
};

describe("preselectionSlice", () => {
    it("estado inicial tiene lista vacía y drawer cerrado", () => {
        const state = preselectionReducer(undefined, { type: "" });
        expect(state.preselectedAppointments).toEqual([]);
        expect(state.isDrawerOpen).toBe(false);
    });

    it("hydratePreselection reemplaza la lista de turnos", () => {
        const state = preselectionReducer(undefined, hydratePreselection([appointment]));
        expect(state.preselectedAppointments).toHaveLength(1);
        expect(state.preselectedAppointments[0].id).toBe("1");
    });

    it("hydratePreselection con lista vacía limpia los turnos", () => {
        let state = preselectionReducer(undefined, addAppointment(appointment));
        state = preselectionReducer(state, hydratePreselection([]));
        expect(state.preselectedAppointments).toHaveLength(0);
    });

    it("addAppointment agrega un turno nuevo", () => {
        const state = preselectionReducer(undefined, addAppointment(appointment));
        expect(state.preselectedAppointments).toHaveLength(1);
        expect(state.preselectedAppointments[0]).toEqual(appointment);
    });

    it("addAppointment ignora duplicados por id", () => {
        let state = preselectionReducer(undefined, addAppointment(appointment));
        state = preselectionReducer(state, addAppointment(appointment));
        expect(state.preselectedAppointments).toHaveLength(1);
    });

    it("addAppointment permite múltiples turnos con distintos ids", () => {
        const other = { ...appointment, id: "2" };
        let state = preselectionReducer(undefined, addAppointment(appointment));
        state = preselectionReducer(state, addAppointment(other));
        expect(state.preselectedAppointments).toHaveLength(2);
    });

    it("deleteAppointment elimina el turno por id", () => {
        let state = preselectionReducer(undefined, addAppointment(appointment));
        state = preselectionReducer(state, deleteAppointment("1"));
        expect(state.preselectedAppointments).toHaveLength(0);
    });

    it("deleteAppointment con id inexistente no cambia el estado", () => {
        let state = preselectionReducer(undefined, addAppointment(appointment));
        state = preselectionReducer(state, deleteAppointment("999"));
        expect(state.preselectedAppointments).toHaveLength(1);
    });

    it("setDrawerOpen(true) abre el drawer", () => {
        const state = preselectionReducer(undefined, setDrawerOpen(true));
        expect(state.isDrawerOpen).toBe(true);
    });

    it("setDrawerOpen(false) cierra el drawer", () => {
        let state = preselectionReducer(undefined, setDrawerOpen(true));
        state = preselectionReducer(state, setDrawerOpen(false));
        expect(state.isDrawerOpen).toBe(false);
    });
});
