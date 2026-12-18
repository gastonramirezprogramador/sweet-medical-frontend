import { useDispatch } from "react-redux";
import { addToast } from "@/store/toastSlice";

export const useToast = () => {
    const dispatch = useDispatch();

    const showToast = (message, type = "info", duration = 4000) => {
        dispatch(addToast({ message, type, duration }));
    };

    return {
        success: (message) => showToast(message, "success"),
        error: (message) => showToast(message, "error"),
        warning: (message) => showToast(message, "warning"),
        info: (message) => showToast(message, "info"),
    };
};