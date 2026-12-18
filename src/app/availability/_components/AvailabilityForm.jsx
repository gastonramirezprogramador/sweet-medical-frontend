"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Input } from "@heroui/react/input";
import { FaPlus, FaCheck, FaTimes } from "react-icons/fa";

export function AvailabilityForm({
    days,
    form,
    setForm,
    editingId,
    onSubmit,
    onCancelEdit,
    isSaving = false,
}) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800">
                    {editingId
                        ? "Editar bloque horario"
                        : "Agregar bloque horario"}
                </h2>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="day-select"
                        className="text-xs font-bold text-slate-500 uppercase tracking-wider"
                    >
                        Día de la semana
                    </label>
                    <select
                        id="day-select"
                        value={form.dayOfWeek}
                        onChange={(e) =>
                            setForm({ ...form, dayOfWeek: e.target.value })
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                    >
                        {days.map((day) => (
                            <option key={day.value} value={day.value}>
                                {day.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                        type="time"
                        label="Desde"
                        value={form.hourFrom}
                        onChange={(e) =>
                            setForm({ ...form, hourFrom: e.target.value })
                        }
                        variant="flat"
                    />

                    <Input
                        type="time"
                        label="Hasta"
                        value={form.hourTo}
                        onChange={(e) =>
                            setForm({ ...form, hourTo: e.target.value })
                        }
                        variant="flat"
                    />
                </div>

                <div className="flex gap-2">
                    <Button
                        color="primary"
                        onClick={onSubmit}
                        className="flex-1 font-medium"
                        isLoading={isSaving}
                        isDisabled={isSaving}
                    >
                        {editingId ? (
                            <FaCheck size={12} aria-hidden="true" />
                        ) : (
                            <FaPlus size={12} aria-hidden="true" />
                        )}
                        
                        {editingId
                            ? "Guardar cambios"
                            : "Agregar disponibilidad"}
                    </Button>

                    {editingId && (
                        <Button
                            variant="flat"
                            onClick={onCancelEdit}
                            className="font-medium"
                        >
                            <FaTimes size={12} aria-hidden="true" />
                            Cancelar
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
