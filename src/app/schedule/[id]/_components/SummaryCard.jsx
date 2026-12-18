"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Chip } from "@heroui/react/chip";
import { FaCalendarAlt, FaMapMarkerAlt, FaUser } from "react-icons/fa";

export function SummaryCard({ appointment, full, time, statusConfig }) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-6 border-b border-slate-100">
                <div className="flex justify-between items-start w-full">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                            <FaUser
                                className="text-blue-500"
                                size={20}
                                aria-hidden="true"
                            />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-slate-800">
                                {appointment.patientName}
                            </h1>
                            <p className="text-slate-500">
                                DNI: {appointment.patientDni}
                            </p>
                        </div>
                    </div>

                    <Chip color={statusConfig.color} variant="flat">
                        {statusConfig.label}
                    </Chip>
                </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-slate-700">
                        <FaCalendarAlt
                            className="text-blue-500"
                            size={18}
                            aria-hidden="true"
                        />

                        <div>
                            <p className="font-medium">{full}</p>
                            <p className="text-sm text-slate-500">{time} hs</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 text-slate-700">
                        <FaMapMarkerAlt
                            className="text-cyan-500"
                            size={18}
                            aria-hidden="true"
                        />
                        
                        <div>
                            <p className="font-medium">
                                {appointment.location}
                            </p>
                            <p className="text-sm text-slate-500">
                                {appointment.address}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl">
                    <p className="text-sm font-medium text-slate-700">
                        Práctica
                    </p>
                    <p className="text-slate-600">{appointment.service}</p>
                </div>

                {appointment.notes && (
                    <div className="bg-amber-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-amber-700">
                            Notas
                        </p>
                        <p className="text-sm text-amber-600">
                            {appointment.notes}
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
