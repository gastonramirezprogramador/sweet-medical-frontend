import { act, screen } from "@testing-library/react";
import { RouteGuard } from "@/components/AppLayout/RouteGuard";
import { ROLES, logout } from "@/store/authSlice";
import { renderWithStore, makeStore } from "../test-utils";

const mockReplace = jest.fn();
let mockPathname = "/home";

jest.mock("next/navigation", () => ({
    usePathname: () => mockPathname,
    useRouter: () => ({ replace: mockReplace }),
}));

const renderGuard = (authState) =>
    renderWithStore(
        <RouteGuard>
            <p>Contenido protegido</p>
        </RouteGuard>,
        { store: makeStore({ auth: authState }) },
    );

beforeEach(() => {
    mockReplace.mockClear();
    mockPathname = "/home";
});

describe("RouteGuard", () => {
    it("redirige a / cuando no hay usuario logueado", () => {
        renderGuard({ token: null, roles: [], rolesResolved: false });

        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
        expect(mockReplace).toHaveBeenCalledWith("/");
    });

    it("no renderiza ni redirige mientras se resuelven los roles del usuario logueado", () => {
        renderGuard({ token: "abc", roles: [], rolesResolved: false });

        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
        expect(mockReplace).not.toHaveBeenCalled();
    });

    it("permite el acceso a una ruta sin restriccion de rol una vez logueado", () => {
        renderGuard({ token: "abc", roles: [ROLES.PATIENT], rolesResolved: true });

        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
        expect(mockReplace).not.toHaveBeenCalled();
    });

    it("redirige a /home cuando el usuario logueado no tiene el rol requerido por la ruta", () => {
        mockPathname = "/patients";
        renderGuard({ token: "abc", roles: [ROLES.PATIENT], rolesResolved: true });

        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
        expect(mockReplace).toHaveBeenCalledWith("/home");
    });

    it("permite el acceso a una ruta restringida cuando el usuario tiene el rol requerido", () => {
        mockPathname = "/patients";
        renderGuard({ token: "abc", roles: [ROLES.DOCTOR], rolesResolved: true });

        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
        expect(mockReplace).not.toHaveBeenCalled();
    });

    it("al cerrar sesion redirige sin mostrar el toast de 'inicia sesion' (evita el falso aviso de acceso denegado)", () => {
        const { store } = renderGuard({ token: "abc", roles: [ROLES.PATIENT], rolesResolved: true });
        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();

        act(() => store.dispatch(logout()));

        expect(mockReplace).toHaveBeenCalledWith("/");
        const toasts = store.getState().toast.toasts;
        expect(toasts.some((t) => t.message.includes("Iniciá sesión"))).toBe(false);
    });
});
