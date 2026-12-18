"use client";

import { Button } from "@heroui/react/button";
import { FaPlus } from "react-icons/fa";

export function AvailableListItems({ procedures, onAssociate }) {
    return procedures.map((proc) => (
        <div key={proc.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <div>
                <span className="font-medium text-slate-700">{proc.name}</span>
                <p className="text-xs text-slate-400">{proc.duration} min</p>
            </div>
            <Button
                size="sm"
                color="primary"
                variant="flat"
                onClick={() => onAssociate(proc)}
            >
                <FaPlus size={10} aria-hidden="true" />
                Asociar
            </Button>
        </div>
    ));
}
