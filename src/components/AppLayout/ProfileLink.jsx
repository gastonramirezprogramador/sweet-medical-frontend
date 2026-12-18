"use client";

import { Button } from "@heroui/react";
import { FaUserCircle } from "react-icons/fa";
import { useRouter } from "next/navigation";

export const ProfileLink = () => {
    const router = useRouter();

    return (
        <Button
            variant="light"
            className="flex items-center gap-2 px-2 text-slate-600 hover:text-blue-600 transition-colors min-w-0"
            radius="xl"
            onPress={() => router.push("/profile")}
        >
            <FaUserCircle size={18} className="text-slate-400" aria-hidden="true" />

            <span className="text-xs font-semibold hidden sm:inline">Mi Perfil</span>
        </Button>
    );
};
