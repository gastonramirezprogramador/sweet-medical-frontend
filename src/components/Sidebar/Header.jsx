"use client";

import Link from "next/link";
import { FaStethoscope } from "react-icons/fa";

export const SidebarHeader = () => {
    return (
        <Link
            href="/home"
            className="p-6 border-b border-slate-100 flex items-center gap-3 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-200">
                <FaStethoscope aria-hidden="true" />
            </div>

            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Sweet Medical
            </span>
        </Link>
    );
};
