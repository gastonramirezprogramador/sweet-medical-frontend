"use client";

import { Button } from "@heroui/react/button";
import { FaTrash, FaEdit } from "react-icons/fa";

export function ScheduledListItems({ availabilities, editingId, getDayLabel, onEdit, onDelete, isDeleting = false }) {
  return (
    <ul className="space-y-3">
      {availabilities.map((avail) => (
        <li
          key={avail.id}
          className={`flex justify-between items-center p-3 rounded-xl transition-colors ${
            editingId === avail.id ? "bg-blue-50 border border-blue-200" : "bg-slate-50"
          }`}
        >
          <div>
            <span className="font-medium text-slate-700">{getDayLabel(avail.dayOfWeek)}</span>
            <span className="text-sm text-slate-500 ml-2">
              {avail.hourFrom} - {avail.hourTo} hs
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              isIconOnly
              size="sm"
              variant="light"
              aria-label="Editar disponibilidad"
              onClick={() => onEdit(avail)}
            >
              <FaEdit size={12} aria-hidden="true" />
            </Button>
            <Button
              isIconOnly
              size="sm"
              variant="light"
              color="danger"
              aria-label="Eliminar disponibilidad"
              onClick={() => onDelete(avail.id)}
              isDisabled={isDeleting}
            >
              <FaTrash size={12} aria-hidden="true" />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
