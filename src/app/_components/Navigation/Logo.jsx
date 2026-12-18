"use client";

import { FaStethoscope } from "react-icons/fa";

export const NavigationLogo = () => {
    return (
        <div className="flex items-center gap-2">
            <span className="text-2xl text-blue-600">
                <FaStethoscope aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Sweet Medical
            </span>
        </div>
    );
};
