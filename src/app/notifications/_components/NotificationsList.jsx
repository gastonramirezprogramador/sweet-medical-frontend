"use client";

import { EmptyNotifications } from "./EmptyNotifications";
import { NotificationListItem } from "./NotificationListItem";

export function NotificationsList({ notifications, onToggleRead }) {
    if(notifications.length === 0){
        return (
            <EmptyNotifications />
        )
    }

    return (
        <ul className="space-y-3">
            {notifications.map((notification) => (
                <NotificationListItem
                    key={notification.id}
                    notification={notification}
                    onToggleRead={onToggleRead}
                />
            ))}
        </ul>
    );
}
