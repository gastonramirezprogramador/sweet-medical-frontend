"use client";

import { useRouter } from "next/navigation";
import { Backdrop } from "@/components/Backdrop";
import { NotificationItem } from "./Item";

export const NotificationPanel = ({ notifications, unreadCount, onClose, onToggleRead, onMarkAllAsRead }) => {
    const router = useRouter();

    return (
        <>
            <Backdrop
                as="button"
                onClose={onClose}
                className="fixed inset-0 z-40 cursor-default"
                aria-label="Cerrar notificaciones"
                tabIndex={-1}
            />

            <div className="fixed inset-x-3 top-16 sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-3 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-100">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                            <h3 className="font-bold text-slate-800 text-sm shrink-0">Notificaciones</h3>
                            {unreadCount > 0 && (
                                <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full shrink-0">
                                    {unreadCount} nuevas
                                </span>
                            )}
                        </div>
                        {unreadCount > 0 && (
                            <button
                                onClick={onMarkAllAsRead}
                                className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors shrink-0"
                            >
                                Marcar leídas
                            </button>
                        )}
                    </div>
                </div>

                <ul className="max-h-80 overflow-y-auto list-none m-0 p-0">
                    {notifications.length === 0 ? (
                        <li className="py-8 text-center text-slate-400 text-sm">No tenés notificaciones</li>
                    ) : (
                        notifications.map((notification) => (
                            <NotificationItem
                                key={notification.id}
                                notification={notification}
                                onToggleRead={onToggleRead}
                            />
                        ))
                    )}
                </ul>

                <div className="px-4 py-3 border-t border-slate-100 text-center">
                    <button
                        className="text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors"
                        onClick={() => {
                            onClose();
                            router.push("/notifications");
                        }}
                    >
                        Ver todas las notificaciones
                    </button>
                </div>
            </div>
        </>
    );
};
