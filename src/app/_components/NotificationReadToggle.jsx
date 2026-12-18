"use client";

import { FaEye, FaEyeSlash } from "react-icons/fa";

export function NotificationReadToggle({ notification, onToggle }) {
    const label = notification.isRead ? "Marcar como no leída" : "Marcar como leída";
    const Icon = notification.isRead ? FaEyeSlash : FaEye;

    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={(event) => {
                event.stopPropagation();
                onToggle(notification);
            }}
            className="shrink-0 rounded-full p-2 text-slate-400 transition-colors hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
            <Icon aria-hidden="true" size={14} />
        </button>
    );
}
