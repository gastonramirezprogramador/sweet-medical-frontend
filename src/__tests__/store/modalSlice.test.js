import modalReducer, { openModal, closeModal } from "@/store/modalSlice";

describe("modalSlice", () => {
    it("estado inicial tiene stack vacío", () => {
        expect(modalReducer(undefined, { type: "" })).toEqual({ stack: [] });
    });

    it("openModal agrega un modal con type y data al stack", () => {
        const state = modalReducer(undefined, openModal({ type: "LOGIN", data: { foo: 1 } }));
        expect(state.stack).toHaveLength(1);
        expect(state.stack[0].type).toBe("LOGIN");
        expect(state.stack[0].data).toEqual({ foo: 1 });
    });

    it("openModal usa data vacío por defecto", () => {
        const state = modalReducer(undefined, openModal({ type: "ALERT" }));
        expect(state.stack[0].data).toEqual({});
    });

    it("openModal asigna un id único a cada modal", () => {
        let state = modalReducer(undefined, openModal({ type: "A" }));
        state = modalReducer(state, openModal({ type: "B" }));
        expect(state.stack[0].id).not.toBe(state.stack[1].id);
    });

    it("se pueden apilar múltiples modales", () => {
        let state = modalReducer(undefined, openModal({ type: "A" }));
        state = modalReducer(state, openModal({ type: "B" }));
        state = modalReducer(state, openModal({ type: "C" }));
        expect(state.stack).toHaveLength(3);
    });

    it("closeModal sin id elimina el último modal", () => {
        let state = modalReducer(undefined, openModal({ type: "A" }));
        state = modalReducer(state, openModal({ type: "B" }));
        state = modalReducer(state, closeModal());
        expect(state.stack).toHaveLength(1);
        expect(state.stack[0].type).toBe("A");
    });

    it("closeModal con id elimina el modal específico", () => {
        let state = modalReducer(undefined, openModal({ type: "A" }));
        state = modalReducer(state, openModal({ type: "B" }));
        const idToRemove = state.stack[0].id;
        state = modalReducer(state, closeModal({ id: idToRemove }));
        expect(state.stack).toHaveLength(1);
        expect(state.stack[0].type).toBe("B");
    });

    it("closeModal sin id sobre stack vacío no lanza error", () => {
        const state = modalReducer(undefined, closeModal());
        expect(state.stack).toHaveLength(0);
    });

    it("closeModal con id inexistente no elimina nada", () => {
        let state = modalReducer(undefined, openModal({ type: "A" }));
        state = modalReducer(state, closeModal({ id: "id-que-no-existe" }));
        expect(state.stack).toHaveLength(1);
    });
});
