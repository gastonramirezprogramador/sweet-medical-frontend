import api from "@/services/api";

export function getUserNotifications(userId) {
    return api.get(`/users/${userId}/notifications`).then(({ data }) => data);
}

export function markNotificationAsRead(notificationId) {
    return api.patch(`/notifications/${notificationId}/read`).then(({ data }) => data);
}

export function markNotificationAsUnread(notificationId) {
    return api.patch(`/notifications/${notificationId}/unread`).then(({ data }) => data);
}
