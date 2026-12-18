"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { addToast } from "@/store/toastSlice";
import { getRequiredRoles } from "@/config/routeAccess";

export const RouteGuard = ({ children }) => {
    const pathname = usePathname();
    const router = useRouter();
    const dispatch = useDispatch();
    const roles = useSelector((state) => state.auth.roles);
    const token = useSelector((state) => state.auth.token);
    const rolesResolved = useSelector((state) => state.auth.rolesResolved);

    const requiredRoles = getRequiredRoles(pathname);
    const isAuthenticated = Boolean(token);
    const isResolvingRoles = isAuthenticated && !rolesResolved;
    const rolesArray = Array.isArray(roles) ? roles : [];
    const isAllowed = isAuthenticated && (!requiredRoles || requiredRoles.some((role) => rolesArray.includes(role)));

    // Distingue "nunca inicio sesion en este montaje" (acceso directo a una ruta
    // protegida) de "cerro sesion mientras estaba en la pagina" (logout intencional,
    // que ya dispara su propia navegacion) para no duplicar el aviso al cerrar sesion.
    const wasAuthenticated = useRef(isAuthenticated);

    useEffect(() => {
        if (isResolvingRoles) return;

        if (!isAuthenticated) {
            if (!wasAuthenticated.current) {
                dispatch(addToast({ id: Date.now(), type: "warning", message: "Iniciá sesión para acceder a esta sección." }));
            }
            router.replace("/");
            return;
        }

        wasAuthenticated.current = true;

        if (!isAllowed) {
            dispatch(addToast({ id: Date.now(), type: "warning", message: "No tenes acceso a esta seccion." }));
            router.replace("/home");
        }
    }, [isAllowed, isAuthenticated, isResolvingRoles, pathname, dispatch, router]);

    if (isResolvingRoles || !isAllowed) return null;

    return children;
};
