"use client";

import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react/button";
import { ROLES, setActiveRole } from "@/store/authSlice";

const ROLE_LABELS = {
    [ROLES.DOCTOR]: "Médico",
    [ROLES.ADMIN]: "Admin",
    [ROLES.PATIENT]: "Paciente",
};

export const SidebarRoleSwitcher = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const activeRole = useSelector((state) => state.auth.activeRole);
    const roles = useSelector((state) => state.auth.roles);

    if (roles.length < 2) return null;

    const handleSwitch = (role) => {
        if (role === activeRole) return;
        dispatch(setActiveRole(role));
        router.push("/home");
    };

    return (
        <div className="px-4 pt-4">
            <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
                {roles.map((role) => (
                    <Button
                        key={role}
                        size="sm"
                        radius="lg"
                        variant="light"
                        className={`flex-1 font-semibold text-xs transition-colors ${
                            activeRole === role
                                ? "bg-white text-blue-600 shadow-sm"
                                : "bg-transparent text-slate-500"
                        }`}
                        onPress={() => handleSwitch(role)}
                    >
                        {ROLE_LABELS[role]}
                    </Button>
                ))}
            </div>
        </div>
    );
};
