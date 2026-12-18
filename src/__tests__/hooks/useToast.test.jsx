import { act } from "@testing-library/react";
import { useToast } from "@/hooks/useToast";
import { renderHookWithStore } from "../test-utils";

// El slice ya cubre defaults, ids y removeToast.
// Estos tests verifican solo que cada método despacha el tipo correcto.

describe("useToast", () => {
    it.each([
        ["success", "success"],
        ["error", "error"],
        ["warning", "warning"],
        ["info", "info"],
    ])("%s despacha toast de tipo %s", (method, expectedType) => {
        const { store, result } = renderHookWithStore(() => useToast());

        act(() => result.current[method]("mensaje"));

        expect(store.getState().toast.toasts[0].type).toBe(expectedType);
    });
});
