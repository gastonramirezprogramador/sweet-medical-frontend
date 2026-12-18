import { act, renderHook } from "@testing-library/react";
import { useAppointmentSearch } from "@/hooks/useAppointmentSearch";
import {
    getSpecialties,
    getProcedures,
    getLocations,
    getDoctors,
    searchSlots,
} from "@/services/slotService";

// Mock del servicio de slots
jest.mock("@/services/slotService", () => ({
    getSpecialties: jest.fn(),
    getProcedures: jest.fn(),
    getLocations: jest.fn(),
    getDoctors: jest.fn(),
    searchSlots: jest.fn(),
}));

jest.mock("@/hooks/useCurrentActor", () => ({
    useCurrentPatient: jest.fn(() => ({
        data: { patient: { id: "pat1" } },
        isLoading: false,
    })),
}));

describe("useAppointmentSearch", () => {
    const mockSpecialties = [{ id: "s1", name: "CardiologÃ­a" }];
    const mockProcedures = [{ id: "p1", name: "Electrocardiograma" }];
    const mockLocations = [{ id: "l1", name: "Sede Central" }];
    const mockDoctors = [{ id: "d1", name: "Dr. LÃ³pez" }];

    beforeEach(() => {
        jest.clearAllMocks();
        jest.useFakeTimers();

        // ConfiguraciÃ³n de resolves para promesas de catÃ¡logos
        getSpecialties.mockResolvedValue(mockSpecialties);
        getProcedures.mockResolvedValue(mockProcedures);
        getLocations.mockResolvedValue(mockLocations);
        getDoctors.mockResolvedValue(mockDoctors);
    });

    afterEach(() => {
        jest.useRealTimers();
    });
    it("carga catalogos reales sin sembrar pacientes de prueba en localStorage", async () => {
        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        await act(async () => {
            jest.runAllTimers();
        });

        expect(getSpecialties).toHaveBeenCalled();
        expect(getProcedures).toHaveBeenCalled();
        expect(getLocations).toHaveBeenCalled();
        expect(getDoctors).toHaveBeenCalled();

        expect(resultHook.current.catalogs).toEqual({
            specialties: mockSpecialties,
            procedures: mockProcedures,
            locations: mockLocations,
            doctors: mockDoctors,
        });
    });

    it("si no se especifica specialtyId ni procedureId, no busca slots y se mantiene en idle", async () => {
        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        await act(async () => {
            jest.advanceTimersByTime(100);
        });

        expect(searchSlots).not.toHaveBeenCalled();
        expect(resultHook.current.status).toBe("idle");
        expect(resultHook.current.slots).toEqual([]);
    });

    it("busca slots exitosamente al definir especialidad y esperar el debounce", async () => {
        const mockSlotsResponse = {
            data: [{ id: "slot1", startsAt: "2026-06-10T10:00:00Z" }],
            pagination: { total: 1, page: 1 },
        };
        searchSlots.mockResolvedValueOnce(mockSlotsResponse);

        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        // Actualizamos especialidad
        await act(async () => {
            resultHook.current.updateFilter("specialtyId", "s1");
        });

        // Corremos el temporizador del debounce
        await act(async () => {
            jest.advanceTimersByTime(60);
        });

        expect(searchSlots).toHaveBeenCalledWith(
            expect.objectContaining({
                specialtyId: "s1",
                page: 1,
            })
        );

        expect(resultHook.current.status).toBe("success");
        expect(resultHook.current.slots).toEqual(mockSlotsResponse.data);
        expect(resultHook.current.pagination).toEqual(mockSlotsResponse.pagination);
    });

    it("maneja errores al buscar turnos", async () => {
        const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        searchSlots.mockRejectedValueOnce(new Error("Fallo de conexiÃ³n"));

        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        await act(async () => {
            resultHook.current.updateFilter("specialtyId", "s1");
        });

        await act(async () => {
            jest.advanceTimersByTime(60);
        });

        expect(resultHook.current.status).toBe("error");
        expect(resultHook.current.errorMessage).toBe("Fallo de conexiÃ³n");
        consoleSpy.mockRestore();
    });

    it("permite actualizar filtros y restablece pÃ¡gina a 1", async () => {
        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        await act(async () => {
            resultHook.current.handlePageChange(3);
        });
        expect(resultHook.current.filters.page).toBe(3);

        await act(async () => {
            resultHook.current.updateFilter("locationId", "l1");
        });
        expect(resultHook.current.filters.locationId).toBe("l1");
        expect(resultHook.current.filters.page).toBe(1); // Reseteado
    });

    it("permite restablecer todos los filtros a sus valores por defecto", async () => {
        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        await act(async () => {
            resultHook.current.updateFilter("specialtyId", "s1");
            resultHook.current.handlePageChange(2);
        });

        expect(resultHook.current.filters.specialtyId).toBe("s1");
        expect(resultHook.current.filters.page).toBe(2);

        await act(async () => {
            resultHook.current.resetFilters();
        });

        expect(resultHook.current.filters.specialtyId).toBe("");
        expect(resultHook.current.filters.page).toBe(1);
    });

    it("permite cambiar ordenamiento restableciendo pÃ¡gina", async () => {
        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        await act(async () => {
            resultHook.current.handlePageChange(5);
            resultHook.current.handleSortChange("date_desc");
        });

        expect(resultHook.current.filters.sort).toBe("date_desc");
        expect(resultHook.current.filters.page).toBe(1);
    });

    it("handlePreselect despacha eventos globales preselect-slot y show-toast", async () => {
        const dispatchEventSpy = jest.spyOn(window, "dispatchEvent");
        
        let resultHook;
        await act(async () => {
            const { result } = renderHook(() => useAppointmentSearch());
            resultHook = result;
        });

        const dummySlot = { id: "slot-99" };
        await act(async () => {
            resultHook.current.handlePreselect(dummySlot);
        });

        expect(dispatchEventSpy).toHaveBeenCalledTimes(2);
        
        // Primer evento: preselect-slot
        const event1 = dispatchEventSpy.mock.calls[0][0];
        expect(event1.type).toBe("preselect-slot");
        expect(event1.detail).toEqual(dummySlot);

        // Segundo evento: show-toast
        const event2 = dispatchEventSpy.mock.calls[1][0];
        expect(event2.type).toBe("show-toast");
        expect(event2.detail).toEqual({
            type: "success",
            message: "Turno preseleccionado exitosamente",
        });

        dispatchEventSpy.mockRestore();
    });
});
