"use client";

import { AppLayout } from "@/components/AppLayout";
import { NotificationsHeader } from "./_components/Header";
import { NotificationsList } from "./_components/NotificationsList";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationsPage() {
    const { notifications, isLoading, error, toggleNotificationRead, markAllAsRead } = useNotifications();
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return (
        <AppLayout title="Notificaciones">
            <div className="space-y-6">
                <NotificationsHeader unreadCount={unreadCount} onMarkAllAsRead={() => markAllAsRead(notifications)} />

                {isLoading && <p className="text-slate-500 text-sm">Cargando notificaciones...</p>}
                {error && <p className="text-danger text-sm">No se pudieron cargar las notificaciones: {error.message}</p>}

                {!isLoading && !error && (
                    <div className="space-y-3">
                        <NotificationsList notifications={notifications} onToggleRead={toggleNotificationRead} />
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
