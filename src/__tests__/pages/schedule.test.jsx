import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SchedulePage from "@/app/schedule/page";
import { renderWithStore } from "../test-utils";
import { getAppointments } from "@/services/appointmentService";

const mockAppointments = [
    {
        id: "1",
        patient: { name: "Juan Pérez", dni: "30.123.456" },
        service: { type: "procedure", name: "Consulta General" },
        startsAt: "2026-05-28T09:00:00Z",
        status: "CONFIRMADO",
        location: { name: "Sede Central" },
    },
    {
        id: "2",
        patient: { name: "María González", dni: "31.234.567" },
        service: { type: "procedure", name: "Electrocardiograma" },
        startsAt: "2026-05-28T10:30:00Z",
        status: "CONFIRMADO",
        location: { name: "Sede Central" },
    },
    {
        id: "3",
        patient: { name: "Carlos Rodríguez", dni: "32.345.678" },
        service: { type: "procedure", name: "Consulta General" },
        startsAt: "2026-05-29T15:00:00Z",
        status: "RESERVADO",
        location: { name: "Centro Médico Palermo" },
    },
    {
        id: "4",
        patient: { name: "Laura Fernández", dni: "33.456.789" },
        service: { type: "procedure", name: "Ecografía Doppler" },
        startsAt: "2026-05-25T11:00:00Z",
        status: "REALIZADO",
        location: { name: "Sede Central" },
    },
];

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
}));

jest.mock("@/hooks/useCurrentActor", () => ({
    useCurrentDoctor: () => ({
        data: { doctorId: "d1" },
        isLoading: false,
        error: null,
    }),
}));

jest.mock("@/services/appointmentService", () => ({
    getAppointments: jest.fn(),
}));

jest.mock("@/components/AppLayout", () => ({
    AppLayout: ({ children, title }) => (
        <div>
            <header>{title}</header>
            <main>{children}</main>
        </div>
    ),
}));

const mockToast = {
    success: jest.fn(),
    error: jest.fn(),
    warning: jest.fn(),
    info: jest.fn(),
};
jest.mock("@/hooks/useToast", () => ({
    useToast: () => mockToast,
}));

jest.mock("react-icons/fa", () => ({
    FaCalendarAlt: () => <span>CalendarIcon</span>,
    FaEye: () => <span>EyeIcon</span>,
    FaSearch: () => <span>SearchIcon</span>,
    FaSync: () => <span>SyncIcon</span>,
    FaUser: () => <span>UserIcon</span>,
}));

const renderSchedule = () => renderWithStore(<SchedulePage />);

beforeEach(() => {
    jest.clearAllMocks();
    getAppointments.mockResolvedValue(mockAppointments);
});

describe("SchedulePage", () => {
    it("renderiza el título y el listado inicial de turnos programados", async () => {
        renderSchedule();

        expect(screen.getByText("Agenda")).toBeInTheDocument();
        expect(screen.getByText("Turnos Programados")).toBeInTheDocument();
        expect(await screen.findByText("Juan Pérez")).toBeInTheDocument();
        expect(screen.getByText("María González")).toBeInTheDocument();
        expect(screen.getByText("Carlos Rodríguez")).toBeInTheDocument();
        expect(screen.getByText("Laura Fernández")).toBeInTheDocument();
    });

    it("permite filtrar los turnos programados por nombre de paciente", async () => {
        renderSchedule();
        await screen.findByText("Juan Pérez");

        const searchInput = screen.getByPlaceholderText(/buscar por paciente/i);
        await userEvent.type(searchInput, "Juan");

        expect(screen.getByText("Juan Pérez")).toBeInTheDocument();
        expect(screen.queryByText("María González")).not.toBeInTheDocument();
        expect(screen.queryByText("Carlos Rodríguez")).not.toBeInTheDocument();
        expect(screen.queryByText("Laura Fernández")).not.toBeInTheDocument();
    });

    it("permite filtrar los turnos programados por DNI", async () => {
        renderSchedule();
        await screen.findByText("Carlos Rodríguez");

        const searchInput = screen.getByPlaceholderText(/buscar por paciente/i);
        await userEvent.type(searchInput, "32.345");

        expect(screen.getByText("Carlos Rodríguez")).toBeInTheDocument();
        expect(screen.queryByText("Juan Pérez")).not.toBeInTheDocument();
        expect(screen.queryByText("María González")).not.toBeInTheDocument();
    });

    it("permite filtrar los turnos programados por práctica médica", async () => {
        renderSchedule();
        await screen.findByText("María González");

        const searchInput = screen.getByPlaceholderText(/buscar por paciente/i);
        await userEvent.type(searchInput, "Electrocardiograma");

        expect(screen.getByText("María González")).toBeInTheDocument();
        expect(screen.queryByText("Juan Pérez")).not.toBeInTheDocument();
        expect(screen.queryByText("Carlos Rodríguez")).not.toBeInTheDocument();
    });

    it("muestra mensaje 'No se encontraron turnos' cuando el filtro no coincide con nada", async () => {
        renderSchedule();
        await screen.findByText("Juan Pérez");

        const searchInput = screen.getByPlaceholderText(/buscar por paciente/i);
        await userEvent.type(searchInput, "paciente_inexistente");

        expect(screen.getByText("No se encontraron turnos")).toBeInTheDocument();
        expect(screen.queryByText("Juan Pérez")).not.toBeInTheDocument();
    });

    it("dispara un toast de éxito cuando se hace click en Actualizar", async () => {
        renderSchedule();
        await screen.findByText("Juan Pérez");

        const refreshButton = screen.getByRole("button", { name: /actualizar/i });
        fireEvent.click(refreshButton);

        await waitFor(() => expect(mockToast.success).toHaveBeenCalledWith("Agenda actualizada."));
    });

    it("navega al detalle del turno cuando se hace click en 'Ver detalles'", async () => {
        renderSchedule();
        await screen.findByText("Juan Pérez");

        const detailButtons = screen.getAllByRole("button", { name: /ver detalles/i });
        fireEvent.click(detailButtons[0]);

        expect(mockPush).toHaveBeenCalledWith("/schedule/1");
    });
});
