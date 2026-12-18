"use client";

import { formatDateTimeLongDeterministic } from "@/utils/dateFormatter";
import { NotificationReadToggle } from "@/app/_components/NotificationReadToggle";

export function NotificationListItem({ notification, onToggleRead }) {
    return (
        <li>
            <div
                className={`
                    w-full text-left p-5 rounded-2xl border transition-all
                    hover:shadow-md
                    ${notification.isRead
                        ? "bg-white border-slate-100 shadow-sm"
                        : "bg-blue-50/40 border-blue-100 shadow-sm"}
                `}
            >
                <div className="flex items-start gap-4">
                    <div className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${notification.isRead ? "bg-transparent" : "bg-blue-500"}`} />
                    <div className="flex-1 min-w-0">
                        <p className={`text-sm leading-relaxed ${notification.isRead ? "text-slate-500" : "text-slate-800 font-medium"}`}>
                            {notification.message}
                        </p>
                        <p className="text-xs text-slate-400 mt-1.5 capitalize">
                            {formatDateTimeLongDeterministic(notification.createdAt)}
                        </p>
                    </div>
                    {!notification.isRead && (
                        <span className="text-[10px] font-semibold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full shrink-0">
                            Nueva
                        </span>
                    )}
                    <NotificationReadToggle notification={notification} onToggle={onToggleRead} />
                </div>
            </div>
        </li>
    );
}
