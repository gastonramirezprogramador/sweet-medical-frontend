import toastReducer, { addToast, removeToast } from "@/store/toastSlice";

describe("toastSlice", () => {
    it("estado inicial tiene lista de toasts vacía", () => {
        expect(toastReducer(undefined, { type: "" })).toEqual({ toasts: [] });
    });

    it("addToast agrega un toast con los valores por defecto", () => {
        const state = toastReducer(undefined, addToast({ message: "Hola" }));
        expect(state.toasts).toHaveLength(1);
        expect(state.toasts[0].message).toBe("Hola");
        expect(state.toasts[0].type).toBe("info");
        expect(state.toasts[0].duration).toBe(4000);
    });

    it("addToast respeta type y duration explícitos", () => {
        const state = toastReducer(
            undefined,
            addToast({ message: "Error crítico", type: "error", duration: 6000 })
        );
        expect(state.toasts[0].type).toBe("error");
        expect(state.toasts[0].duration).toBe(6000);
    });

    it("addToast asigna ids incrementales", () => {
        let state = toastReducer(undefined, addToast({ message: "A" }));
        state = toastReducer(state, addToast({ message: "B" }));
        expect(state.toasts[0].id).not.toBe(state.toasts[1].id);
    });

    it("se pueden apilar múltiples toasts", () => {
        let state = toastReducer(undefined, addToast({ message: "A" }));
        state = toastReducer(state, addToast({ message: "B" }));
        expect(state.toasts).toHaveLength(2);
    });

    it("removeToast elimina el toast por id", () => {
        let state = toastReducer(undefined, addToast({ message: "Borrá este" }));
        const id = state.toasts[0].id;
        state = toastReducer(state, removeToast(id));
        expect(state.toasts).toHaveLength(0);
    });

    it("removeToast con id inexistente no cambia el estado", () => {
        let state = toastReducer(undefined, addToast({ message: "Queda este" }));
        state = toastReducer(state, removeToast(9999));
        expect(state.toasts).toHaveLength(1);
    });

    it("removeToast elimina solo el toast indicado cuando hay varios", () => {
        let state = toastReducer(undefined, addToast({ message: "A" }));
        state = toastReducer(state, addToast({ message: "B" }));
        const firstId = state.toasts[0].id;
        state = toastReducer(state, removeToast(firstId));
        expect(state.toasts).toHaveLength(1);
        expect(state.toasts[0].message).toBe("B");
    });
});
