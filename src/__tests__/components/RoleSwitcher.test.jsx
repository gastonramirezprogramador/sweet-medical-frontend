import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SidebarRoleSwitcher } from "@/components/Sidebar/RoleSwitcher";
import { ROLES } from "@/store/authSlice";
import { renderWithStore, makeStore } from "../test-utils";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
}));

describe("SidebarRoleSwitcher", () => {
    beforeEach(() => {
        mockPush.mockClear();
    });

    it("no se muestra cuando el usuario tiene un solo perfil real", () => {
        renderWithStore(<SidebarRoleSwitcher />, {
            store: makeStore({
                auth: { token: "t", isAuthenticated: true, activeRole: ROLES.PATIENT, roles: [ROLES.PATIENT], rolesResolved: true },
            }),
        });

        expect(screen.queryByRole("button", { name: /médico/i })).not.toBeInTheDocument();
        expect(screen.queryByRole("button", { name: /paciente/i })).not.toBeInTheDocument();
    });

    it("permite cambiar de perfil solo cuando existen ambos perfiles", async () => {
        const store = makeStore({
            auth: {
                token: "t",
                isAuthenticated: true,
                activeRole: ROLES.PATIENT,
                roles: [ROLES.PATIENT, ROLES.DOCTOR],
                rolesResolved: true,
            },
        });

        renderWithStore(<SidebarRoleSwitcher />, { store });
        await userEvent.click(screen.getByRole("button", { name: /médico/i }));

        expect(store.getState().auth.activeRole).toBe(ROLES.DOCTOR);
        expect(mockPush).toHaveBeenCalledWith("/home");
    });
});
