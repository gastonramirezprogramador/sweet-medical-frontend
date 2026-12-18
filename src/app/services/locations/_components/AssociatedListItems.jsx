"use client";

import { Button } from "@heroui/react/button";
import { FaTrash, FaMapMarkerAlt } from "react-icons/fa";

export function AssociatedListItems({ locations, onDissociate }) {
    return locations.map((loc) => (
        <div key={loc.id} className="flex justify-between items-start p-3 bg-slate-50 rounded-xl">
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-500" size={12} aria-hidden="true" />
                    <span className="font-medium text-slate-700">{loc.name}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{loc.address}</p>
                <p className="text-xs text-slate-400 mt-0.5">{loc.phone}</p>
            </div>
            <Button isIconOnly size="sm" variant="light" color="danger" aria-label={`Desasociar sede ${loc.name}`} onClick={() => onDissociate(loc)}>
                <FaTrash size={12} aria-hidden="true" />
            </Button>
        </div>
    ));
}
