"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { ScheduledListEmpty } from "./ScheduledListEmpty";
import { ScheduledListItems } from "./ScheduledListItems";

export function ScheduledList({ availabilities, editingId, getDayLabel, onEdit, onDelete, isDeleting = false }) {
  return (
    <Card className="border border-slate-100 shadow-sm">
      <CardHeader className="p-5 border-b border-slate-100">
        <h2 className="font-bold text-slate-800">Horarios programados</h2>
      </CardHeader>
      <CardContent className="p-5 space-y-3">
        {availabilities.length === 0 ? (
          <ScheduledListEmpty />
        ) : (
          <ScheduledListItems
            availabilities={availabilities}
            editingId={editingId}
            getDayLabel={getDayLabel}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={isDeleting}
          />
        )}
      </CardContent>
    </Card>
  );
}
