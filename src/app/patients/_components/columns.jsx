"use client";

import { Button } from "@heroui/react";
import { FaFileMedical } from "react-icons/fa";

export const patientsColumns = [
    {
        header: "PACIENTE",
        accessorKey: "name",
        cell: ({ row }) => {
            const p = row.original;
            const initials = (p.name || "P").substring(0, 2).toUpperCase();
            return (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm">
                        {initials}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800">
                            {p.name || p.nombre}
                        </span>
                        <span className="text-xs text-slate-400">
                            {p.user?.email || p.email || "Sin email"}
                        </span>
                    </div>
                </div>
            );
        },
    },
    {
        header: "DNI / DOCUMENTO",
        accessorKey: "dni",
        meta: { className: "hidden sm:table-cell" },
        cell: (info) => (
            <span className="text-slate-600 font-medium">
                {info.getValue() || "N/A"}
            </span>
        ),
    },
    {
        header: "COBERTURA",
        accessorKey: "provider.name",
        meta: { className: "hidden md:table-cell" },
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-700">
                    {row.original.provider?.name || "Particular"}
                </span>
                {row.original.plan?.name && (
                    <span className="text-xs text-slate-400 font-medium">
                        ({row.original.plan.name})
                    </span>
                )}
            </div>
        ),
    }
];
