"use client";

import { formatDateOnlyDeterministic } from "@/utils/dateFormatter";
import { NotificationReadToggle } from "@/app/_components/NotificationReadToggle";

export const NotificationItem = ({ notification, onToggleRead }) => {
    return (
        <li>
            <div
                className={`
                    w-full text-left px-4 py-3 border-b border-slate-50
                    hover:bg-slate-50 transition-colors
                    ${!notification.isRead ? "bg-blue-50/50" : ""}
                `}
            >
                <div className="flex items-start gap-3">
                    <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${!notification.isRead ? "bg-blue-500" : "bg-transparent"}`} />
                    <div className="flex-1 min-w-0">
                        <p className={`text-xs leading-relaxed ${!notification.isRead ? "text-slate-800 font-medium" : "text-slate-500"}`}>
                            {notification.message}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                            {formatDateOnlyDeterministic(notification.createdAt)}
                        </p>
                    </div>
                    <NotificationReadToggle notification={notification} onToggle={onToggleRead} />
                </div>
            </div>
        </li>
    );
};
