"use client";

import { Button } from "@heroui/react/button";
import { FaBars } from "react-icons/fa";
import { NotificationBell } from "@/app/_components/NotificationBell";
import { CalendarSelection } from "./CalendarSelection";
import { ProfileLink } from "./ProfileLink";

export const AppLayoutHeader = ({ title, onOpenSidebar }) => {
    return (
        <header className="sticky top-0 bg-white/75 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-6 z-30">
            <div className="flex items-center">
                <Button
                    isIconOnly
                    variant="light"
                    className="lg:hidden mr-3 text-slate-600"
                    onPress={onOpenSidebar}
                    radius="lg"
                    aria-label="Abrir menú"
                >
                    <FaBars aria-hidden="true" />
                </Button>

                <h1 className="font-bold text-slate-800 text-lg sm:text-xl">{title}</h1>
            </div>

            {/* Acciones de Cabecera */}
            <div className="flex items-center gap-3">
                {/* Carrito de preselección */}
                <CalendarSelection />

                {/* Campanita de notificaciones */}
                <NotificationBell />

                {/* Mi Perfil */}
                <ProfileLink />
            </div>
        </header>
    );
};
