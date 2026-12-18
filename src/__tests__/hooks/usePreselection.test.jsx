import { act, waitFor } from "@testing-library/react";
import { usePreselection } from "@/hooks/usePreselection";
import { renderHookWithStore } from "../test-utils";
import { reservePatientAppointment } from "@/services/appointmentService";
import { useCurrentPatient } from "@/hooks/useCurrentActor";

jest.mock("@/services/appointmentService", () => ({
    reservePatientAppointment: jest.fn(),
}));

jest.mock("@/hooks/useCurrentActor", () => ({
    useCurrentPatient: jest.fn(),
}));

const makeSlot = (overrides = {}) => ({
    doctor: { id: "doc1", name: "Dr. Lopez", tuition: "12345" },
    doctorId: "doc1",
    availabilityId: "av1",
    startsAt: "2026-06-10T10:00:00.000Z",
    service: { id: "proc1", type: "procedure", name: "Cardiologia" },
    location: { id: "loc1", name: "Sede Central" },
    coverage: { patientCost: 1500 },
    ...overrides,
});

describe("usePreselection", () => {
    beforeEach(() => {
        jest.clearAllMocks();
        reservePatientAppointment.mockResolvedValue({ id: "appointment1" });
        useCurrentPatient.mockReturnValue({
            data: { patientId: "pat1" },
            isLoading: false,
        });
    });

    it("expone lista vacia y drawer cerrado en estado inicial", () => {
        const { result } = renderHookWithStore(() => usePreselection());

        expect(result.current.preselectedAppointments).toEqual([]);
        expect(result.current.isDrawerOpen).toBe(false);
    });

    it("handlePreselect agrega el turno formateado con payload de reserva", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot();

        act(() => result.current.handlePreselect(slot));

        const appointments = store.getState().preselection.preselectedAppointments;
        expect(appointments).toHaveLength(1);
        expect(appointments[0].professional).toBe("Dr. Lopez");
        expect(appointments[0].specialty).toBe("Cardiologia");
        expect(appointments[0].cost).toBe(1500);
        expect(appointments[0].reservation).toMatchObject({
            doctorId: "doc1",
            procedureId: "proc1",
            availabilityId: "av1",
            locationId: "loc1",
            startsAt: "2026-06-10T10:00:00.000Z",
            costs: 1500,
        });
    });

    it("handlePreselect arma la reserva con specialtyId (no procedureId) cuando el service es una specialty", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot({ service: { id: "spec1", type: "specialty", name: "Cardiologia" } });

        act(() => result.current.handlePreselect(slot));

        const appointments = store.getState().preselection.preselectedAppointments;
        expect(appointments[0].reservation).toMatchObject({
            doctorId: "doc1",
            specialtyId: "spec1",
            availabilityId: "av1",
            locationId: "loc1",
        });
        expect(appointments[0].reservation.procedureId).toBeUndefined();
    });

    it("handlePreselect no agrega duplicados y lanza toast de warning", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot();

        act(() => result.current.handlePreselect(slot));
        act(() => result.current.handlePreselect(slot));

        expect(store.getState().preselection.preselectedAppointments).toHaveLength(1);
        const toasts = store.getState().toast.toasts;
        expect(toasts.some((t) => t.type === "warning")).toBe(true);
    });

    it("isSlotPreselected indica si el turno ya esta en la lista", () => {
        const { result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot();

        expect(result.current.isSlotPreselected(slot)).toBe(false);
        act(() => result.current.handlePreselect(slot));
        expect(result.current.isSlotPreselected(slot)).toBe(true);
    });

    it("isSlotPreselected diferencia turnos con misma hora y medico pero distinta disponibilidad", () => {
        const { result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot();
        const otherAvailability = makeSlot({ availabilityId: "av2" });

        act(() => result.current.handlePreselect(slot));

        expect(result.current.isSlotPreselected(slot)).toBe(true);
        expect(result.current.isSlotPreselected(otherAvailability)).toBe(false);
    });

    it("handlePreselect lanza toast de success al agregar un turno nuevo", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());

        act(() => result.current.handlePreselect(makeSlot()));

        const toasts = store.getState().toast.toasts;
        expect(toasts.some((t) => t.type === "success")).toBe(true);
    });

    it("handleRemove elimina el turno y lanza toast de success", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot();

        act(() => result.current.handlePreselect(slot));
        const id = store.getState().preselection.preselectedAppointments[0].id;
        act(() => result.current.handleRemove(id));

        expect(store.getState().preselection.preselectedAppointments).toHaveLength(0);
        const toasts = store.getState().toast.toasts;
        expect(toasts.some((t) => t.type === "success")).toBe(true);
    });

    it("openDrawer pone isDrawerOpen en true", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());

        act(() => result.current.openDrawer());

        expect(store.getState().preselection.isDrawerOpen).toBe(true);
    });

    it("closeDrawer pone isDrawerOpen en false", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());

        act(() => result.current.openDrawer());
        act(() => result.current.closeDrawer());

        expect(store.getState().preselection.isDrawerOpen).toBe(false);
    });

    it("handlePreselect usa slot.service = General cuando no hay service", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot({ service: null });

        act(() => result.current.handlePreselect(slot));

        const apt = store.getState().preselection.preselectedAppointments[0];
        expect(apt.specialty).toBe("General");
    });

    it("handleConfirm lanza toast de warning si la lista de preseleccion esta vacia", () => {
        const { store, result } = renderHookWithStore(() => usePreselection());

        act(() => result.current.handleConfirm());

        const toasts = store.getState().toast.toasts;
        expect(toasts.some((t) => t.type === "warning" && t.message.includes("No tenes turnos"))).toBe(true);
        expect(reservePatientAppointment).not.toHaveBeenCalled();
    });

    it("handleConfirm reserva contra backend, limpia la lista y cierra el drawer", async () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot();

        act(() => result.current.handlePreselect(slot));
        act(() => result.current.openDrawer());

        expect(store.getState().preselection.preselectedAppointments).toHaveLength(1);
        expect(store.getState().preselection.isDrawerOpen).toBe(true);

        act(() => result.current.handleConfirm());

        await waitFor(() => {
            expect(reservePatientAppointment).toHaveBeenCalledWith({
                patientId: "pat1",
                reservation: expect.objectContaining({
                    doctorId: "doc1",
                    procedureId: "proc1",
                    availabilityId: "av1",
                    locationId: "loc1",
                }),
            });
        });

        await waitFor(() => expect(store.getState().preselection.preselectedAppointments).toHaveLength(0));
        expect(store.getState().preselection.isDrawerOpen).toBe(false);
        expect(store.getState().toast.toasts.some((t) => t.type === "success" && t.message.includes("reservados"))).toBe(true);
    });

    it("handleConfirm saca del carrito solo los turnos que se reservaron con exito cuando otro falla", async () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const okSlot = makeSlot();
        const failingSlot = makeSlot({ availabilityId: "av2", doctorId: "doc2", doctor: { id: "doc2", name: "Dr. Gomez", tuition: "999" } });

        reservePatientAppointment.mockImplementation(({ reservation }) => (
            reservation.doctorId === "doc2"
                ? Promise.reject({ response: { data: { error: "Turno no disponible" } } })
                : Promise.resolve({ id: "appointment1" })
        ));

        act(() => result.current.handlePreselect(okSlot));
        act(() => result.current.handlePreselect(failingSlot));
        act(() => result.current.openDrawer());
        expect(store.getState().preselection.preselectedAppointments).toHaveLength(2);

        act(() => result.current.handleConfirm());

        await waitFor(() => {
            const remaining = store.getState().preselection.preselectedAppointments;
            expect(remaining).toHaveLength(1);
            expect(remaining[0].reservation.doctorId).toBe("doc2");
        });

        // el drawer se mantiene abierto para que el usuario vea lo que quedo pendiente
        expect(store.getState().preselection.isDrawerOpen).toBe(true);
        expect(store.getState().toast.toasts.some((t) => t.type === "warning" && t.message.includes("quedaron en tu carrito"))).toBe(true);
    });

    it("handleConfirm reserva un turno de specialty mandando specialtyId y sin procedureId", async () => {
        const { store, result } = renderHookWithStore(() => usePreselection());
        const slot = makeSlot({ service: { id: "spec1", type: "specialty", name: "Cardiologia" } });

        act(() => result.current.handlePreselect(slot));
        act(() => result.current.handleConfirm());

        await waitFor(() => {
            expect(reservePatientAppointment).toHaveBeenCalledWith({
                patientId: "pat1",
                reservation: expect.objectContaining({
                    doctorId: "doc1",
                    specialtyId: "spec1",
                    availabilityId: "av1",
                    locationId: "loc1",
                }),
            });
        });

        const [[call]] = reservePatientAppointment.mock.calls;
        expect(call.reservation.procedureId).toBeUndefined();
    });

    it("handleConfirm informa error si no hay paciente asociado", () => {
        useCurrentPatient.mockReturnValue({ data: { patientId: null }, isLoading: false });
        const { store, result } = renderHookWithStore(() => usePreselection());

        act(() => result.current.handlePreselect(makeSlot()));
        act(() => result.current.handleConfirm());

        expect(reservePatientAppointment).not.toHaveBeenCalled();
        expect(store.getState().toast.toasts.some((t) => t.type === "error" && t.message.includes("paciente"))).toBe(true);
    });
});
