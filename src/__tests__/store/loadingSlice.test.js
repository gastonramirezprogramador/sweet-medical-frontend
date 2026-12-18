import loadingReducer, {
    startLoading,
    stopLoading,
    resetLoading,
    selectIsLoading,
} from "@/store/loadingSlice";

describe("loadingSlice", () => {
    it("estado inicial tiene counter en 0", () => {
        expect(loadingReducer(undefined, { type: "" })).toEqual({ counter: 0 });
    });

    it("startLoading incrementa el counter en 1", () => {
        const state = loadingReducer(undefined, startLoading());
        expect(state.counter).toBe(1);
    });

    it("múltiples startLoading acumulan el counter", () => {
        let state = loadingReducer(undefined, startLoading());
        state = loadingReducer(state, startLoading());
        state = loadingReducer(state, startLoading());
        expect(state.counter).toBe(3);
    });

    it("stopLoading decrementa el counter en 1", () => {
        let state = loadingReducer(undefined, startLoading());
        state = loadingReducer(state, stopLoading());
        expect(state.counter).toBe(0);
    });

    it("stopLoading no baja el counter por debajo de 0", () => {
        const state = loadingReducer(undefined, stopLoading());
        expect(state.counter).toBe(0);
    });

    it("stopLoading múltiples veces no va negativo", () => {
        let state = loadingReducer(undefined, startLoading());
        state = loadingReducer(state, stopLoading());
        state = loadingReducer(state, stopLoading());
        expect(state.counter).toBe(0);
    });

    it("resetLoading pone el counter en 0 sin importar el valor actual", () => {
        let state = loadingReducer(undefined, startLoading());
        state = loadingReducer(state, startLoading());
        state = loadingReducer(state, resetLoading());
        expect(state.counter).toBe(0);
    });

    describe("selectIsLoading", () => {
        it("retorna false cuando counter es 0", () => {
            expect(selectIsLoading({ loading: { counter: 0 } })).toBe(false);
        });

        it("retorna true cuando counter es 1", () => {
            expect(selectIsLoading({ loading: { counter: 1 } })).toBe(true);
        });

        it("retorna true cuando counter es mayor que 1", () => {
            expect(selectIsLoading({ loading: { counter: 5 } })).toBe(true);
        });
    });
});
