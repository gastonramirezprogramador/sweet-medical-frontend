"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { Chip } from "@heroui/react/chip";
import { FaCalendarAlt, FaEye } from "react-icons/fa";
import { formatDateTimeDeterministic } from "@/utils/dateFormatter";

export function AppointmentListItem({
    appointment,
    statusConfig,
    onViewDetails,
}) {
    return (
        <Card className="border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <CardHeader className="flex justify-between items-start p-5 pb-3">
                <div>
                    <h3 className="font-bold text-slate-800 text-lg">
                        {appointment.doctorName}
                    </h3>
                    <p className="text-sm text-slate-500">
                        {appointment.service}
                    </p>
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
                        {formatDateTimeDeterministic(appointment.date)} hs
                    </span>
                </div>
                <div className="text-sm text-slate-600">
                    <span className="font-medium">{appointment.location}</span>
                    <span className="text-slate-400 text-xs ml-2">
                        {appointment.address}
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
                    <FaEye aria-hidden="true" size={12} />
                    Ver detalles
                </Button>
            </div>
        </Card>
    );
}
