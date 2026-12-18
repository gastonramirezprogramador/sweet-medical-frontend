import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
    name: "notifications",
    initialState: {
        notifications: [],
    },
    reducers: {
        setNotifications: (state, action) => {
            state.notifications = action.payload;
        },
        markAsRead: (state, action) => {
            const notification = state.notifications.find((item) => item.id === action.payload);
            if (notification) notification.isRead = true;
        },
        markAsUnread: (state, action) => {
            const notification = state.notifications.find((item) => item.id === action.payload);
            if (notification) notification.isRead = false;
        },
        markAllAsRead: (state) => {
            state.notifications.forEach((notification) => { notification.isRead = true; });
        },
    },
});

export const { setNotifications, markAsRead, markAsUnread, markAllAsRead } = notificationsSlice.actions;
export default notificationsSlice.reducer;
