import { configureStore } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import { renderHook } from "@testing-library/react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import authReducer from "@/store/authSlice";
import modalReducer from "@/store/modalSlice";
import loadingReducer from "@/store/loadingSlice";
import preselectionReducer from "@/store/preselectionSlice";
import toastReducer from "@/store/toastSlice";
import notificationsReducer from "@/store/notificationsSlice";

export function makeStore(preloadedState = {}) {
    return configureStore({
        reducer: {
            auth: authReducer,
            modal: modalReducer,
            loading: loadingReducer,
            preselection: preselectionReducer,
            toast: toastReducer,
            notifications: notificationsReducer,
        },
        preloadedState,
    });
}

export function renderWithStore(ui, { store = makeStore(), ...options } = {}) {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });

    function Wrapper({ children }) {
        return (
            <Provider store={store}>
                <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
            </Provider>
        );
    }
    return { store, ...render(ui, { wrapper: Wrapper, ...options }) };
}

export function renderHookWithStore(hook, { store = makeStore(), ...options } = {}) {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });

    function Wrapper({ children }) {
        return (
            <Provider store={store}>
                <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
            </Provider>
        );
    }
    return { store, ...renderHook(hook, { wrapper: Wrapper, ...options }) };
}
