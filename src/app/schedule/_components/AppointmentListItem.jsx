"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Chip } from "@heroui/react/chip";
import { FaCalendarAlt, FaEye, FaUser } from "react-icons/fa";
import {
    formatDateOnlyDeterministic,
    formatTimeDeterministic,
} from "@/utils/dateFormatter";

export function AppointmentListItem({
    appointment,
    statusConfig,
    onViewDetails,
}) {
    const dateLabel = formatDateOnlyDeterministic(appointment.date);
    const timeLabel = formatTimeDeterministic(appointment.date);

    return (
        <Card className="border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <CardHeader className="flex justify-between items-start p-5 pb-3 space-y-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                        <FaUser
                            className="text-blue-500"
                            size={16}
                            aria-hidden="true"
                        />
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800">
                            {appointment.patientName}
                        </h3>
                        <p className="text-xs text-slate-500">
                            DNI: {appointment.patientDni}
                        </p>
                    </div>
                </div>

                <Chip color={statusConfig.color} size="sm" variant="flat">
                    {statusConfig.label}
                </Chip>
            </CardHeader>
            <CardContent className="p-5 pt-0">
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                    <FaCalendarAlt
                        className="text-blue-500"
                        size={14}
                        aria-hidden="true"
                    />

                    <span>
                        {dateLabel} - {timeLabel} hs
                    </span>
                </div>
                <div className="text-sm text-slate-600">
                    <span className="font-medium">{appointment.service}</span>
                    <span className="text-slate-400 text-xs ml-2">
                        • {appointment.location}
                    </span>
                </div>
            </CardContent>
            <div className="p-5 pt-0">
                <Button
                    size="sm"
                    variant="flat"
                    color="primary"
                    onClick={onViewDetails}
                    className="font-medium"
                >
                    <FaEye size={12} aria-hidden="true" />
                    
                    Ver detalles
                </Button>
            </div>
        </Card>
    );
}
