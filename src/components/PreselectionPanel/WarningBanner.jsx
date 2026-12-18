"use client";

import { FaExclamationTriangle } from "react-icons/fa";

export const PreselectionWarningBanner = () => {
    return (
        <div className="m-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 shadow-sm">
            <FaExclamationTriangle className="text-amber-600 mt-0.5 flex-shrink-0" size={18} aria-hidden="true" />

            <div className="text-xs text-amber-900 leading-relaxed">
                <span className="font-bold">Atencion:</span> preseleccionar turnos <span className="font-bold underline">todavia no reserva tu lugar</span>. La reserva real se envia al backend recien cuando confirmas la seleccion.
            </div>
        </div>
    );
};
