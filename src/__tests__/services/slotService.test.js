import api from "@/services/api";
import {
    searchSlots,
    getSpecialties,
    getProcedures,
    getLocations,
    getDoctors,
    getPatients,
} from "@/services/slotService";

// Mock del cliente API de axios
jest.mock("@/services/api", () => ({
    get: jest.fn(),
}));

describe("slotService", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("searchSlots", () => {
        it("filtra parámetros nulos, indefinidos o vacíos", async () => {
            api.get.mockResolvedValueOnce({ data: { data: [], pagination: {} } });

            const filters = {
                specialtyId: "123",
                procedureId: "",
                locationId: null,
                doctorId: undefined,
                from: "2026-06-10",
                to: "2026-06-20",
            };

            await searchSlots(filters);

            expect(api.get).toHaveBeenCalledWith("/slots", {
                params: {
                    specialtyId: "123",
                    from: "2026-06-10T00:00:00.000Z",
                    to: "2026-06-20T23:59:59.999Z",
                },
            });
        });

        it("no altera fechas que ya vienen con formato ISO (con T)", async () => {
            api.get.mockResolvedValueOnce({ data: { data: [] } });

            const filters = {
                from: "2026-06-10T15:30:00Z",
                to: "2026-06-20T18:00:00Z",
            };

            await searchSlots(filters);

            expect(api.get).toHaveBeenCalledWith("/slots", {
                params: {
                    from: "2026-06-10T15:30:00Z",
                    to: "2026-06-20T18:00:00Z",
                },
            });
        });

        it("retorna los datos de la respuesta", async () => {
            const mockData = { data: [{ id: 1 }], pagination: { total: 1 } };
            api.get.mockResolvedValueOnce({ data: mockData });

            const result = await searchSlots({ specialtyId: "1" });

            expect(result).toEqual(mockData);
        });
    });

    describe("catálogos simples", () => {
        it("getSpecialties llama a /specialties y retorna data", async () => {
            const mockData = [{ id: 1, name: "Cardiología" }];
            api.get.mockResolvedValueOnce({ data: mockData });

            const result = await getSpecialties();

            expect(api.get).toHaveBeenCalledWith("/specialties");
            expect(result).toEqual(mockData);
        });

        it("getProcedures llama a /procedures y retorna data", async () => {
            const mockData = [{ id: 1, name: "Electrocardiograma" }];
            api.get.mockResolvedValueOnce({ data: mockData });

            const result = await getProcedures();

            expect(api.get).toHaveBeenCalledWith("/procedures");
            expect(result).toEqual(mockData);
        });

        it("getLocations llama a /locations y retorna data", async () => {
            const mockData = [{ id: 1, name: "Sede Palermo" }];
            api.get.mockResolvedValueOnce({ data: mockData });

            const result = await getLocations();

            expect(api.get).toHaveBeenCalledWith("/locations");
            expect(result).toEqual(mockData);
        });

        it("getDoctors llama a /doctors y retorna data", async () => {
            const mockData = [{ id: 1, name: "Dr. House" }];
            api.get.mockResolvedValueOnce({ data: mockData });

            const result = await getDoctors();

            expect(api.get).toHaveBeenCalledWith("/doctors");
            expect(result).toEqual(mockData);
        });

        it("getPatients llama a /patients y retorna data", async () => {
            const mockData = [{ id: 1, name: "John Doe" }];
            api.get.mockResolvedValueOnce({ data: mockData });

            const result = await getPatients();

            expect(api.get).toHaveBeenCalledWith("/patients");
            expect(result).toEqual(mockData);
        });
    });
});
