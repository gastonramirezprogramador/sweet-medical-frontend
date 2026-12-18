"use client";

import { Button } from "@heroui/react/button";
import { FaTrash } from "react-icons/fa";

export function AssociatedListItems({ procedures, onDissociate }) {
    return procedures.map((proc) => (
        <div key={proc.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <div>
                <span className="font-medium text-slate-700">{proc.name}</span>
                <div className="flex gap-2 mt-1">
                    <span className="text-xs text-slate-400">{proc.duration} min</span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-400">{proc.patientsCount} pacientes</span>
                </div>
            </div>
            <Button isIconOnly size="sm" variant="light" color="danger" aria-label={`Desasociar práctica ${proc.name}`} onClick={() => onDissociate(proc)}>
                <FaTrash size={12} aria-hidden="true" />
            </Button>
        </div>
    ));
}
