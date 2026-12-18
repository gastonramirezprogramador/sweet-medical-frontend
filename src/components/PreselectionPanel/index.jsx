"use client";

import { PreselectionHeader } from "./Header";
import { PreselectionWarningBanner } from "./WarningBanner";
import { PreselectionFooter } from "./Footer";
import { PreselectionList } from "./List";

export const PreselectionPanel = ({ isOpen, onClose, appointments, onRemove, onConfirm, isConfirming = false }) => {
    if (!isOpen) return null;

    const totalCost = appointments.reduce((total, item) => total + (item.cost || 0), 0);

    return (
        <div className="fixed top-0 right-0 bottom-0 z-40 w-full lg:w-[calc(100vw-264px)] bg-white shadow-2xl border-l border-slate-100 flex flex-col animate-appearance-in">

            <PreselectionHeader count={appointments.length} onClose={onClose} />

            <PreselectionWarningBanner />

            {/* Listado de turnos */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/40">
                <PreselectionList appointments={appointments} onRemove={onRemove} />
            </div>

            <PreselectionFooter totalCost={totalCost} onConfirm={onConfirm} isConfirming={isConfirming} />
        </div>
    );
};
