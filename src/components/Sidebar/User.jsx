"use client";

import { FaSignOutAlt, FaUser } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react/button";
import { logout } from "@/store/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";

export const SidebarUser = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const token = useSelector((state) => state.auth.token);

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ["user-me", token],
        queryFn: () => api.get("/users/me").then((res) => res.data),
        retry: false,
        enabled: !!token,
    });

    const handleLogout = () => {
        localStorage.removeItem("refreshToken");
        dispatch(logout());
        router.push("/");
    };

    if (isLoading) {
        return (
            <SidebarUserSkeleton />
        );
    }

    return (
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 mt-auto">
            <div className="flex items-center gap-3 justify-between">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-blue-100 shrink-0">
                        <FaUser size={16} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                        <p
                            className="text-sm font-bold text-slate-800 truncate"
                            title={data?.username}
                        >
                            @{data?.username}
                        </p>
                    </div>
                </div>

                <Button
                    variant="light"
                    isIconOnly
                    onPress={handleLogout}
                    className="min-w-0 p-2 text-slate-400 hover:text-danger hover:bg-danger-50 transition-all rounded-lg"
                    aria-label="Cerrar sesión"
                >
                    <FaSignOutAlt size={16} aria-hidden="true" />
                </Button>
            </div>
        </div>
    );
};

const SidebarUserSkeleton = () => {
    return (
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 mt-auto animate-pulse">
            <div className="flex items-center gap-3 justify-between">
                <div className="flex items-center gap-3 min-w-0">
                    {/* Skeleton del Avatar */}
                    <div className="w-10 h-10 rounded-xl bg-slate-200 shrink-0" />

                    {/* Skeleton del nombre */}
                    <div className="h-4 w-24 bg-slate-200 rounded" />
                </div>

                {/* Skeleton del botón */}
                <div className="w-8 h-8 rounded-lg bg-slate-200" />
            </div>
        </div>
    );
};
