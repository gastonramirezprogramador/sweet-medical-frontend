"use client";

import { Button } from "@heroui/react/button";
import { FaPlus } from "react-icons/fa";

export function AvailableListItems({ specialties, onAssociate }) {
    return specialties.map((spec) => (
        <div key={spec.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
            <span className="font-medium text-slate-700">{spec.name}</span>
            <Button
                size="sm"
                color="primary"
                variant="flat"
                onClick={() => onAssociate(spec)}
            >
                <FaPlus size={10} aria-hidden="true" />
                Asociar
            </Button>
        </div>
    ));
}
