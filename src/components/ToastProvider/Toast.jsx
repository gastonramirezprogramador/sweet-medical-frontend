"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { removeToast } from "@/store/toastSlice";
import { FaCheckCircle, FaExclamationTriangle, FaInfoCircle } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";

const toastStyles = {
    success: "bg-green-600 text-white font-medium shadow-lg",
    error: "bg-red-600 text-white font-medium shadow-lg",
    warning: "bg-amber-400 text-amber-950 font-medium shadow-lg",
    info: "bg-blue-600 text-white font-medium shadow-lg",
};

const toastIcons = {
    success: <FaCheckCircle className="text-white text-xl" aria-hidden="true" />,
    error: <IoCloseCircle className="text-white text-xl" aria-hidden="true" />,
    warning: <FaExclamationTriangle className="text-amber-950 text-xl" aria-hidden="true" />,
    info: <FaInfoCircle className="text-white text-xl" aria-hidden="true" />,
};

export const Toast = ({ toast }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(removeToast(toast.id));
        }, toast.duration);

        return () => clearTimeout(timer);
    }, [toast.id, toast.duration, dispatch]);

    return (
        <div
            className={`
                flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg
                text-sm font-medium w-[calc(100vw-3rem)] sm:min-w-[280px] sm:max-w-[380px] sm:w-auto
                animate-fade-in-up
                ${toastStyles[toast.type]}
            `}
        >
            <span>{toastIcons[toast.type]}</span>
            
            <span className="flex-1">{toast.message}</span>

            <button
                onClick={() => dispatch(removeToast(toast.id))}
                className="ml-2 opacity-70 hover:opacity-100 transition-opacity text-lg leading-none"
                aria-label="Cerrar notificación"
            >
                <IoMdClose aria-hidden="true" />
            </button>
        </div>
    );
};
