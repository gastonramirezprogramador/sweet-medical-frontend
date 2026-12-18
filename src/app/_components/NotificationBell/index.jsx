"use client";

import { useState } from "react";
import { FaBell } from "react-icons/fa";
import { Button } from "@heroui/react/button";
import { NotificationPanel } from "./Panel";
import { useNotifications } from "@/hooks/useNotifications";

export const NotificationBell = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { notifications, toggleNotificationRead, markAllAsRead } = useNotifications();
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return (
        <div className="relative">
            <Button
                isIconOnly
                variant="light"
                className="text-slate-400 hover:text-blue-600 transition-colors relative"
                radius="xl"
                aria-label={unreadCount > 0 ? `Notificaciones, ${unreadCount} sin leer` : "Notificaciones"}
                onPress={() => setIsOpen(!isOpen)}
            >
                <FaBell size={18} aria-hidden="true" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </Button>

            {isOpen && (
                <NotificationPanel
                    notifications={notifications}
                    unreadCount={unreadCount}
                    onClose={() => setIsOpen(false)}
                    onToggleRead={toggleNotificationRead}
                    onMarkAllAsRead={() => markAllAsRead(notifications)}
                />
            )}
        </div>
    );
};
