"use client";

import { Button } from "@heroui/react";
import { FaTrashAlt } from "react-icons/fa";

export function AppointmentCardRemoveButton({ id, onRemove }) {
    return (
        <div className="w-full sm:w-auto flex justify-end items-center border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200/60">
            <Button
                isIconOnly
                size="sm"
                variant="light"
                aria-label="Eliminar turno de la preselección"
                onClick={() => onRemove(id)}
                className="text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
                <FaTrashAlt size={14} aria-hidden="true" />
            </Button>
        </div>
    );
}
