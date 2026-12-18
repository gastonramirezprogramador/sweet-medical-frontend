"use client";

import { useSelector } from "react-redux";
import { Toast } from "./Toast";

export const ToastProvider = () => {
    const toasts = useSelector((state) => state.toast.toasts);

    const visibleToasts = toasts.slice(-5);

    return (
        <div
            role="region"
            aria-label="Notificaciones"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 items-start"
        >
            {visibleToasts.map((toast) => (
                <Toast key={toast.id} toast={toast} />
            ))}
        </div>
    );
};
