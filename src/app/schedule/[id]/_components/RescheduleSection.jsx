"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Input } from "@heroui/react/input";
import { FaCalendarPlus } from "react-icons/fa";
import { PiPushPinFill } from "react-icons/pi";

export function RescheduleSection({
    newDate,
    onChangeDate,
    onReschedule,
    isRescheduling,
}) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-5 border-b border-slate-100">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <FaCalendarPlus
                        className="text-primary"
                        size={16}
                        aria-hidden="true"
                    />
                    
                    Proponer nuevo horario
                </h2>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
                <Input
                    type="datetime-local"
                    label="Nueva fecha y hora propuesta"
                    value={newDate}
                    onChange={(e) => onChangeDate(e.target.value)}
                    variant="flat"
                />

                <Button
                    color="primary"
                    variant="flat"
                    onClick={onReschedule}
                    isLoading={isRescheduling}
                    className="font-medium"
                >
                    Enviar propuesta al paciente
                </Button>

                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <PiPushPinFill aria-hidden="true" className="shrink-0" />
                    <span>El paciente deberá confirmar la nueva fecha.</span>
                </p>
            </CardContent>
        </Card>
    );
}
