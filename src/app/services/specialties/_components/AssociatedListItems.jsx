"use client";

import { Button } from "@heroui/react/button";
import { FaTrash } from "react-icons/fa";

export function AssociatedListItems({ specialties, onDissociate }) {
    return specialties.map((spec) => (
        <div key={spec.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <div>
                <span className="font-medium text-slate-700">{spec.name}</span>
                <span className="text-xs text-slate-400 ml-2">{spec.patientsCount} pacientes</span>
            </div>
            <Button
                isIconOnly
                size="sm"
                variant="light"
                color="danger"
                aria-label={`Desasociar especialidad ${spec.name}`}
                onClick={() => onDissociate(spec)}
            >
                <FaTrash size={12} aria-hidden="true" />
            </Button>
        </div>
    ));
}
