import { act } from "@testing-library/react";
import { useModal } from "@/hooks/useModal";
import { renderHookWithStore } from "../test-utils";

// El slice ya cubre la lógica del stack.
// Estos tests verifican solo el mapeo de argumentos que hace el hook.

describe("useModal", () => {
    it("openModal mapea (type, data) al formato { type, data } del slice", () => {
        const { store, result } = renderHookWithStore(() => useModal());

        act(() => result.current.openModal("LOGIN", { redirectTo: "/home" }));

        const modal = store.getState().modal.stack[0];
        expect(modal.type).toBe("LOGIN");
        expect(modal.data).toEqual({ redirectTo: "/home" });
    });

    it("openModal usa data vacío cuando no se pasa", () => {
        const { store, result } = renderHookWithStore(() => useModal());

        act(() => result.current.openModal("ALERT"));

        expect(store.getState().modal.stack[0].data).toEqual({});
    });

    it("closeModal sin id despacha undefined (pop del stack)", () => {
        const { store, result } = renderHookWithStore(() => useModal());

        act(() => result.current.openModal("A"));
        act(() => result.current.openModal("B"));
        act(() => result.current.closeModal());

        expect(store.getState().modal.stack.map((m) => m.type)).toEqual(["A"]);
    });

    it("closeModal con id despacha { id } (elimina modal específico)", () => {
        const { store, result } = renderHookWithStore(() => useModal());

        act(() => result.current.openModal("A"));
        act(() => result.current.openModal("B"));

        const id = store.getState().modal.stack[0].id;
        act(() => result.current.closeModal(id));

        expect(store.getState().modal.stack.map((m) => m.type)).toEqual(["B"]);
    });
});
