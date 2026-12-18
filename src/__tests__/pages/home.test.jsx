import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "@/app/home/page";
import { ROLES } from "@/store/authSlice";
import { renderWithStore, makeStore } from "../test-utils";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
    usePathname: () => "/home",
}));

jest.mock("@/components/AppLayout", () => ({
    AppLayout: ({ children }) => <main>{children}</main>,
}));

beforeEach(() => {
    mockPush.mockClear();
});

const renderHome = (activeRole, overrides = {}) =>
    renderWithStore(<Home />, {
        store: makeStore({
            auth: { token: null, isAuthenticated: false, activeRole, roles: [activeRole], rolesResolved: true },
            ...overrides,
        }),
    });

describe("Home page", () => {
    it("renderiza el encabezado de bienvenida", () => {
        renderHome(ROLES.DOCTOR);
        expect(screen.getByRole("heading", { name: /bienvenido/i })).toBeInTheDocument();
    });

    describe("vista mÃ©dico", () => {
        it("muestra las tarjetas de estadÃ­sticas del mÃ©dico", () => {
            renderHome(ROLES.DOCTOR);
            expect(screen.getByText("Pacientes activos")).toBeInTheDocument();
            expect(screen.getByText("Turnos hoy")).toBeInTheDocument();
            expect(screen.getByText("Pendientes")).toBeInTheDocument();
        });

        it("navega a /schedule al hacer click en 'Ver mi Agenda'", async () => {
            renderHome(ROLES.DOCTOR);
            const btns = screen.getAllByRole("button", { name: /ver mi agenda/i });
            await userEvent.click(btns[0]);
            expect(mockPush).toHaveBeenCalledWith("/schedule");
        });
    });

    describe("vista paciente", () => {
        it("muestra la cantidad real de turnos preseleccionados y notificaciones sin leer", () => {
            renderHome(ROLES.PATIENT, {
                preselection: { preselectedAppointments: [{ id: "1" }, { id: "2" }], isDrawerOpen: false },
                notifications: {
                    notifications: [
                        { id: "1", message: "a", isRead: false, createdAt: "2026-01-01" },
                        { id: "2", message: "b", isRead: true, createdAt: "2026-01-01" },
                    ],
                },
            });

            expect(screen.getByText(/turnos preseleccionados/i)).toBeInTheDocument();
            expect(screen.getByText("2")).toBeInTheDocument();
            expect(screen.getByText(/notificaciones sin leer/i)).toBeInTheDocument();
            expect(screen.getByText("1")).toBeInTheDocument();
        });

        it("navega a /appointments al hacer click en 'Buscar un Turno'", async () => {
            renderHome(ROLES.PATIENT);
            const btns = screen.getAllByRole("button", { name: /buscar un turno/i });
            await userEvent.click(btns[0]);
            expect(mockPush).toHaveBeenCalledWith("/appointments");
        });
    });
});
