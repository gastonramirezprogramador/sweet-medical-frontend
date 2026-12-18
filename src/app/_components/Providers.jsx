"use client";

import { HeroUIProvider } from "@heroui/system";
import { useRouter } from "next/navigation";
import { store } from "@/store";
import { Provider, useSelector, useDispatch } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setToken, setRoles } from "@/store/authSlice";
import api from "@/services/api";
import { useEffect, useRef, useState } from "react";
import { selectIsLoading } from "@/store/loadingSlice";
import { Spinner } from "@heroui/react";
import { hydratePreselection } from "@/store/preselectionSlice";
import { ToastProvider } from "@/components/ToastProvider";
import { useCurrentUser } from "@/hooks/useCurrentActor";
import { getProfileRoles } from "@/services/currentUserService";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
        },
    },
});
const ACTIVE_ROLE_STORAGE_KEY = "sweet_medical_active_role";

export function Providers({ children }) {
    const router = useRouter();

    return (
        <Provider store={store}>
            <PreselectionSync />

            <QueryClientProvider client={queryClient}>
                <HeroUIProvider navigate={router.push}>
                    <RoleResolutionSync />
                    <GlobalLoader />
                    <ToastProvider />

                    <AuthProvider>{children}</AuthProvider>
                </HeroUIProvider>
            </QueryClientProvider>
        </Provider>
    );
}

const AuthProvider = ({ children }) => {
    const dispatch = useDispatch();
    const [isInitializing, setIsInitializing] = useState(true);

    useEffect(() => {
        let cancelled = false;
        const refreshToken = localStorage.getItem("refreshToken");

        if (!refreshToken) {
            const timer = setTimeout(() => {
                if (!cancelled){
                    setIsInitializing(false);
                }
            }, 0);

            return () => { 
                cancelled = true; 
                clearTimeout(timer); 
            };
        }

        api.post("/auth/refresh", { refreshToken })
            .then((res) => {
                if (cancelled){
                    return;
                }

                const { accessToken, refreshToken: newRefresh } = res.data ?? {};
                if (accessToken) {
                    dispatch(setToken(accessToken));
                    if (newRefresh) localStorage.setItem("refreshToken", newRefresh);
                } else {
                    localStorage.removeItem("refreshToken");
                }
            })
            .catch(() => localStorage.removeItem("refreshToken"))
            .finally(() => { 
                if (!cancelled){
                    setIsInitializing(false); 
                }
            });

        return () => { cancelled = true; };
    }, [dispatch]);

    return (
        <>
            {!isInitializing && children}
            {isInitializing && (
                <div className="fixed inset-0 z-[9998] bg-white" aria-hidden="true" />
            )}
        </>
    );
};

const GlobalLoader = () => {
    const isLoading = useSelector(selectIsLoading);

    if (!isLoading) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/40 backdrop-blur-sm"
        >
            <div className="flex flex-col items-center gap-3">
                <Spinner color="primary" size="lg" />
                <span className="text-md font-medium text-slate-600 animate-pulse">
                    Cargando...
                </span>
            </div>
        </div>
    );
};

const PreselectionSync = () => {
    const dispatch = useDispatch();

    const preselectedAppointments = useSelector((state) => state.preselection.preselectedAppointments);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const savedCart = localStorage.getItem("sweet_medical_cart");
        if (savedCart) {
            try {
                dispatch(hydratePreselection(JSON.parse(savedCart)));
            } catch (e) {
                localStorage.removeItem("sweet_medical_cart");
            }
        }

        const timer = setTimeout(() => setIsLoaded(true), 0);
        return () => clearTimeout(timer);
    }, [dispatch]);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("sweet_medical_cart", JSON.stringify(preselectedAppointments));
        }
    }, [preselectedAppointments, isLoaded]);

    return null;
};

const RoleResolutionSync = () => {
    const dispatch = useDispatch();
    const token = useSelector((state) => state.auth.token);
    const activeRole = useSelector((state) => state.auth.activeRole);
    const userQuery = useCurrentUser();
    // Capturar el valor guardado ANTES de que setToken lo limpie
    const savedRole = useRef(typeof window !== 'undefined' ? localStorage.getItem(ACTIVE_ROLE_STORAGE_KEY) : null);

    useEffect(() => {
        if (!token) return;

        if (userQuery.data) {
            dispatch(setRoles({
                roles: getProfileRoles(userQuery.data),
                activeRole: savedRole.current,
            }));
            return;
        }

        if (userQuery.isError) {
            dispatch(setRoles({ roles: [] }));
        }
    }, [dispatch, userQuery.data, userQuery.isError, token]);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (activeRole) {
            localStorage.setItem(ACTIVE_ROLE_STORAGE_KEY, activeRole);
            savedRole.current = activeRole;
        }
    }, [activeRole]);

    return null;
};
