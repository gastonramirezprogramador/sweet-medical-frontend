"use client";

import { Button } from "@heroui/react/button";

export function NotificationsHeader({ unreadCount, onMarkAllAsRead }) {
    return (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Notificaciones</h2>
                <p className="text-slate-500 text-sm">
                    {unreadCount > 0
                        ? `Tenés ${unreadCount} notificación${unreadCount !== 1 ? "es" : ""} sin leer`
                        : "No tenés notificaciones sin leer"}
                </p>
            </div>
            
            {unreadCount > 0 && (
                <Button
                    variant="flat"
                    color="primary"
                    onClick={onMarkAllAsRead}
                    className="font-medium shrink-0"
                    radius="xl"
                >
                    Marcar todas como leídas
                </Button>
            )}
        </div>
    );
}
