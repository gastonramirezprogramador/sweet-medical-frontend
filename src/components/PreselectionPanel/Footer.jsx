"use client";

import { Button } from "@heroui/react/button";

export const PreselectionFooter = ({ totalCost, onConfirm, isConfirming = false }) => {
    return (
        <div className="p-6 border-t border-slate-100 bg-white flex justify-between items-center shrink-0">
            <div>
                <p className="text-xs text-slate-400 font-medium">Total Estimado</p>
                <p className="text-xl font-black text-emerald-600">
                    {totalCost === 0 ? "Sin cargo" : `$${totalCost.toLocaleString("es-AR")}`}
                </p>
            </div>

            <Button
                color="primary"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8"
                radius="xl"
                onPress={onConfirm}
                isLoading={isConfirming}
                isDisabled={isConfirming}
            >
                {isConfirming ? "Reservando..." : "Reservar seleccion"}
            </Button>
        </div>
    );
};
