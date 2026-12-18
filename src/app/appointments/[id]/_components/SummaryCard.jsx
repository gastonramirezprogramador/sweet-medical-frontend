"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Chip } from "@heroui/react/chip";
import { FaCalendarAlt, FaMapMarkerAlt, FaUserMd } from "react-icons/fa";

export function SummaryCard({ appointment, full, time, statusConfig }) {
    return (
        <Card className="border border-slate-100 shadow-sm">
            <CardHeader className="p-6 border-b border-slate-100">
                <div className="flex justify-between items-start w-full">
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">
                            {appointment.doctorName}
                        </h1>
                        <p className="text-slate-500">
                            {appointment.service}
                        </p>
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
                            <p className="font-medium capitalize">{full}</p>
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
                    <div className="flex items-center gap-3 text-slate-700">
                        <FaUserMd
                            className="text-emerald-500"
                            size={18}
                            aria-hidden="true"
                        />
                        <div>
                            <p className="font-medium">Cobertura</p>
                            <p className="text-sm text-slate-500">
                                {appointment.coverage}
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
