import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { markAllAsRead, markAsRead, markAsUnread, setNotifications } from "@/store/notificationsSlice";
import { getUserNotifications, markNotificationAsRead, markNotificationAsUnread } from "@/services/notificationService";
import { normalizeNotification } from "@/utils/apiNormalizers";
import { useCurrentUser } from "@/hooks/useCurrentActor";

export function useNotifications() {
    const dispatch = useDispatch();
    const queryClient = useQueryClient();
    const currentUserQuery = useCurrentUser();
    const userId = currentUserQuery.data?.id;

    const notificationsQuery = useQuery({
        queryKey: ["notifications", userId],
        queryFn: () => getUserNotifications(userId),
        enabled: Boolean(userId),
        retry: false,
        select: (notifications) => notifications.map(normalizeNotification),
    });

    useEffect(() => {
        if (notificationsQuery.data) {
            dispatch(setNotifications(notificationsQuery.data));
        }
    }, [dispatch, notificationsQuery.data]);

    const markOneMutation = useMutation({
        mutationFn: markNotificationAsRead,
        onSuccess: (_data, notificationId) => {
            dispatch(markAsRead(notificationId));
            queryClient.invalidateQueries({ queryKey: ["notifications", userId] });
        },
    });

    const markUnreadMutation = useMutation({
        mutationFn: markNotificationAsUnread,
        onSuccess: (_data, notificationId) => {
            dispatch(markAsUnread(notificationId));
            queryClient.invalidateQueries({ queryKey: ["notifications", userId] });
        },
    });

    const markAllMutation = useMutation({
        mutationFn: (notificationIds) => Promise.all(notificationIds.map(markNotificationAsRead)),
        onSuccess: () => {
            dispatch(markAllAsRead());
            queryClient.invalidateQueries({ queryKey: ["notifications", userId] });
        },
    });

    return {
        ...notificationsQuery,
        notifications: notificationsQuery.data ?? [],
        markOneAsRead: markOneMutation.mutate,
        markOneAsUnread: markUnreadMutation.mutate,
        toggleNotificationRead: (notification) => {
            if (notification.isRead) {
                markUnreadMutation.mutate(notification.id);
            } else {
                markOneMutation.mutate(notification.id);
            }
        },
        markAllAsRead: (notifications) => {
            const unreadIds = notifications.filter((notification) => !notification.isRead).map((notification) => notification.id);
            if (unreadIds.length === 0) return;
            markAllMutation.mutate(unreadIds);
        },
        isMarking: markOneMutation.isPending || markUnreadMutation.isPending || markAllMutation.isPending,
    };
}
