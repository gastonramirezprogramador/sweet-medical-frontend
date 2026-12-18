import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import modalReducer from "./modalSlice";
import loadingReducer from "./loadingSlice";
import preselectionReducer from "./preselectionSlice";
import toastReducer from "./toastSlice";
import notificationsReducer from "./notificationsSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        modal: modalReducer,
        loading: loadingReducer,
        preselection: preselectionReducer,
        toast: toastReducer,
        notifications: notificationsReducer,
    },
});