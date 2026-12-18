"use client";

import { Button } from "@heroui/react/button";

export const PreselectionHeader = ({ count, onClose }) => {
    return (
        <div className="h-16 border-b border-slate-100 px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
                <h2 className="font-bold text-slate-800 text-lg">Turnos Preseleccionados</h2>
                <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {count}
                </span>
            </div>
            
            <Button variant="flat" color="danger" radius="xl" size="sm" className="font-semibold" onPress={onClose}>
                Volver a la búsqueda
            </Button>
        </div>
    );
};
